# 1.8.0

Fixes and additions from the 2026-12-10 consumer feedback (Toolbox, Projektovnik, SamHub, SAM2, smquiz). Size and default changes are under Notes.

### Global
- One control height scale for every control: `xs` 28 / `sm` 32 / `md` 36 / `lg` 40 px, font 12 / 13 / 14 / 16 px. Fixed `height`, `box-sizing: border-box`, always a 1px border (transparent where invisible), so a variant never changes the size. Applies to Button, Input, Textarea (single row), NumberInput, Select, Combobox, DatePicker, PhoneInput, ColorPicker, SegmentedControl, Tabs, Pagination, CopyButton
- New tokens: `controlHeight`, `controlFontSize`, `controlPaddingX`, `controlIconSize`, `fieldLabelGap` (6px label-to-field gap on every field), `focusRing`, type `ControlSize`
- Fix: hardcoded `#E8612D` replaced by the primary `#FC4F00` (Tabs, Select / Combobox selected item, DatePicker selected day, Pagination, Stepper, Progress, Breadcrumb and others)
- Fonts are CSS variables: `--sm-ui-font` and `--sm-ui-font-display` (fallback `'Zalando Sans'` / `'Zalando Sans Expanded'`), so `next/font` works
- `fonts.css` is now shipped in `dist/fonts/` and exported as `@smworks-cz/ui-kit/fonts.css`; it also defines the two font variables
- Bundle starts with `'use client'` (Next.js App Router)
- `useTheme` is SSR-safe (`useSyncExternalStore` with a server snapshot): the server renders light, the client switches to the real `data-theme` right after hydration
- On touch devices native fields get at least 16px font to prevent iOS Safari zoom
- `aria-*` / `data-*` pass through to NumberInput, Select, Combobox, Slider, SegmentedControl, Tabs, Pagination, FileUpload, DatePicker, Tag, Table, DataGrid, EmptyState, Alert, Stat, CopyButton, ColorPicker, OTPInput, PhoneInput
- New preview page "Zarovnani" and `yarn test:alignment` (Playwright) that measures control heights and bottom edges in both themes

### Button
- New variants `ghost`, `danger-ghost`, `link`
- New size `xs` (28px)
- `active` - toggle state, highlighted background and `aria-pressed`
- `tooltip` - wraps the button in Tooltip, works on disabled buttons
- Icon-only Button is a true square (width = height) and requires `aria-label` (typed)
- `loading` no longer changes the width; the spinner is overlaid. A text button without an icon hides the text while loading
- Same focus ring on all variants (`:focus-visible`)

### IconButton
- Deprecated, will be removed in 2.0. Now a wrapper over Button with a one-time dev warning:

| IconButton | Button |
|---|---|
| `variant="default"` | `variant="secondary"` |
| `variant="ghost"` | `variant="ghost"` |
| `variant="outline"` | `variant="outline"` |
| `variant="danger"` | `variant="danger-ghost"` |
| `label="..."` | `aria-label="..."` |
| `size="xs"` (24px) | `size="xs"` (28px) |
| `icon`, `active`, `tooltip`, `loading`, `disabled`, `ref` | same |

Find usages: `grep -rn "IconButton" resources/ src/`

### CopyButton
- Built on Button; new size `xs`

### Pagination
- Heights 28 / 32 / 36 / 40; new size `xs`

### Tooltip
- Fix: no longer drops the child's `ref` (a Button with `tooltip` used as a Popover trigger anchored to the top-left corner)
- Fix: shows over disabled children (wraps them in an `inline-flex` span)

### Popover
- `arrow`, `matchWidth` (panel width = trigger width), `centered` (panel centered in the viewport)
- Fix: returns focus to the trigger on close and no longer overwrites the trigger's `ref`

### DropdownMenu
- `align` (`'start' | 'center' | 'end'`) and `offset`
- Fix: Enter and Space are no longer swallowed from controls inside the menu

### Modal / Drawer / Sheet
- Fix: focus trap includes `iframe` and keeps Tab inside when a nested portaled Popover or Select is open
- Drawer: `offsetTop` / `offsetBottom` for `variant="floating"`

### Input / NumberInput / PhoneInput / ColorPicker
- Fixed heights from the scale; new size `xs`
- ColorPicker: new `size` prop

### Textarea
- `inputStyle` for the native textarea; single-row min height follows the scale; new size `xs`
- Inline variant focus uses primary and the shared focus ring

