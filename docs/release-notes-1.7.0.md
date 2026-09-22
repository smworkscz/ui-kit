# 1.7.0

Fixes and additions from the 2026-09-22 consumer audits (Projektovnik, Toolbox, SamHub). Everything is additive; the few default changes are listed under Notes.

### Global
- New shared overlay stack (`useOverlay`, `useOverlayState`, `OverlayContext`, `isInsideOverlayTree`): Escape closes only the topmost overlay, a parent's outside-click ignores clicks into nested portals (Select in Popover / Sheet now works), and nested overlays get `parent z-index + 1`; a new modal-like overlay always goes above everything open
- Z-index scale: `--sm-ui-z-toast` (100050) added next to `--sm-ui-z-overlay` (99998) and `--sm-ui-z-popover` (99999); JS constants `Z_INDEX` and `getZIndexBase(kind)` exported, scale documented in README and DESIGN_SYSTEM
- Exported design tokens: `tokens` (colors, theme colors, glass, shadows, radius, fonts, fieldLabel typography, animation, zIndex)
- Fix: placeholder color of every native input (Input, Textarea, NumberInput, PhoneInput, search inputs of Select / Combobox / Spotlight / CommandMenu) now follows the theme tokens (#888888 light, #ACACAC dark) through one injected rule scoped to the `sm-ui-input` class
- Fix: `useTheme` no longer throws without `window.matchMedia` (jsdom, SSR) and resolves the theme synchronously on the first render (no light-mode flash)
- Overlay animations respect `prefers-reduced-motion` (`useReducedMotion` hook exported)
- `useFocusTrap` hook exported; Modal, Drawer and Sheet trap focus, skip hidden elements and return focus to the trigger on close
- New `FieldLabel` component: standalone field label in the kit typography
- `scripts/smoke-preview.mjs` (`yarn test:preview`): Playwright smoke test of the overlay stack against the running preview
- LLM docs list all shipped props (DatePicker open state, FileUpload helperText / buttonLabel, Modal width / maxHeight / titleSlot / dismissable, Drawer body props, Avatar src, NumberInput fullWidth, useConfirm, Combobox filter behavior) plus everything below

### Popover
- Collision handling: `autoFlip` (default true) flips to the opposite side, the panel is shifted to stay 4px inside the viewport in both axes, and the position is measured from the panel at its final size (no more "stuck at left: 4px")
- Controlled mode: `open`, `defaultOpen`, `onOpenChange`
- `align: 'start' | 'center' | 'end'`, `offset`, `closeOnClickInside`, `disablePadding`, `padding`
- `content` accepts `(close) => ReactNode`
- Trigger handlers are composed with the child's own `onClick` / `onMouseEnter`; components without `forwardRef` are wrapped in a `display: contents` span instead of losing the ref

### Tooltip
- `content` is optional: `undefined`, `null`, `''` or `false` renders no bubble (conditional hint pattern)
- Wraps components without `forwardRef`; renders above the overlay it is inside; `role="tooltip"`

### DropdownMenu
- `position` extended with `'top-left' | 'top-right'`, `autoFlip` (default true)
- Controlled mode: `open`, `defaultOpen`, `onOpenChange`
- ReactNode `label` now gets the same padding as text; new item props `suffix` (ReactNode right of the label) and `unstyled` (raw row); `shortcut` accepts ReactNode
- Trigger toggle runs in the capture phase, so a trigger with its own `onClick` (even with `stopPropagation`) still opens the menu
- Submenu z-index derives from the parent menu instead of a hardcoded 100000

### Modal
- `disableBodyPadding`, `bodyClassName`, `bodyStyle` (parity with Drawer)
- `fullscreenBelow: 'sm' | 'md' | 'lg'` renders fullscreen under the breakpoint (640 / 768 / 1024px)
- `initialFocus: 'container' | 'first' | ref`
- Fix: focus trap ignores `display: none` elements, so Tab no longer escapes when the last focusable element is hidden
- Fix: header is not rendered when there is no title and the close button is hidden

### Drawer
- `variant: 'edge' | 'floating'` with `floatingOffset`, `closeOnEscape`, `initialFocus`; focus trap and return focus

### Sheet
- `closeOnOverlay`, `closeOnEscape`, `initialFocus`, `disableBodyPadding`, `bodyStyle`, `bodyClassName`, `zIndex`; focus trap; Select dropdowns inside render above the sheet

### ConfirmDialog
- `description` accepts ReactNode
- `content` slot (ReactNode or `({ confirm, cancel, setConfirmDisabled }) => ReactNode`) and `confirmDisabled` for type-to-confirm flows
- `zIndex`, `closeOnOverlay`, `closeOnEscape`, `dismissable` (parity with Modal); opened from a Drawer it renders above it without any prop
- `ConfirmOptions` of `useConfirm()` accept `description` (ReactNode), `content`, `confirmDisabled`, `dismissable`

### Select
- `size: 'sm' | 'md' | 'lg'`
- Option groups: `options` accepts `{ label, options: [...] }` entries
- Values can be `string | number`; generic props typed by `V` inferred from `options`, `onChange` typed by `multiple` / `clearable` (null only with `clearable`)
- `forwardRef` to the trigger (`ref.current.focus()`), `onOpenChange`, `id`
- Dropdown grows to its content (min width = field, max = viewport) and long labels wrap instead of being cut; options get a `title`
- Works inside Popover, Sheet and Modal; Escape closes only the dropdown

### Combobox
- `filterOption: boolean | (input, option) => boolean`; `false` disables the client-side filter for server-side search
- Fix: the filter resets on open; the pre-filled label of the selected option no longer hides the other options
- Fix: `loading` only shows the spinner, the input stays editable
- `onInputChange` fires also when the kit resets the text itself (blur, select, outside click)
- `ComboboxOption` allows extra fields for `renderOption` / `filterOption`; values can be `string | number`; same typing rules as Select
- `id` prop
- `fullWidth` - the root becomes `display: flex; width: 100%` (same as Input), so the field fills flex columns and modals instead of shrinking to the placeholder; the dropdown keeps the field width

### Input
- `variant: 'inline'` (no border at rest, border on hover / focus) and `onCommit` (blur / Enter, only when the value changed)
- Fix: password toggle and clear are real `<button>` elements reachable by keyboard (`aria-pressed` on the toggle)

### Textarea
- `variant: 'inline'` and `onCommit` (blur / Ctrl+Enter); the inline variant does not reserve the bottom helper row when it is empty

### NumberInput
- `allowEmpty`: value can be `null`, clearing the field calls `onChange(null)` and blur keeps it empty
- Fix: blur no longer replaces a typed `0` / empty field with `min`; out-of-range input is clamped on blur instead of on every keystroke (typing "50" with `min={10}` works)
- `helperText`, `required`, `placeholder`, `variant: 'inline'`, `onCommit`, `id`, `name`; ArrowUp / ArrowDown step the value
- Props are a union: `allowEmpty` switches `value` / `onChange` to `number | null`

### Switch, Checkbox, Radio
- Native input attributes pass through (`name`, `value`, `id`, `aria-label`, `aria-labelledby`, `data-*`)
- Radio: `name`, `helperText`; `RadioGroupOption.helperText`; `RadioGroup.name` (auto-generated); ArrowUp / ArrowDown / ArrowLeft / ArrowRight move the selection within a group
- Checkbox: `block` prop renders the root as `display: flex; width: fit-content`, so stacked checkboxes do not flow inline without a wrapper

### Button
- Fix: `fullWidth` uses `flex: 1 1 auto; min-width: 0` instead of `flexShrink: 0`, so it fills a flex row without overflowing
- Fix: an icon passed as a child stays on one line (the text span is `inline-flex`)
- `secondary` now has a subtle tinted background so it is distinguishable from plain text

### IconButton
- `active` (pressed toggle, `aria-pressed`), `type`, `forwardRef`, all native button attributes pass through

### Link
- `variant: 'primary' | 'muted'`

### Badge
- `variant: 'brand'` (explicit name for the orange) and `'neutral'` (muted grey); `default` stays an alias of brand
- `size: 'sm' | 'md'`, `uppercase`, `icon`, `dot`, `color` / `textColor` accept `{ light, dark }` pairs; native attributes pass through

### Card
- `headerActions` slot right of the title; `title` / `subtitle` accept ReactNode
- Fix: with `padding="none"` the header keeps its own padding and gets a divider, so a title can sit above a flush table
- Native div attributes pass through

### Table, DataGrid
- `bordered` (default true); `false` removes border, radius and background for use inside Card

### EmptyState
- Fix: `size` scales the icon (32 / 48 / 64), including preset icons and Phosphor icons passed without a size

### Accordion
- `AccordionItem`: ReactNode `title`, `id`, `icon`, `extra` (right slot outside the toggle)
- `Accordion`: controlled `value`, `defaultValue`, `onChange`
- Fix: open items switch to `height: auto` after the animation, so content that grows later is not clipped; in jsdom the content is visible immediately

### Timeline
- `title` / `description` accept ReactNode; new `meta`, `content`, `variant: 'section'`

### Calendar
- `size: 'sm' | 'md'` for the compact calendar

### Slider
- `onChangeEnd` fired once on mouse release

### FileUpload
- Fix: `maxSize` rejects only the oversized files, the rest of the batch is accepted; `onReject(rejected)` with reason `'size' | 'duplicate'`; `dedupe` (default true) in `multiple` mode

### DragList
- `size: 'sm' | 'md'` row density. `sm` renders 36px rows with 4px gaps, 22px indent per level and 13px text for long outlines; `md` is unchanged and stays the default
- `onExpandedChange(id, expanded, items)` - when provided, expand / collapse (chevron and auto-expand while dragging) reports through it instead of `onReorder`, so consumers can tell reorders from view changes

### Toast
- Redesigned as a compact glass card (same surface as dropdowns): 1px border in the variant color, 12px radius, tinted 28px icon box, 13px title, 12px content, smaller close button; default `toastWidth` 380 -> 340
- `content` accepts ReactNode; `warning` variant; toasts moved to `--sm-ui-z-toast` (default 100050) so they stay above nested overlays
- Fix: the collapsed stack keeps its shape when toasts have different heights (cards behind the front one are clipped to the front card's height), so a wrapped message no longer pokes out or hides the toast behind it

### Spotlight, CommandMenu
- Fix: the first result is highlighted on open and whenever results change, so Enter selects it without ArrowDown
- Root has `role="dialog"` + `aria-modal`, the input `role="combobox"`

### SidebarItem
- Fix: `disabled` item was brighter than active (invalid `rgba(...)66` color); proper muted colors now
- `href` + `as` (router Link), `size: 'sm' | 'md'`, `forwardRef`, native attributes pass through
- Collapsed mode: `aria-label`, tooltip with the label (`collapsedTooltip`), and a collapsed group opens a flyout with its children on click

### AppSidebar
- `variant: 'floating'`, `floatingOffset`, `collapsible` (built-in toggle), `collapseLabel`, `header`, `footer`; borders use longhand properties, so switching variants at runtime does not trigger the React shorthand warning

### Breadcrumb
- `linkComponent` for client-side routers; items without `href` render as a `<button>` instead of `href="#"`

### LineChart, AreaChart
- Fix: the left margin is derived from the widest Y-axis label, so values like "1 200 ms" are not clipped (`margin.left` still overrides)

### DatePicker, ColorPicker, PhoneInput
- Registered in the overlay stack: correct z-index inside Modal / Popover, Escape closes only the picker, nested outside-click handled

## Notes
- Default changes: `Button variant="secondary"` has a tinted background; toasts render above kit overlays (`--sm-ui-z-toast`, default 100050).
- Types: `Select` / `Combobox` `onChange` are now typed (`V`, `V | null` with `clearable`, `V[]` with `multiple`); `NumberInput` `onChange` receives `number | null` only with `allowEmpty`. Code passing `multiple` or `clearable` as a boolean variable needs a cast or the discriminated form.
