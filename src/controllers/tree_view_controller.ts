import * as treeView from "@zag-js/tree-view"
import { ZagController, type PartsMap } from "../zag_controller"

type TreeViewApi = treeView.Api
interface Node {
  value: string
  name: string
  children?: Node[]
}

/**
 * Headless tree view (file-tree style), built from nested markup.
 *
 * Author the tree as nested DOM: each node is a `branch` (has children) or an
 * `item` (leaf), carrying `data-value` (and optional `data-name`). A branch's
 * children live in its `branch-content`. stimulus-zag builds the Zag tree collection
 * from that structure and resolves each node's props from it.
 *
 * ```html
 * <div data-controller="zag-tree-view" data-part="root">
 *   <div data-part="tree">
 *     <div data-part="branch" data-value="src">
 *       <div data-part="branch-control">
 *         <span data-part="branch-indicator">▸</span>
 *         <span data-part="branch-text">src</span>
 *       </div>
 *       <div data-part="branch-content">
 *         <div data-part="item" data-value="index.ts"><span data-part="item-text">index.ts</span></div>
 *       </div>
 *     </div>
 *     <div data-part="item" data-value="readme"><span data-part="item-text">README.md</span></div>
 *   </div>
 * </div>
 * ```
 *
 * Emits `zag-tree-view:expanded-change` (`{ expandedValue }`) and
 * `:selection-change` (`{ selectedValue }`).
 */
export class TreeViewController extends ZagController<TreeViewApi> {
  static identifier = "zag-tree-view"

  static values = {
    expanded: { type: Array, default: [] as string[] },
    selected: { type: Array, default: [] as string[] },
    selectionMode: { type: String, default: "single" },
    expandOnClick: { type: Boolean, default: true },
  }

  declare readonly expandedValue: string[]
  declare readonly selectedValue: string[]
  declare readonly selectionModeValue: string
  declare readonly expandOnClickValue: boolean

  static parts: PartsMap<TreeViewApi> = {
    root: (api) => api.getRootProps(),
    label: (api) => api.getLabelProps(),
    tree: (api) => api.getTreeProps(),
    item: { each: (api, el) => api.getItemProps(node(api, el)) },
    itemText: { each: (api, el) => api.getItemTextProps(node(api, el)) },
    itemIndicator: { each: (api, el) => api.getItemIndicatorProps(node(api, el)) },
    branch: { each: (api, el) => api.getBranchProps(node(api, el)) },
    branchControl: { each: (api, el) => api.getBranchControlProps(node(api, el)) },
    branchTrigger: { each: (api, el) => api.getBranchTriggerProps(node(api, el)) },
    branchContent: { each: (api, el) => api.getBranchContentProps(node(api, el)) },
    branchText: { each: (api, el) => api.getBranchTextProps(node(api, el)) },
    branchIndicator: { each: (api, el) => api.getBranchIndicatorProps(node(api, el)) },
    branchIndentGuide: { each: (api, el) => api.getBranchIndentGuideProps(node(api, el)) },
  }

  protected machine: treeView.Machine = treeView.machine
  protected connectApi = treeView.connect

  private collectionCache?: { signature: string; collection: TreeViewApi["collection"] }

  protected get machineProps() {
    return {
      collection: this.collection,
      selectionMode: this.selectionModeValue as treeView.Props["selectionMode"],
      expandOnClick: this.expandOnClickValue,
      ...(this.expandedValue.length ? { defaultExpandedValue: this.expandedValue } : {}),
      ...(this.selectedValue.length ? { defaultSelectedValue: this.selectedValue } : {}),
      onExpandedChange: (details: treeView.ExpandedChangeDetails) => {
        this.dispatch("expanded-change", { detail: details })
      },
      onSelectionChange: (details: treeView.SelectionChangeDetails) => {
        this.dispatch("selection-change", { detail: details })
      },
    }
  }

  // ── Programmatic control ────────────────────────────────────────────────

  get expanded(): string[] {
    return this.api?.expandedValue ?? []
  }

  get selected(): string[] {
    return this.api?.selectedValue ?? []
  }

  expand(values?: string[]): void {
    this.api?.expand(values)
  }

  collapse(values?: string[]): void {
    this.api?.collapse(values)
  }

  select(values: string[]): void {
    this.api?.setSelectedValue(values)
  }

  // ── Collection ────────────────────────────────────────────────────────────

  private get collection() {
    const tree = this.element.querySelector<HTMLElement>('[data-part="tree"]') ?? this.element
    const children = buildNodes(tree)
    const signature = JSON.stringify(children)
    let cache = this.collectionCache
    if (!cache || cache.signature !== signature) {
      cache = {
        signature,
        collection: treeView.collection({
          nodeToValue: (n) => n.value,
          nodeToString: (n) => n.name,
          rootNode: { value: "ROOT", name: "ROOT", children },
        }) as TreeViewApi["collection"],
      }
      this.collectionCache = cache
    }
    return cache.collection
  }

  selectionModeValueChanged(): void {
    this.reconfigure()
  }

  expandOnClickValueChanged(): void {
    this.reconfigure()
  }
}

/** Resolve `{ node, indexPath }` for a tree node element (or a child of one). */
function node(api: TreeViewApi, element: HTMLElement): { node: any; indexPath: number[] } {
  const owner = element.matches('[data-part="branch"],[data-part="item"]')
    ? element
    : (element.closest<HTMLElement>('[data-part="branch"],[data-part="item"]') ?? element)
  const value = owner.dataset.value ?? ""
  return {
    node: api.collection.findNode(value)!,
    indexPath: api.collection.getIndexPath(value) ?? [],
  }
}

/** Build the nested node data from direct branch/item children of `container`. */
function buildNodes(container: HTMLElement): Node[] {
  const selector = ':scope > [data-part="branch"], :scope > [data-part="item"]'
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).map((el) => {
    const value = el.dataset.value ?? ""
    const name =
      el.dataset.name ?? el.querySelector('[data-part$="-text"]')?.textContent?.trim() ?? value
    if (el.matches('[data-part="branch"]')) {
      const content = el.querySelector<HTMLElement>(':scope > [data-part="branch-content"]')
      return { value, name, children: content ? buildNodes(content) : [] }
    }
    return { value, name }
  })
}
