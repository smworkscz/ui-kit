---
category: Forms
---

# Button

Button for primary actions, secondary operations, outline, ghost, danger and link variants. Supports icons, loading state, active (toggle) state, built-in tooltip, and can render as a link.

**Import:** `import { Button } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-outline' | 'danger-ghost' | 'link'` | 'primary' |  | Visual style. secondary has a subtle tinted background, outline only a border, ghost has no background or border until hover. danger is filled red (#EF3838); danger-outline is a red outline with red text; danger-ghost is red text without background. link has no background and no side padding, underline on hover. |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset. Fixed height: xs 28px, sm 32px, md 36px, lg 40px. |
| `icon` | `ReactNode` | — |  | Optional icon (SVG or component). |
| `iconPosition` | `'left' | 'right'` | 'left' |  | Icon position relative to text. |
| `loading` | `boolean` | — |  | Shows spinner and disables interaction. The button keeps its width (no layout jump). |
| `loadingPosition` | `'replace' | 'after-text'` | 'replace' |  | Spinner position during loading. |
| `fullWidth` | `boolean` | — |  | Fills the available width (flex: 1 1 auto, min-width: 0). In a flex row next to other buttons it fills the remainder without overflowing. |
| `active` | `boolean` | — |  | Pressed / toggle state (toolbar bold/italic, active filter). Highlights the background and sets aria-pressed. Omit for a non-toggle button (no aria-pressed rendered). |
| `tooltip` | `ReactNode` | — |  | Wraps the button in a Tooltip. Useful for icon-only buttons. |
| `href` | `string` | — |  | If provided, renders as <a> instead of <button> and accepts anchor attributes (target, rel, download). |
| `children` | `ReactNode` | — |  | Button text content. Required unless aria-label is provided (icon-only). |
| `aria-label` | `string` | — |  | Required when there are no children (icon-only button); enforced by the TypeScript types. |
| `style` | `CSSProperties` | — |  | Inline styles for the root element. |
| `className` | `string` | — |  | Additional CSS class for the root element. |
| `...rest` | `ButtonHTMLAttributes | AnchorHTMLAttributes` | — |  | disabled, onClick, type, form, aria-*, data-* and other native attributes pass through to the <button> / <a>. |

## Usage

```tsx
<Button variant="primary" onClick={handleClick}>Save</Button>
<Button variant="outline" icon={<PlusIcon size={16} />}>Add</Button>
<Button variant="ghost" size="xs">Cancel</Button>
<Button variant="danger-ghost" icon={<TrashIcon />} aria-label="Delete" tooltip="Delete" />
<Button variant="ghost" icon={<TextBIcon />} aria-label="Bold" active={isBold} onClick={toggleBold} />
<Button loading>Processing...</Button>
<Button href="/about" variant="link">Link button</Button>
```

## Notes

- Renders as `<a>` when `href` is provided, otherwise `<button>`
- Icon-only mode (square) when no children provided; `aria-label` is then required by the types
- An icon passed as a child (`<Button><PlusIcon /> Add</Button>`) stays on one line; prefer the `icon` prop
- Height matches the form control scale (xs 28 / sm 32 / md 36 / lg 40), so buttons align with Input, Select and DatePicker of the same size
- Forwards ref to the <button> / <a> (usable directly as a Tooltip / Popover trigger)
- Uses `@phosphor-icons/react` for icons
