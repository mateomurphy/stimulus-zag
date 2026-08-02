# Styling

stimulus-zag is headless: it never sets a color, size, or spacing. Instead it
reflects component state onto the DOM as `data-*` attributes, which you target
with Tailwind variants (or plain CSS attribute selectors).

## State attributes

Zag writes attributes like these as the machine transitions:

| Attribute | Meaning |
| --- | --- |
| `data-state="open"` / `"closed"` | Disclosure/overlay open state |
| `data-highlighted` | Item under keyboard/pointer focus |
| `data-selected` | Selected tab / option |
| `data-disabled` | Disabled part |
| `data-focus` | Part has focus |
| `data-checked` | Checkbox/switch/radio checked |

Style them with Tailwind's arbitrary variants:

```html
<button
  data-part="trigger"
  class="data-[state=open]:bg-slate-100 data-[state=open]:text-indigo-600"
>
  Menu
</button>
```

## The `hidden` gotcha

Zag toggles the native `hidden` attribute on parts it shows and hides (menu
content, dialog backdrop, etc.), and you should author `hidden` in your markup
too so nothing flashes open before Stimulus connects.

But `hidden` comes from the UA stylesheet, so **any** Tailwind `display` utility
(`flex`, `grid`, `block`) overrides it — a part classed `flex` stays visible
while "hidden". Make the attribute authoritative with one global rule:

```css
[hidden] {
  display: none !important;
}
```

Then use `flex`/`grid` freely on those parts; they only apply once Zag removes
`hidden`.

## Positioned parts

Some parts (a color picker's gradient area, slider tracks) receive an inline
`position` from Zag. Inline styles beat your utility classes, so fill those
parts with `h-full w-full` rather than `absolute inset-0` — the latter would be
defeated by the inline `position` and collapse to zero size. Each component's
page calls out anything like this.

## Bring your own Tailwind

The demos on this site use Tailwind utilities, but the library has no opinion —
plain CSS, another utility framework, or your design system all work. Nothing is
bundled; you style the `data-part` elements directly.
