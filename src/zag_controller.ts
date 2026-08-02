import { Controller } from "@hotwired/stimulus"
import { VanillaMachine, normalizeProps, spreadProps } from "@zag-js/vanilla"
import type { Machine, Service } from "@zag-js/core"
import { uid } from "./utils"

/** A plain object of DOM attributes + `on*` event handlers, as returned by a Zag `getXxxProps()`. */
export type PartProps = Record<string, unknown>

/** The object returned by a Zag component's `connect(service, normalize)`. */
export type ZagApi = Record<string, any>

/** A Zag `connect` function, e.g. `menu.connect`. */
export type ConnectFn<Api = ZagApi> = (
  service: Service<any>,
  normalize: typeof normalizeProps,
) => Api

/**
 * How a named part of the component anatomy is wired to the DOM.
 *
 * Author your markup with `data-part="<name>"` attributes that match the Zag
 * anatomy (e.g. `trigger`, `content`, `item`). For each render we look up those
 * elements and spread the resolved props onto them.
 *
 *   - A **function** `(api) => props` computes props once and applies them to
 *     every matching element (used for singletons like `trigger`, and for
 *     stateless repeated parts like `separator`).
 *   - An **object** `{ each: (api, element) => props }` computes props per
 *     element (used for collections like `item`, where each element carries its
 *     own `data-value`).
 */
export type PartConfig<Api = ZagApi> =
  | ((api: Api) => PartProps)
  | { each: (api: Api, element: HTMLElement) => PartProps }

export type PartsMap<Api = ZagApi> = Record<string, PartConfig<Api>>

/**
 * Base Stimulus controller that drives a Zag.js state machine.
 *
 * Subclasses supply three things:
 *   1. `machine`      — the Zag machine (e.g. `menu.machine`)
 *   2. `connectApi`   — the Zag connect fn (e.g. `menu.connect`)
 *   3. `static parts` — the anatomy→DOM wiring (see {@link PartConfig})
 *
 * and optionally override `machineProps` to feed options into the machine.
 *
 * This base handles the full lifecycle: creating the machine, starting it,
 * re-spreading props on every state change, reacting to option changes, and
 * cleaning up event listeners on disconnect.
 */
export abstract class ZagController<Api = ZagApi> extends Controller<HTMLElement> {
  /** Anatomy → DOM wiring. Override in each concrete controller. */
  static parts: PartsMap<any> = {}

  /** The Zag machine to instantiate. */
  protected abstract machine: Machine<any>

  /** The Zag `connect` function that turns a service into an api object. */
  protected abstract connectApi: ConnectFn<Api>

  /** The most recent connected api. Available after `connect()`. */
  protected api?: Api

  private instance?: VanillaMachine<any>
  private unsubscribe?: () => void
  private readonly cleanups = new Map<Element, () => void>()

  /** Stable scope key so multiple controllers can share a node without clobbering. */
  protected readonly machineId = uid(`zag-${(this.constructor as typeof ZagController).name}`)

  /**
   * Options passed to the machine. Override to map Stimulus values/attributes
   * onto machine props. An `id` is injected automatically when omitted.
   */
  protected get machineProps(): Record<string, unknown> {
    return {}
  }

  connect(): void {
    this.instance = new VanillaMachine(this.machine, () => this.buildProps())
    // `start()` synchronously runs the machine's entry actions and effects, and
    // several of them look parts up by the id Zag assigns through `getXxxProps`
    // (the carousel measures its item-group's scroll snap points and observes
    // the slides that way). Spread once first so those ids are on the DOM before
    // the machine goes looking for them.
    this.render()
    this.instance.start()
    this.unsubscribe = this.instance.subscribe(() => this.render())
    this.render()
  }

  disconnect(): void {
    this.unsubscribe?.()
    this.unsubscribe = undefined
    this.cleanups.forEach((fn) => fn())
    this.cleanups.clear()
    this.instance?.stop()
    this.instance = undefined
    this.api = undefined
  }

  /**
   * Re-read `machineProps` into the running machine. Call this from Stimulus
   * value-changed callbacks after options change.
   */
  protected reconfigure(): void {
    if (!this.instance) return
    this.instance.updateProps(() => this.buildProps())
    this.render()
  }

  /** Build the props object, injecting a default `id` when the subclass omits one. */
  private buildProps(): Record<string, unknown> {
    const props = { ...this.machineProps }
    if (props.id == null) props.id = this.element.id || this.machineId
    return props
  }

  /** Connect the current service and spread every configured part onto the DOM. */
  protected render(): void {
    if (!this.instance) return
    const api = this.connectApi(this.instance.service, normalizeProps)
    this.api = api

    // Let subclasses sync any dynamic child elements (e.g. pagination's page
    // buttons) before we spread props, so collection parts pick them up.
    this.prepare(api)

    const parts = (this.constructor as typeof ZagController).parts as PartsMap<Api>
    for (const [name, config] of Object.entries(parts)) {
      const elements = this.findParts(name)
      if (typeof config === "function") {
        const props = config(api)
        for (const element of elements) this.spread(element, props)
      } else {
        for (const element of elements) this.spread(element, config.each(api, element))
      }
    }
  }

  /**
   * Hook for subclasses to build or reconcile dynamic child elements before the
   * base spreads props each render. Receives the freshly connected api. Default
   * is a no-op; most components author their parts statically in HTML.
   */
  protected prepare(_api: Api): void {}

  /**
   * Find the elements for a given part. Matches `[data-part="<name>"]` within
   * this controller's element (and the element itself, for `root`-style parts),
   * while excluding elements that belong to a nested controller of the same
   * type — so a parent menu never wires a child menu's parts.
   *
   * The part name is kebab-cased to match what Zag emits, so a `parts` key of
   * `itemTrigger` resolves `[data-part="item-trigger"]`.
   */
  protected findParts(name: string): HTMLElement[] {
    const selector = `[data-part="${kebabCase(name)}"]`
    const nodes: HTMLElement[] = []
    if (this.element.matches(selector) && this.owns(this.element)) {
      nodes.push(this.element)
    }
    this.element.querySelectorAll<HTMLElement>(selector).forEach((node) => {
      if (this.owns(node)) nodes.push(node)
    })
    return nodes
  }

  /** True when `node`'s nearest controller of this identifier is this instance. */
  private owns(node: Element): boolean {
    const owner = node.closest(`[data-controller~="${this.identifier}"]`)
    return owner === this.element
  }

  /**
   * Spread props onto a node and remember its cleanup for disconnect. Available
   * to subclasses that build elements imperatively in {@link prepare} (e.g. the
   * date picker's calendar cells, which carry live objects that can't round-trip
   * through the static `parts` map).
   */
  protected spread(element: HTMLElement, props: PartProps): void {
    const cleanup = spreadProps(element, props, this.machineId)
    this.cleanups.set(element, cleanup)
  }
}

/** `itemTrigger` → `item-trigger`, matching Zag's emitted `data-part` values. */
function kebabCase(value: string): string {
  return value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
}
