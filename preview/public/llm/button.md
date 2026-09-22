---
category: Forms
---

# Button

Button for primary actions, secondary operations, and outline variants. Supports icons, loading state, and can render as a link.

**Import:** `import { Button } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `variant` | `'primary' | 'secondary' | 'outline' | 'danger' | 'danger-outline'` | 'primary' |  | Visual style. secondary has a subtle tinted background, outline only a border. Danger is filled red (#EF3838); danger-outline is a red outline with red text. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `icon` | `ReactNode` | — |  | Optional icon (SVG or component). |
| `iconPosition` | `'left' | 'right'` | 'left' |  | Icon position relative to text. |
| `loading` | `boolean` | false |  | Shows spinner and disables interaction. |
| `fullWidth` | `boolean` | false |  | Fills the available width (flex: 1 1 auto, min-width: 0). In a flex row next to other buttons it fills the remainder without overflowing. |
| `disabled` | `boolean` | false |  | Disables interaction. |
| `onClick` | `() => void` | — |  | Click callback. Inherited from native HTML attributes. |
| `href` | `string` | — |  | If provided, renders as <a> instead of <button>. |
| `children` | `ReactNode` | — |  | Button text content. |
| `loadingPosition` | `'replace' | 'after-text'` | 'replace' |  | Spinner position during loading. |

## Usage

```tsx
<Button variant="primary" onClick={handleClick}>Save</Button>
<Button variant="outline" icon={<PlusIcon size={16} />}>Add</Button>
<Button loading>Processing...</Button>
<Button href="/about">Link button</Button>
```

## Notes

- Renders as `<a>` when `href` is provided, otherwise `<button>`
- Icon-only mode (square) when no children provided
- An icon passed as a child (`<Button><PlusIcon /> Add</Button>`) stays on one line; prefer the `icon` prop
- Uses `@phosphor-icons/react` for icons