### Select
- `aria-labelledby` on the trigger
- Clear and tag-remove buttons are real `<button>` elements, reachable by keyboard
- Fix: label gap 6px (was 4px, field sat 2px higher)
- Fix: closing animation timer is cleared on unmount

### Combobox
- `helperText`
- `onInputChange(value, reason)` with `reason: 'input' | 'select' | 'reset' | 'clear'` (type `ComboboxInputChangeReason`); no longer called inside a state updater
- Clicking a focused but closed Combobox opens it
- Clear and tag-remove buttons are real `<button>` elements; Backspace on an empty multiple field also calls `onDeselect`
- Fix: closing animation timer is cleared on unmount

### DatePicker
- `aria-labelledby` on the trigger; clear button is a real `<button>`
- `onChange` / `value` typed by `mode` (`DatePickerSingleProps` / `DatePickerRangeProps`)
- Fix: `range` + `showTime` keeps the end time on the second click instead of resetting to 00:00

### Checkbox / Radio / Switch
- Fix: clicking or pressing Space on the native input no longer calls `onChange` twice

### SegmentedControl / Tabs / RadioGroup
- Generic value type: `SegmentedControl<V>`, `Tabs<V>`, `RadioGroup<V>`
- SegmentedControl and Tabs: new size `xs`, fixed heights, `ref` forwarding
- Fix: SegmentedControl indicator is measured with `offsetLeft` / `offsetWidth` and a ResizeObserver (no drift inside an opening Modal)

### Slider
- Props typed by `range` (`SliderSingleProps` / `SliderRangeProps`)

### Table / DataGrid / MobileDataCard
- Generic row type inferred from `data`
- Table: `align` on `TableColumn` (header and cells), `rowStyle(row, index)`, `rowTone(row, index)` (`'success' | 'warning' | 'error' | 'info'`)
- DataGrid: sorting (`sortKey`, `sortDirection`, `onSort`, column `sortable`) like Table

### DragList / SortableList
- DragList generic (`DragList<T>`); expand chevron has `aria-label` and `aria-expanded`
- Fix: SortableList no longer swallows Space / Enter from fields inside a row

### Accordion
- `size="sm"` compact header
- Collapsed panel is `inert` (not reachable by Tab)
- Fix: item title stretches to the header width
- Uncontrolled Accordion reacts to changes of an item's `defaultOpen`

### Card
- Fix: header wraps, `headerActions` no longer cut off on mobile

### Timeline
- `dotVariant` (`'filled' | 'tinted' | 'outline'`); `tinted` follows a custom hex `color`
- Item content uses body typography (14px, primary text color)

### SidebarItem
- `suffix` slot (count, badge, status); `target` / `rel` pass through on links
- Fix: collapsed flyout no longer remounts the trigger (focus stayed on the item); flyout has `role="dialog"`

### Navbar
- `sticky` z-index comes from `--sm-ui-z-navbar` (default 1000)

### Badge
- `variant="default"` is deprecated (alias of `brand`); use `neutral` for a gray badge. Default changes to `neutral` in 2.0

### AvatarStack
- `overlap` (default true) and `shape` (`'circle' | 'square'`)

### BarChart
- Series `color` can be a function `(value, index, category) => string` for per-bar colors

### New components
- `PeriodFilter` - year / quarter / month / custom range filter, plus `resolvePeriod(value)` helper
- `AccessDenied` - "no access" frame built on Alert
- `Heatmap` and `FunnelChart` charts
- `Chat` - message thread with streaming state, Markdown for assistant messages, auto-growing composer
- `Markdown` - dependency-free Markdown renderer (no `dangerouslySetInnerHTML`, tolerant of incomplete streamed input)
- `WidgetGrid` with `WidgetGrid.Item` / `Widget` - dashboard grid with responsive `colSpan`

## Notes
- Size changes: fields at `md` go from 39px to 36px and their font from 16px to 14px; Button `sm` 30 -> 32, `lg` 42 -> 40; IconButton `lg` 44 -> 40, `xs` 24 -> 28; Pagination `sm` 28 -> 32, `lg` 44 -> 40; ColorPicker 42 -> 36; icon-only CopyButton `md` about 28 -> 36. Text buttons have narrower horizontal padding (`md` 16 -> 12px).
- Accordion `defaultOpen` is read per item and the kit sets the item `key` (behavior since 1.7.0).
