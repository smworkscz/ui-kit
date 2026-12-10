import { writeFileSync, mkdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, '..', 'preview', 'public', 'llm');
const PKG = '@smworks-cz/ui-kit';

mkdirSync(OUT, { recursive: true });

// ─── Component definitions ──────────────────────────────────────────────────

const components = [
  {
    id: 'button',
    name: 'Button',
    category: 'Forms',
    description: 'Button for primary actions, secondary operations, outline, ghost, danger and link variants. Supports icons, loading state, active (toggle) state, built-in tooltip, and can render as a link.',
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'danger-outline' | 'danger-ghost' | 'link'", default: "'primary'", desc: 'Visual style. secondary has a subtle tinted background, outline only a border, ghost has no background or border until hover. danger is filled red (#EF3838); danger-outline is a red outline with red text; danger-ghost is red text without background. link has no background and no side padding, underline on hover.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset. Fixed height: xs 28px, sm 32px, md 36px, lg 40px.' },
      { name: 'icon', type: 'ReactNode', desc: 'Optional icon (SVG or component).' },
      { name: 'iconPosition', type: "'left' | 'right'", default: "'left'", desc: 'Icon position relative to text.' },
      { name: 'loading', type: 'boolean', desc: 'Shows spinner and disables interaction. The button keeps its width (no layout jump).' },
      { name: 'loadingPosition', type: "'replace' | 'after-text'", default: "'replace'", desc: 'Spinner position during loading.' },
      { name: 'fullWidth', type: 'boolean', desc: 'Fills the available width (flex: 1 1 auto, min-width: 0). In a flex row next to other buttons it fills the remainder without overflowing.' },
      { name: 'active', type: 'boolean', desc: 'Pressed / toggle state (toolbar bold/italic, active filter). Highlights the background and sets aria-pressed. Omit for a non-toggle button (no aria-pressed rendered).' },
      { name: 'tooltip', type: 'ReactNode', desc: 'Wraps the button in a Tooltip. Useful for icon-only buttons.' },
      { name: 'href', type: 'string', desc: 'If provided, renders as <a> instead of <button> and accepts anchor attributes (target, rel, download).' },
      { name: 'children', type: 'ReactNode', desc: 'Button text content. Required unless aria-label is provided (icon-only).' },
      { name: 'aria-label', type: 'string', desc: 'Required when there are no children (icon-only button); enforced by the TypeScript types.' },
      { name: 'style', type: 'CSSProperties', desc: 'Inline styles for the root element.' },
      { name: 'className', type: 'string', desc: 'Additional CSS class for the root element.' },
      { name: '...rest', type: 'ButtonHTMLAttributes | AnchorHTMLAttributes', desc: 'disabled, onClick, type, form, aria-*, data-* and other native attributes pass through to the <button> / <a>.' },
    ],
    usage: `<Button variant="primary" onClick={handleClick}>Save</Button>
<Button variant="outline" icon={<PlusIcon size={16} />}>Add</Button>
<Button variant="ghost" size="xs">Cancel</Button>
<Button variant="danger-ghost" icon={<TrashIcon />} aria-label="Delete" tooltip="Delete" />
<Button variant="ghost" icon={<TextBIcon />} aria-label="Bold" active={isBold} onClick={toggleBold} />
<Button loading>Processing...</Button>
<Button href="/about" variant="link">Link button</Button>`,
    notes: ['Renders as `<a>` when `href` is provided, otherwise `<button>`', 'Icon-only mode (square) when no children provided; `aria-label` is then required by the types', 'An icon passed as a child (`<Button><PlusIcon /> Add</Button>`) stays on one line; prefer the `icon` prop', 'Height matches the form control scale (xs 28 / sm 32 / md 36 / lg 40), so buttons align with Input, Select and DatePicker of the same size', 'Forwards ref to the <button> / <a> (usable directly as a Tooltip / Popover trigger)', 'Uses `@phosphor-icons/react` for icons'],
  },
  {
    id: 'iconbutton',
    name: 'IconButton',
    category: 'Forms',
    description: 'DEPRECATED (removed in 2.0). Thin wrapper over Button kept for compatibility; use `<Button icon={...} aria-label="..." />` instead. Icon-only button with required accessible label.',
    props: [
      { name: 'icon', type: 'ReactNode', required: true, desc: 'Icon element.' },
      { name: 'label', type: 'string', required: true, desc: 'Accessible aria-label (maps to Button aria-label).' },
      { name: 'variant', type: "'default' | 'ghost' | 'outline' | 'danger'", default: "'default'", desc: 'Visual style. Mapped to Button variants (see notes).' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (28 / 32 / 36 / 40px).' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables interaction.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Shows spinner and disables interaction.' },
      { name: 'active', type: 'boolean', default: 'false', desc: 'Pressed toggle state (toolbar bold/italic). Highlights the background and sets aria-pressed.' },
      { name: 'tooltip', type: 'ReactNode', desc: 'Tooltip content on hover.' },
      { name: 'type', type: "'button' | 'submit' | 'reset'", default: "'button'", desc: 'Native button type.' },
      { name: 'onClick', type: '(e: MouseEvent<HTMLButtonElement>) => void', desc: 'Click callback.' },
      { name: 'style', type: 'CSSProperties', desc: 'Inline styles.' },
      { name: 'className', type: 'string', desc: 'Additional CSS class.' },
      { name: '...rest', type: 'ButtonHTMLAttributes', desc: 'title, form, tabIndex, onKeyDown, aria-*, data-* pass through to the <button>.' },
    ],
    usage: `// Deprecated
<IconButton icon={<TrashIcon size={16} />} label="Delete" variant="danger" onClick={handleDelete} />

// Replacement
<Button variant="danger-ghost" icon={<TrashIcon size={16} />} aria-label="Delete" onClick={handleDelete} />`,
    notes: ['Deprecated: use `Button` with `icon` and no children. Logs a one-time dev warning', 'Mapping to Button: variant `default` -> `secondary`, `ghost` -> `ghost`, `outline` -> `outline`, `danger` -> `danger-ghost`; prop `label` -> `aria-label`', 'Forwards ref to the <button>'],
  },
  {
    id: 'formfield',
    name: 'FormField',
    category: 'Forms',
    description: 'Wrapper for form controls providing label, helper text, error message, and optional inline layout.',
    props: [
      { name: 'label', type: 'string | ReactNode', desc: 'Field label.' },
      { name: 'required', type: 'boolean', default: 'false', desc: 'Show required indicator.' },
      { name: 'helperText', type: 'string | ReactNode', desc: 'Helper text below the control.' },
      { name: 'error', type: 'string | ReactNode', desc: 'Error message below the control.' },
      { name: 'inline', type: 'boolean', default: 'false', desc: 'Inline layout (label beside control).' },
      { name: 'labelWidth', type: 'number | string', default: "'120px'", desc: 'Label width in inline mode.' },
    ],
    usage: `<FormField label="Email" required error="This field is required">
  <Input placeholder="you@example.com" />
</FormField>

<FormField label="Name" inline labelWidth="150px" helperText="Your full name.">
  <Input />
</FormField>`,
  },
  {
    id: 'fieldlabel',
    name: 'FieldLabel',
    category: 'Forms',
    description: 'Standalone field label in the kit typography (Zalando Sans Expanded, 10px, uppercase) for custom controls that have no label prop.',
    props: [
      { name: 'children', type: 'ReactNode', required: true, desc: 'Label text.' },
      { name: 'required', type: 'boolean', default: 'false', desc: 'Required asterisk.' },
      { name: 'as', type: "'label' | 'span'", default: "'label'", desc: 'Render as <label> (with htmlFor) or <span> for non-form elements.' },
      { name: '...rest', type: 'LabelHTMLAttributes', desc: 'htmlFor, id, style, className, data-*.' },
    ],
    usage: `<FieldLabel htmlFor="color" required>Color</FieldLabel>
<ColorSwatches id="color" />

<FieldLabel as="span">Settings</FieldLabel>`,
    notes: ['Same typography as the label prop of Input / Select / Textarea; the values are also exported as tokens.fieldLabel'],
  },
  {
    id: 'input',
    name: 'Input',
    category: 'Forms',
    description: 'Text input with icon support, loading state, validation, clear button, and password toggle.',
    props: [
      { name: 'label', type: 'string', desc: 'Label text above the input (uppercase styled).' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon inside the field.' },
      { name: 'iconPosition', type: "'left' | 'right'", default: "'left'", desc: 'Icon position.' },
      { name: 'error', type: 'boolean | string', default: 'false', desc: 'Error state. String displays error message below.' },
      { name: 'helperText', type: 'string', desc: 'Helper text below input.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Shows spinner, makes read-only.' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: 'Shows clear button.' },
      { name: 'passwordToggle', type: 'boolean', desc: 'Shows eye icon for password visibility. Auto-enabled for type="password".' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset. Fixed border-box height: xs 28px / sm 32px / md 36px / lg 40px (font 12 / 13 / 14 / 16px). The inline variant keeps a compact content-based height.' },
      { name: 'variant', type: "'default' | 'inline'", default: "'default'", desc: 'inline = no background/border at rest, border on hover/focus. For click-to-edit in table cells.' },
      { name: 'onCommit', type: '(value: string) => void', desc: 'Called on blur and Enter only when the value changed since focus (click-to-edit save).' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretches to full width.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables input.' },
      { name: 'inputStyle', type: 'CSSProperties', desc: 'Inline styles for the native <input> (style goes to the wrapper).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper <div>, not the native input.' },
      { name: '...rest', type: 'InputHTMLAttributes', desc: 'Other native input attributes (aria-*, data-*, name, onChange, ...) pass through to the <input>.' },
    ],
    usage: `<Input label="Email" placeholder="you@example.com" />
<Input icon={<MagnifyingGlassIcon size={16} />} placeholder="Search..." />
<Input type="password" label="Password" />
<Input error="This field is required" />
<Input loading clearable />
<Input variant="inline" value={name} onChange={...} onCommit={save} />`,
    notes: ['Extends native `<input>` HTML attributes', 'Password toggle auto-enabled for type="password"; toggle and clear are real <button> elements (keyboard accessible)', 'Placeholder color follows the theme tokens (#888888 light, #ACACAC dark)', 'Forward ref supported'],
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Forms',
    description: 'Dropdown select with search, option groups, multi-select, clear, and keyboard navigation. Values can be string or number; the onChange type follows multiple / clearable.',
    props: [
      { name: 'label', type: 'string', desc: 'Label text above the select (uppercase styled).' },
      { name: 'required', type: 'boolean', default: 'false', desc: 'Shows a required asterisk on the label (parity with Input/FormField).' },
      { name: 'options', type: '(SelectOption<V> | { label: string; options: SelectOption<V>[] })[]', required: true, desc: 'Options { value: V; label?; disabled? } or groups { label, options } (optgroup). V = string | number, inferred from options.' },
      { name: 'value', type: 'V | null (multiple: V[])', desc: 'Current value. V (string | number) is inferred from options; the prop types are a union on multiple / clearable.' },
      { name: 'onChange', type: '(value: V) => void', desc: 'Change callback. With clearable: (value: V | null); with multiple: (value: V[]).' },
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Enable multi-select.' },
      { name: 'searchable', type: 'boolean', default: 'false', desc: 'Show search/filter input in dropdown.' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: 'Show clear button (onChange may then receive null; in multiple mode it clears to []).' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable select.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show spinner instead of chevron.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state or message.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset, same heights as Input / DatePicker / Combobox (28 / 32 / 36 / 40px).' },
      { name: 'placeholder', type: 'string', default: "'Vyberte…'", desc: 'Placeholder text.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', desc: 'Called when the dropdown opens/closes.' },
      { name: 'id', type: 'string', desc: 'id of the trigger (for label htmlFor). Auto-generated.' },
      { name: 'ref', type: 'Ref<HTMLDivElement>', desc: 'Forwarded ref to the trigger: ref.current.focus().' },
      { name: 'onSearch', type: '(query: string) => Promise<SelectOption[]>', desc: 'Async server-side search.' },
      { name: 'creatable', type: 'boolean', default: 'false', desc: 'Allow creating new values.' },
      { name: 'onCreateOption', type: '(label: string) => void', desc: 'Called when creating new value.' },
      { name: 'chipDisplay', type: "'inline' | 'count'", default: "'inline'", desc: 'How to display selected items in multiple mode.' },
      { name: 'renderOption', type: '(option, selected) => ReactNode', desc: 'Custom option rendering (replaces the whole row including the check icon).' },
      { name: 'renderValue', type: '(option) => ReactNode', desc: 'Custom selected value rendering.' },
      { name: 'maxDropdownHeight', type: 'number', default: '240', desc: 'Max height of the list before scrolling.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'data-*, aria-* and other div attributes pass through to the root wrapper. aria-label (when there is no label prop) is applied to the trigger as its accessible name.' },
    ],
    usage: `<Select
  label="Framework"
  options={[
    { value: 'react', label: 'React' },
    { value: 'vue', label: 'Vue' },
    { value: 'angular', label: 'Angular' },
  ]}
  value={value}
  onChange={setValue}
  searchable
  clearable
/>

// Groups + number values
<Select
  options={[
    { label: 'Spring', options: [{ value: 3, label: 'March' }, { value: 4, label: 'April' }] },
    { label: 'Summer', options: [{ value: 6, label: 'June' }] },
  ]}
  value={month}                 // number | null
  onChange={(v) => setMonth(v)} // (value: number | null) with clearable
  clearable
/>`,
    notes: ['Portal-based dropdown for proper stacking; works inside Modal, Popover and Sheet (nested overlay stack)', 'Dropdown grows to content width (min = field width, max = viewport); long labels wrap instead of being cut', 'Keyboard navigation (arrows, enter, escape); Escape closes only the dropdown, not the parent modal', 'Multi-select shows tags for selected values', 'Values are compared with ===, so 0 and "0" are different options'],
  },
  {
    id: 'datepicker',
    name: 'DatePicker',
    category: 'Forms',
    description: 'Date picker with calendar popup. Supports single and range mode with optional time selection, presets, and disabled dates.',
    props: [
      { name: 'mode', type: "'single' | 'range'", default: "'single'", desc: 'Selection mode.' },
      { name: 'showTime', type: 'boolean', default: 'false', desc: 'Add time selection (hours 0-23, minutes 0-59; type freely or use arrow keys).' },
      { name: 'open', type: 'boolean', desc: 'Controlled open state of the calendar popover. When set, parent controls open via onOpenChange.' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', desc: 'Initial open state for uncontrolled usage.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', desc: 'Called when the popover requests open/close.' },
      { name: 'value', type: "Date | null (mode single) | [Date | null, Date | null] (mode range)", desc: 'Current value; typed by mode (props are a discriminated union on mode).' },
      { name: 'onChange', type: "(value: Date | null) => void (single) | (value: [Date | null, Date | null]) => void (range)", desc: 'Change callback, typed by mode. In range mode the end is null while the selection is in progress.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'required', type: 'boolean', desc: 'Shows a required asterisk on the label.' },
      { name: 'helperText', type: 'string', desc: 'Helper text below the field (hidden while an error message is shown).' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Shows a spinner and makes the field non-interactive.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretches to the container width.' },
      { name: 'firstDayOfWeek', type: 'number', default: '1', desc: 'First day of the week (ISO: 1 = Monday).' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable interaction.' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: 'Shows a clear button (resets to null; in range mode to [null, null]).' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (height 28 / 32 / 36 / 40px).' },
      { name: 'minDate', type: 'Date', desc: 'Minimum allowed date.' },
      { name: 'maxDate', type: 'Date', desc: 'Maximum allowed date.' },
      { name: 'presets', type: 'Array<{ label: string; value: Date | [Date, Date] }>', desc: 'Quick-select date presets shown in the calendar.' },
      { name: 'presetsLabel', type: 'string', default: "'Rychlý výběr'", desc: 'Header text for presets section.' },
      { name: 'disabledDates', type: '(date: Date) => boolean', desc: 'Function to disable specific dates in the calendar.' },
      { name: 'placeholder', type: 'string', desc: 'Placeholder text (default derived from mode / showTime).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'data-*, aria-* and other div attributes pass through to the root wrapper.' },
    ],
    usage: `<DatePicker label="Date" value={date} onChange={setDate} />
<DatePicker mode="range" value={[start, end]} onChange={setRange} />
<DatePicker showTime label="Date & Time" />`,
    notes: ['Popover has a fixed width per size (does not stretch to the trigger)', 'Registered in the overlay stack: works inside Modal / Popover, Escape closes only the calendar'],
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    description: 'Checkbox with indeterminate state, error messages, and size variants.',
    props: [
      { name: 'checked', type: 'boolean', default: 'false', desc: 'Checked state.' },
      { name: 'onChange', type: '(checked: boolean) => void', desc: 'Change callback.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable interaction.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state or message.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'indeterminate', type: 'boolean', default: 'false', desc: 'Show dash instead of checkmark.' },
      { name: 'block', type: 'boolean', default: 'false', desc: 'Block layout (display: flex; width: fit-content): stacked checkboxes do not flow inline even without a wrapper. Default stays inline-flex.' },
      { name: 'aria-label / aria-labelledby', type: 'string', desc: 'Accessible name when there is no visible label.' },
      { name: 'name / value / id', type: 'string', desc: 'Native input attributes pass through (FormData, label htmlFor). data-* too.' },
    ],
    usage: `<Checkbox label="I agree" checked={agreed} onChange={setAgreed} name="agree" />
<Checkbox indeterminate label="Select all" />
<Checkbox block label="Stacked without a wrapper" />`,
  },
  {
    id: 'radio',
    name: 'RadioGroup',
    category: 'Forms',
    description: 'Radio button group for selecting one option from a list.',
    props: [
      { name: 'value', type: 'V', desc: 'Currently selected value. RadioGroup is generic (V extends string): value / onChange / options are typed to your union of literals.' },
      { name: 'onChange', type: '(value: V) => void', desc: 'Change callback.' },
      { name: 'options', type: '{ value: V; label: string; helperText?: string; disabled?: boolean }[]', required: true, desc: 'List of options. helperText renders muted under the option label.' },
      { name: 'name', type: 'string', desc: 'name for all radios in the group (FormData, arrow keys). Auto-generated.' },
      { name: 'label', type: 'string', desc: 'Group label.' },
      { name: 'direction', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Layout direction.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'helperText', type: 'string', desc: 'Helper text under the whole group.' },
    ],
    usage: `<RadioGroup
  label="Notification method"
  options={[
    { value: 'email', label: 'Email' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Push', helperText: 'Only on mobile devices' },
  ]}
  value={method}
  onChange={setMethod}
/>`,
    notes: ['Standalone Radio: { value, checked, onChange, label, helperText?, name?, disabled? } plus native input attributes', 'Arrow keys move the selection within radios sharing the same name'],
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'Forms',
    description: 'Toggle switch with smooth animation.',
    props: [
      { name: 'checked', type: 'boolean', default: 'false', desc: 'Toggle state.' },
      { name: 'onChange', type: '(checked: boolean) => void', desc: 'Change callback.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable interaction.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'aria-label / aria-labelledby', type: 'string', desc: 'Accessible name when there is no visible label (switch matrices).' },
      { name: 'name / value / id', type: 'string', desc: 'Native input attributes pass through (FormData). data-* too.' },
    ],
    usage: `<Switch label="Dark mode" checked={dark} onChange={setDark} />
<Switch aria-label="Email: new tasks" name="email_tasks" checked={on} onChange={setOn} />`,
  },
  {
    id: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    description: 'Multi-line text input with character counter, auto-height, and resize options.',
    props: [
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'helperText', type: 'string', desc: 'Helper text below.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (font 12 / 13 / 14 / 16px, padding follows the control scale).' },
      { name: 'required', type: 'boolean', desc: 'Shows a required asterisk on the label.' },
      { name: 'disabled', type: 'boolean', desc: 'Disables the field.' },
      { name: 'loading', type: 'boolean', desc: 'Read-only with reduced opacity.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretches to full width.' },
      { name: 'rows', type: 'number', default: '4', desc: 'Visible rows.' },
      { name: 'maxLength', type: 'number', desc: 'Max characters (shows counter).' },
      { name: 'resize', type: "'none' | 'vertical' | 'both'", default: "'vertical'", desc: 'Resize mode.' },
      { name: 'autoHeight', type: 'boolean', default: 'false', desc: 'Auto-grow to fit content.' },
      { name: 'minRows', type: 'number', default: '1', desc: 'Min rows (with autoHeight).' },
      { name: 'maxRows', type: 'number', desc: 'Max rows before scrolling (with autoHeight).' },
      { name: 'variant', type: "'default' | 'inline'", default: "'default'", desc: 'inline = no background/border at rest, border on hover/focus (cell editing). Pair with autoHeight.' },
      { name: 'onCommit', type: '(value: string) => void', desc: 'Called on blur and Ctrl/Cmd+Enter only when the value changed since focus.' },
      { name: 'inputStyle', type: 'CSSProperties', desc: 'Inline styles for the native <textarea> (style goes to the wrapper).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper element, not the native textarea.' },
      { name: '...rest', type: 'TextareaHTMLAttributes', desc: 'Other native textarea attributes (aria-*, data-*, name, onChange, ...) pass through to the <textarea>.' },
    ],
    usage: `<Textarea label="Description" placeholder="Write..." maxLength={500} />
<Textarea autoHeight minRows={2} maxRows={10} />
<Textarea variant="inline" autoHeight value={note} onChange={...} onCommit={save} />`,
  },
  {
    id: 'slider',
    name: 'Slider',
    category: 'Forms',
    description: 'Range slider for selecting numeric values. Supports range mode.',
    props: [
      { name: 'value', type: 'number | [number, number]', required: true, desc: 'Current value. number when range is false, [from, to] when range is true (props are a discriminated union on range).' },
      { name: 'onChange', type: '(value: number) => void | (value: [number, number]) => void', desc: 'Change callback (every step while dragging).' },
      { name: 'onChangeEnd', type: '(value: number) => void | (value: [number, number]) => void', desc: 'Called once on mouse release with the final value (save without debounce).' },
      { name: 'min', type: 'number', default: '0', desc: 'Minimum value.' },
      { name: 'max', type: 'number', default: '100', desc: 'Maximum value.' },
      { name: 'step', type: 'number', default: '1', desc: 'Step size.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'showValue', type: 'boolean', default: 'false', desc: 'Show current value.' },
      { name: 'range', type: 'boolean', default: 'false', desc: 'Range mode (min-max); switches value / onChange to tuple types.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables the slider.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'aria-*, data-*, id and other div attributes pass through to the root.' },
    ],
    usage: `<Slider value={50} onChange={setValue} label="Volume" showValue />
<Slider value={[20, 80]} onChange={setRange} range />`,
  },
  {
    id: 'fileupload',
    name: 'FileUpload',
    category: 'Forms',
    description: 'File upload with drag & drop zone, compact input-style, or primary button variant.',
    props: [
      { name: 'variant', type: "'dropzone' | 'button'", default: "'dropzone'", desc: 'Visual variant — large zone or compact button.' },
      { name: 'buttonStyle', type: "'default' | 'primary'", default: "'default'", desc: 'Button variant style — neutral input or primary orange button.' },
      { name: 'showFileList', type: 'boolean', default: 'true', desc: 'Show uploaded file list below component.' },
      { name: 'value', type: 'File[]', desc: 'Controlled file list. Pass [] to hide files (e.g. after processing upload elsewhere).' },
      { name: 'onFiles', type: '(files: File[]) => void', desc: 'Callback with selected files.' },
      { name: 'onReject', type: '(rejected: { file: File; reason: "size" | "duplicate" }[]) => void', desc: 'Files the kit rejected (over maxSize, duplicate in multiple). The rest of the batch is still accepted.' },
      { name: 'accept', type: 'string', desc: "Allowed file types (e.g. 'image/*,.pdf')." },
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Allow multiple files.' },
      { name: 'maxSize', type: 'number', desc: 'Max file size in bytes. Rejects only oversized files, not the whole batch.' },
      { name: 'dedupe', type: 'boolean', default: 'true', desc: 'In multiple mode skip files already in the list (name + size + lastModified).' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable upload.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'helperText', type: 'string', desc: 'Helper text under the zone.' },
      { name: 'buttonLabel', type: 'string', desc: 'Button variant text (overrides the file name).' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'aria-*, data-*, id and other div attributes pass through to the root.' },
    ],
    usage: `<FileUpload label="Documents" accept="image/*,.pdf" multiple onFiles={handleFiles} />
<FileUpload variant="button" label="Avatar" accept="image/*" />
<FileUpload variant="button" buttonStyle="primary" label="Upload" showFileList={false} />

// Controlled — grab file immediately, don't show filename
<FileUpload value={[]} onFiles={(files) => handleUpload(files)} />`,
  },
  {
    id: 'segmentedcontrol',
    name: 'SegmentedControl',
    category: 'Forms',
    description: 'Segmented toggle for choosing between a few options. Animated sliding indicator.',
    props: [
      { name: 'data', type: "(V | { value: V; label?: string; icon?: ReactNode; disabled?: boolean })[]", required: true, desc: 'Segment data. Can have icon, label, or both.' },
      { name: 'value', type: 'V', required: true, desc: 'Currently selected value. The component is generic (V extends string): value / onChange are typed to your union of literals.' },
      { name: 'onChange', type: '(value: V) => void', required: true, desc: 'Change callback.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (height 28 / 32 / 36 / 40px).' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretch to container width.' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Orientation.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable all segments.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'aria-label, aria-*, data-*, id and other div attributes pass through to the root.' },
    ],
    usage: `<SegmentedControl data={['List', 'Grid', 'Table']} value={view} onChange={setView} />
<SegmentedControl
  data={[
    { value: 'free', label: 'Free' },
    { value: 'pro', label: 'Pro' },
    { value: 'enterprise', label: 'Enterprise', disabled: true },
  ]}
  value={plan}
  onChange={setPlan}
/>

// Icon only
<SegmentedControl
  data={[
    { value: 'list', icon: <ListIcon size={16} /> },
    { value: 'grid', icon: <GridFourIcon size={16} /> },
  ]}
  value={view}
  onChange={setView}
/>

// Icon + label
<SegmentedControl
  data={[
    { value: 'light', label: 'Light', icon: <SunIcon size={14} /> },
    { value: 'dark', label: 'Dark', icon: <MoonIcon size={14} /> },
  ]}
  value={theme}
  onChange={setTheme}
/>`,
  },
  // ── Data display ──────────────────────────────────────────────────────
  {
    id: 'table',
    name: 'Table',
    category: 'Data Display',
    description: 'Data table with sorting, loading state, custom cell rendering, clickable rows, and row actions.',
    props: [
      { name: 'columns', type: 'TableColumn[]', required: true, desc: 'Column definitions: { key: string; header: string; sortable?: boolean; width?: string | number; align?: "left" | "center" | "right" (default "left", applies to header and cells); render?: (value, row: T, index) => ReactNode }.' },
      { name: 'data', type: 'T[]', required: true, desc: 'Data rows. Table is generic in the row type T (columns, onRowClick, rowActions, rowStyle and rowTone are typed with it).' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton rows.' },
      { name: 'emptyText', type: 'string', default: "'Žádná data'", desc: 'Empty state text.' },
      { name: 'onSort', type: "(key: string, direction: 'asc' | 'desc') => void", desc: 'Sort callback (sorting itself is done by the consumer).' },
      { name: 'striped', type: 'boolean', default: 'false', desc: 'Alternating row colors.' },
      { name: 'hoverable', type: 'boolean', default: 'true', desc: 'Row hover highlight.' },
      { name: 'onRowClick', type: '(row, index) => void', desc: 'Row click callback.' },
      { name: 'rowActions', type: '(row) => ReactNode', desc: 'Render action buttons for each row.' },
      { name: 'rowStyle', type: '(row: T, index: number) => CSSProperties | undefined', desc: 'Custom inline style per row (e.g. background). Takes precedence over rowTone.' },
      { name: 'rowTone', type: "(row: T, index: number) => 'success' | 'warning' | 'error' | 'info' | undefined", desc: 'Semantic row coloring: tinted background and a colored stripe on the left.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the <table>.' },
      { name: '...rest', type: 'TableHTMLAttributes', desc: 'aria-*, data-*, id and other <table> attributes pass through.' },
      { name: 'bordered', type: 'boolean', default: 'true', desc: 'Border, radius and background. false = flush table for use inside Card (no double frame).' },
      { name: 'sortKey / sortDirection', type: "string / 'asc' | 'desc'", desc: 'Visual sort indicator (sorting itself is done by the consumer).' },
    ],
    usage: `<Table
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'role', header: 'Role' },
    { key: 'status', header: 'Status', render: (val) => <Badge label={val} /> },
  ]}
  data={users}
  onSort={(key, dir) => sort(key, dir)}
/>`,
  },
  {
    id: 'card',
    name: 'Card',
    category: 'Data Display',
    description: 'Content card for grouping related information.',
    props: [
      { name: 'title', type: 'ReactNode', desc: 'Card heading.' },
      { name: 'subtitle', type: 'ReactNode', desc: 'Secondary subheading.' },
      { name: 'headerActions', type: 'ReactNode', desc: 'Actions on the right of the title row (link, button, badge). Keeps the kit title typography and header padding.' },
      { name: 'header', type: 'ReactNode', desc: 'Custom header replacing title/subtitle/headerActions; rendered without padding.' },
      { name: 'footer', type: 'ReactNode', desc: 'Footer content (separated by divider).' },
      { name: 'children', type: 'ReactNode', desc: 'Card body.' },
      { name: 'hoverable', type: 'boolean', default: 'false', desc: 'Lift on hover.' },
      { name: 'bordered', type: 'boolean', default: 'true', desc: 'Show border.' },
      { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Spacing of body and footer. The header keeps md padding (and gets a divider) when padding is none.' },
      { name: '...rest', type: 'HTMLAttributes<div>', desc: 'onClick, data-*, aria-* pass through to the root.' },
    ],
    usage: `<Card title="Project" subtitle="Details" footer={<Button>Save</Button>}>
  <p>Card body content</p>
</Card>

// Title + action, flush table
<Card title="Recent changes" headerActions={<Link href="/log">All</Link>} padding="none">
  <Table bordered={false} columns={cols} data={rows} />
</Card>`,
  },
  {
    id: 'accordion',
    name: 'Accordion / AccordionItem',
    category: 'Data Display',
    description: 'Collapsible content sections. Optional controlled open state; open items resize to their content.',
    props: [
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Allow multiple open items (Accordion).' },
      { name: 'value', type: 'string[]', desc: 'Controlled open item ids (Accordion).' },
      { name: 'defaultValue', type: 'string[]', desc: 'Initially open item ids, uncontrolled (Accordion).' },
      { name: 'onChange', type: '(open: string[]) => void', desc: 'Called when open items change (Accordion).' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", desc: 'Size preset of all items: sm = compact header (Accordion).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the Accordion root.' },
      { name: 'title', type: 'ReactNode', required: true, desc: 'Item title, text or node with a Badge (AccordionItem).' },
      { name: 'id', type: 'string', desc: 'Item id for controlled mode; defaults to its index (AccordionItem).' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon left of the title (AccordionItem).' },
      { name: 'extra', type: 'ReactNode', desc: 'Right slot in the header outside the toggle button, e.g. a Badge or a Button (AccordionItem).' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Item content (AccordionItem). Height becomes auto after the animation, so dynamic content is not clipped.' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', desc: 'Start expanded (AccordionItem).' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable toggle (AccordionItem).' },
    ],
    usage: `<Accordion>
  <AccordionItem title="Section 1">Content 1</AccordionItem>
  <AccordionItem title="Section 2" defaultOpen>Content 2</AccordionItem>
</Accordion>

// Controlled + header extras
<Accordion multiple value={open} onChange={setOpen}>
  <AccordionItem id="phase1" title="Phase 1" extra={<Badge label="8 steps" size="sm" variant="neutral" />}>...</AccordionItem>
</Accordion>`,
  },
  {
    id: 'tabs',
    name: 'Tabs / Tab / TabPanel',
    category: 'Data Display',
    description: 'Tabbed content switcher with underline and pills variants.',
    props: [
      { name: 'value', type: 'V', required: true, desc: 'Active tab value (Tabs). Tabs is generic (V extends string): value / onChange are typed to your union of literals.' },
      { name: 'onChange', type: '(value: V) => void', required: true, desc: 'Tab change callback (Tabs).' },
      { name: 'variant', type: "'underline' | 'pills'", default: "'underline'", desc: 'Tab style (Tabs).' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size (Tabs); tab height 28 / 32 / 36 / 40px.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretch tabs (Tabs).' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'aria-*, data-*, id and other div attributes pass through to the Tabs root.' },
      { name: 'Tab: value, label, disabled?, icon?', type: 'string, string, boolean, ReactNode', desc: 'Tab props: unique value, text label, disabled flag, icon before the label.' },
      { name: 'TabPanel: value, children', type: 'string, ReactNode', desc: 'Panel shown while its value equals the active tab.' },
    ],
    usage: `<Tabs value={tab} onChange={setTab}>
  <Tab value="general" label="General" />
  <Tab value="settings" label="Settings" />
  <TabPanel value="general">General content</TabPanel>
  <TabPanel value="settings">Settings content</TabPanel>
</Tabs>`,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'Data Display',
    description: 'Hover tooltip bubble.',
    props: [
      { name: 'content', type: 'string | ReactNode', desc: 'Tooltip content. undefined / null / "" / false renders no bubble (conditional hint pattern).' },
      { name: 'children', type: 'ReactElement', required: true, desc: 'Trigger element. Components without forwardRef are wrapped in a display: contents span automatically.' },
      { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", desc: 'Position.' },
      { name: 'delay', type: 'number', default: '0', desc: 'Show delay in ms.' },
      { name: 'mode', type: "'anchor' | 'cursor'", default: "'anchor'", desc: 'Positioning mode. cursor follows mouse.' },
      { name: 'autoFlip', type: 'boolean', default: 'true', desc: 'Auto-flip when tooltip exits viewport.' },
      { name: 'offset', type: '[number, number]', default: '[0, 0]', desc: 'Offset from trigger/cursor in px.' },
      { name: 'openDelay', type: 'number', desc: 'Open delay in ms. Overrides delay.' },
      { name: 'closeDelay', type: 'number', default: '0', desc: 'Close delay in ms for hover-out grace.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the tooltip bubble.' },
    ],
    usage: `<Tooltip content="Delete this item" position="top">
  <Button variant="outline">Delete</Button>
</Tooltip>

// Conditional hint: no bubble when there is no reason
<Tooltip content={canBuild ? undefined : 'No server assigned'}>
  <Button disabled={!canBuild}>Build</Button>
</Tooltip>`,
    notes: ['Clamped to the viewport in both axes, also in cursor mode', 'Renders above the overlay it is inside (Modal, Drawer)'],
  },
  {
    id: 'popover',
    name: 'Popover',
    category: 'Data Display',
    description: 'Floating panel with arbitrary content, triggered by click or hover. Never leaves the viewport (flip + shift), optionally controlled.',
    props: [
      { name: 'content', type: 'ReactNode | (close: () => void) => ReactNode', required: true, desc: 'Popover content. A function receives close() to dismiss from inside (single-select pickers).' },
      { name: 'children', type: 'ReactElement', required: true, desc: 'Trigger element. Its own onClick/onMouseEnter are composed, not overridden. Components without forwardRef are wrapped automatically.' },
      { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'", desc: 'Preferred side.' },
      { name: 'align', type: "'start' | 'center' | 'end'", default: "'center'", desc: 'Alignment along the trigger axis (horizontal for top/bottom, vertical for left/right).' },
      { name: 'offset', type: 'number', default: '8', desc: 'Gap between trigger and panel in px.' },
      { name: 'autoFlip', type: 'boolean', default: 'true', desc: 'Flip to the opposite side when there is no room. The panel is always shifted to stay 4px inside the viewport.' },
      { name: 'trigger', type: "'click' | 'hover'", default: "'click'", desc: 'Trigger type.' },
      { name: 'open', type: 'boolean', desc: 'Controlled open state; the kit only calls onOpenChange.' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', desc: 'Initial state for uncontrolled usage.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', desc: 'Called on open/close requests (click, outside click, Escape, hover).' },
      { name: 'closeOnClickInside', type: 'boolean', default: 'false', desc: 'Any click inside the content closes the popover (menu-like content).' },
      { name: 'disablePadding', type: 'boolean', default: 'false', desc: 'Remove the default 16px panel padding.' },
      { name: 'padding', type: 'number | string', desc: 'Custom panel padding (number = px). Overrides the default 16px.' },
      { name: 'arrow', type: 'boolean', default: 'false', desc: 'Show an arrow pointing at the trigger (not rendered with centered).' },
      { name: 'matchWidth', type: 'boolean', default: 'false', desc: 'Panel width equals the trigger width (e.g. a picker under a field).' },
      { name: 'centered', type: 'boolean', default: 'false', desc: 'Centers the panel in the viewport instead of anchoring it to the trigger (e.g. a notification panel on mobile). The trigger still opens and closes it.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the popover panel.' },
    ],
    usage: `<Popover content={<div>Popover content here</div>} trigger="click">
  <Button>Open popover</Button>
</Popover>

// Controlled, closed from content, aligned to the trigger start
<Popover open={open} onOpenChange={setOpen} align="start" disablePadding
  content={(close) => <OwnerList onPick={(p) => { setOwner(p); close(); }} />}>
  <Button>Owner: {owner}</Button>
</Popover>`,
    notes: ['Position is measured from the panel at its final size (animation scale ignored)', 'Escape closes only the topmost overlay; clicks into nested portals (Select, DatePicker) do not close the popover', 'DatePicker and SidebarItem flyouts build on the same positioning'],
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'Data Display',
    description: 'Loading placeholder with shimmer animation.',
    props: [
      { name: 'variant', type: "'text' | 'circle' | 'rect'", default: "'text'", desc: 'Shape.' },
      { name: 'width', type: "number | string", default: "'100%'", desc: 'Width.' },
      { name: 'height', type: 'number | string', desc: 'Height.' },
      { name: 'lines', type: 'number', default: '1', desc: 'Number of lines (text variant).' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Shimmer animation.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Skeleton variant="text" lines={3} />
<Skeleton variant="circle" width={48} height={48} />
<Skeleton variant="rect" width="100%" height={200} />`,
  },
  {
    id: 'emptystate',
    name: 'EmptyState',
    category: 'Data Display',
    description: 'Empty state with icon, title, description, and optional action.',
    props: [
      { name: 'title', type: 'string', desc: 'Main heading.' },
      { name: 'description', type: 'string', desc: 'Description text.' },
      { name: 'icon', type: 'ReactNode', desc: 'Illustration icon. A Phosphor icon without an explicit size scales with the size prop.' },
      { name: 'action', type: 'ReactNode', desc: 'Action button.' },
      { name: 'preset', type: "'no-data' | 'no-results' | 'no-permission' | 'error' | 'coming-soon'", desc: 'Preset with default icon, title, description.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset: padding, fonts and icon (32 / 48 / 64 px), including preset icons.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'aria-*, data-*, id, role and other div attributes pass through to the root.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<EmptyState
  icon={<TrayIcon />}
  title="No data"
  description="Nothing here yet."
  action={<Button>Add item</Button>}
/>`,
  },
  {
    id: 'stat',
    name: 'Stat',
    category: 'Data Display',
    description: 'Statistical value display with trend indicator. Supports loading, clickable, and helper text.',
    props: [
      { name: 'label', type: 'string', required: true, desc: 'Stat label.' },
      { name: 'value', type: 'string | number | ReactNode', desc: 'Main value.' },
      { name: 'change', type: 'number', desc: 'Percentage change.' },
      { name: 'changeLabel', type: 'string', desc: 'Change description text.' },
      { name: 'trend', type: "'up' | 'down' | 'neutral'", default: "'neutral'", desc: 'Trend direction.' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton placeholder.' },
      { name: 'onClick', type: '() => void', desc: 'Click callback — stat behaves as a button.' },
      { name: 'helper', type: 'string | ReactNode', desc: 'Helper text below the value.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLElement>', desc: 'aria-*, data-*, id and other attributes pass through to the root.' },
    ],
    usage: `<Stat label="Revenue" value="€52,400" change={8.2} trend="up" />
<Stat label="Users" value="1,234" loading />
<Stat label="Orders" value="89" onClick={() => navigate('/orders')} />`,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'Data Display',
    description: 'User avatar showing an image or initials. Falls back to initials when the image is missing or fails to load. Forwards ref to the root element.',
    props: [
      { name: 'initials', type: 'string', required: true, desc: '1-2 letters (auto-uppercase). Used as fallback when no/failed image.' },
      { name: 'src', type: 'string', desc: 'Image URL. Renders the image; on load error falls back to initials.' },
      { name: 'size', type: "'2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number", default: "'md'", desc: 'Size (2xs: 16px, xs: 20px, sm: 32px, md: 40px, lg: 64px, xl: 96px).' },
      { name: 'borderRadius', type: 'string | number', default: "'8px'", desc: 'Corner rounding.' },
      { name: 'aria-label', type: 'string', desc: 'Accessible name for the avatar (e.g. the full user name).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Avatar initials="JD" size="md" />
<Avatar initials="JN" size="lg" src="/uploads/jana.jpg" />
<Avatar initials="A" size={32} borderRadius="50%" />`,
    notes: ['Forwards ref to the root element — usable directly as a Tooltip/Popover trigger', 'Image fills the avatar (object-fit: cover) and clips to borderRadius', 'Automatic fallback to initials on image error'],
  },
  {
    id: 'avatarstack',
    name: 'AvatarStack',
    category: 'Data Display',
    description: 'Grouped avatars with overlap and automatic +N overflow indicator.',
    props: [
      { name: 'children', type: 'ReactNode', required: true, desc: 'Avatar components as children.' },
      { name: 'max', type: 'number', default: '3', desc: 'Maximum visible avatars. Rest shown as +N.' },
      { name: 'size', type: "'2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number", default: "'sm'", desc: 'Size of all avatars in the stack.' },
      { name: 'spacing', type: "'tight' | 'normal' | 'loose'", default: "'normal'", desc: 'Overlap spacing between avatars.' },
      { name: 'overlap', type: 'boolean', default: 'true', desc: 'Overlap the avatars. false = side by side with a small gap and no ring border.' },
      { name: 'shape', type: "'circle' | 'square'", default: "'circle'", desc: 'Shape of the avatars and the +N badge.' },
      { name: 'direction', type: "'ltr' | 'rtl'", default: "'ltr'", desc: 'Overlap direction.' },
      { name: 'overflowTooltip', type: 'string | ((hiddenCount: number) => string)', desc: 'Tooltip for +N indicator.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<AvatarStack max={3} size="sm">
  <Avatar initials="JN" />
  <Avatar initials="PD" />
  <Avatar initials="KS" />
  <Avatar initials="MC" />
  <Avatar initials="TH" />
</AvatarStack>`,
  },
  {
    id: 'tag',
    name: 'Tag / Badge',
    category: 'Data Display',
    description: 'Tag for categorization. Badge for status labels with semantic color variants, sizes, icon and dot.',
    props: [
      { name: 'label', type: 'string', required: true, desc: 'Tag/Badge text.' },
      { name: 'onRemove', type: '() => void', desc: 'Remove callback, shows an x button (Tag only).' },
      { name: 'variant', type: "'default' | 'brand' | 'neutral' | 'success' | 'info' | 'warning' | 'danger'", default: "'default'", desc: 'Badge color. default is DEPRECATED: it is an alias of brand (orange), not neutral, and stays the default only for compatibility; pass variant explicitly and use neutral for muted grey. (Badge only).' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", desc: 'sm is compact for dense tables (Badge only).' },
      { name: 'uppercase', type: 'boolean', default: 'true', desc: 'Uppercase the label (Badge only).' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon left of the text, 10-12px (Badge only).' },
      { name: 'dot', type: 'boolean', default: 'false', desc: 'Colored dot before the text (Badge only).' },
      { name: 'color', type: 'string | { light: string; dark: string }', desc: 'Custom background, string or per-theme pair; overrides variant (Badge only).' },
      { name: 'textColor', type: 'string | { light: string; dark: string }', desc: 'Custom text color (Badge only).' },
    ],
    usage: `<Tag label="React" onRemove={() => remove('react')} />
<Badge label="NEW" />
<Badge label="Internal" variant="neutral" dot />
<Badge label="Approved" variant="success" icon={<CheckIcon size={10} />} />
<Badge label="Rejected" variant="danger" size="sm" />
<Badge label="Type A" uppercase={false} color={{ light: '#DDF3E1', dark: 'rgba(30,122,42,0.4)' }} textColor={{ light: '#1a1a1a', dark: '#fff' }} />`,
    notes: ['Never encode a status by color alone: add icon or dot', 'Badge variant "default" is deprecated (alias of brand, orange, still the default for compatibility); use "neutral" for quiet states and set variant explicitly', 'Tag and Badge are separate exports from the same module', 'Tag and Badge pass native div attributes (title, aria-*, data-*) through, plus style and className to the root', 'TagItem (list row with label, onFilter, onEdit, onDelete, showActions default true) is exported from the same module'],
  },
  // ── Charts ──────────────────────────────────────────────────────────────
  {
    id: 'linechart',
    name: 'LineChart / AreaChart',
    category: 'Charts',
    description: 'Dependency-free SVG line & area chart. Multiple series, smooth/linear curve, grid, axes, hover tooltip with crosshair, legend, draw-in animation. Responsive to container width.',
    props: [
      { name: 'series', type: 'ChartSeries[]', required: true, desc: 'Series: { name, data: number[], color? }, data aligned to categories.' },
      { name: 'categories', type: 'string[]', required: true, desc: 'X-axis labels.' },
      { name: 'height', type: 'number', default: '260', desc: 'Chart height in px.' },
      { name: 'width', type: 'number', desc: 'Explicit width; omit for responsive (fills container).' },
      { name: 'area', type: 'boolean', default: 'false', desc: 'Fill under the line (AreaChart sets true).' },
      { name: 'curve', type: "'smooth' | 'linear'", default: "'smooth'", desc: 'Line interpolation.' },
      { name: 'showDots', type: 'boolean', default: 'true', desc: 'Point markers.' },
      { name: 'showGrid', type: 'boolean', default: 'true', desc: 'Horizontal grid lines.' },
      { name: 'showXAxis / showYAxis', type: 'boolean', default: 'true', desc: 'Axis labels.' },
      { name: 'showTooltip', type: 'boolean', default: 'true', desc: 'Hover tooltip + crosshair.' },
      { name: 'legend', type: "'top' | 'bottom' | 'none'", default: "'top' (>1 series) / 'none'", desc: 'Legend position.' },
      { name: 'yDomain', type: '[number, number]', desc: 'Fixed y range; default auto (nice, includes 0).' },
      { name: 'strokeWidth', type: 'number', default: '2', desc: 'Line thickness.' },
      { name: 'fillOpacity', type: 'number', default: '0.15', desc: 'Area fill opacity.' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Draw-in animation on mount.' },
      { name: 'valueFormat', type: '(value: number) => string', desc: 'Format axis/tooltip numbers. The left margin grows with the widest label (e.g. "1 200 ms").' },
      { name: 'margin', type: '{ top?, right?, bottom?, left? }', desc: 'Plot margins; an explicit left overrides the automatic one.' },
      { name: 'yTickCount', type: 'number', default: '5', desc: 'Approximate number of y-axis ticks.' },
      { name: 'onPointClick', type: '(info) => void', desc: 'info: { category, categoryIndex, series, value }.' },
      { name: 'ariaLabel', type: 'string', desc: 'Accessible label for the chart.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
    ],
    usage: `<LineChart
  categories={['Po', 'Út', 'St', 'Čt', 'Pá']}
  series={[{ name: 'Návštěvy', data: [120, 200, 150, 80, 170] }]}
/>

<AreaChart categories={months} series={[{ name: 'Tržby', data: revenue }]} />

// Multi-series
<LineChart categories={days} series={[
  { name: 'Web', data: webData },
  { name: 'App', data: appData },
]} />`,
    notes: ['LineChart and AreaChart share an implementation (AreaChart = area default)', 'Default series palette starts at brand #FC4F00; override per series with color', 'data is aligned 1:1 with categories', 'CHART_PALETTE (the default series colors) is exported'],
  },
  {
    id: 'barchart',
    name: 'BarChart',
    category: 'Charts',
    description: 'Dependency-free SVG bar chart. Vertical/horizontal, grouped/stacked, grid, axes, hover tooltip, legend, grow-in animation. Responsive to container width.',
    props: [
      { name: 'series', type: 'BarSeries[]', required: true, desc: 'Series: { name, data: number[], color?: string | ((value: number, index: number, category: string) => string) }, data aligned to categories. A color function colors each bar individually (e.g. by threshold).' },
      { name: 'categories', type: 'string[]', required: true, desc: 'Category labels.' },
      { name: 'height', type: 'number', default: '260', desc: 'Chart height in px.' },
      { name: 'width', type: 'number', desc: 'Explicit width; omit for responsive.' },
      { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Bar direction.' },
      { name: 'stacked', type: 'boolean', default: 'false', desc: 'Stack series instead of grouping.' },
      { name: 'showGrid', type: 'boolean', default: 'true', desc: 'Grid on the value axis.' },
      { name: 'showCategoryAxis / showValueAxis', type: 'boolean', default: 'true', desc: 'Axis labels.' },
      { name: 'showTooltip', type: 'boolean', default: 'true', desc: 'Hover tooltip.' },
      { name: 'showValues', type: 'boolean', default: 'false', desc: 'Value on top of bars (single series, non-stacked).' },
      { name: 'legend', type: "'top' | 'bottom' | 'none'", default: "'top' (>1 series) / 'none'", desc: 'Legend position. With a color function the legend uses the palette color of that series.' },
      { name: 'valueDomain', type: '[number, number]', desc: 'Fixed value range; default auto (includes 0).' },
      { name: 'valueTickCount', type: 'number', default: '5', desc: 'Approximate number of value-axis ticks.' },
      { name: 'margin', type: '{ top?, right?, bottom?, left? }', desc: 'Plot margins (px).' },
      { name: 'barRadius', type: 'number', default: '4', desc: 'Bar corner radius.' },
      { name: 'maxBarSize', type: 'number', desc: 'Max bar (group) thickness in px.' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Grow-in animation.' },
      { name: 'valueFormat', type: '(value: number) => string', desc: 'Format numbers.' },
      { name: 'onBarClick', type: '(info) => void', desc: 'info: { category, categoryIndex, series, value }.' },
      { name: 'ariaLabel', type: 'string', desc: 'Accessible label for the chart.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
    ],
    usage: `<BarChart
  categories={['Q1', 'Q2', 'Q3', 'Q4']}
  series={[{ name: 'Tržby', data: [120, 200, 150, 280] }]}
/>

// Stacked
<BarChart stacked categories={days} series={[
  { name: 'Web', data: [10, 20, 15] },
  { name: 'App', data: [5, 8, 12] },
]} />

// Horizontal
<BarChart orientation="horizontal" categories={cities} series={[{ name: 'Počet', data }]} />`,
  },
  {
    id: 'piechart',
    name: 'PieChart / DonutChart',
    category: 'Charts',
    description: 'Dependency-free SVG pie & donut chart. Hover highlight with slice offset, optional percentage labels, legend, donut center content, draw-in animation.',
    props: [
      { name: 'data', type: 'PieDatum[]', required: true, desc: 'Slices: { label, value, color? }. value >= 0.' },
      { name: 'size', type: 'number', default: '220', desc: 'Diameter in px.' },
      { name: 'innerRatio', type: 'number', default: '0 / 0.6', desc: 'Inner radius as fraction of outer (0 = pie; DonutChart defaults 0.6).' },
      { name: 'legend', type: "'right' | 'bottom' | 'none'", default: "'right'", desc: 'Legend position.' },
      { name: 'showLabels', type: 'boolean', default: 'false', desc: 'Percentage labels on slices.' },
      { name: 'showTooltip', type: 'boolean', default: 'true', desc: 'Hover tooltip.' },
      { name: 'padAngle', type: 'number', default: '0', desc: 'Gap between slices in degrees.' },
      { name: 'centerLabel', type: 'ReactNode', desc: 'Content in the donut center (innerRatio > 0).' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Draw-in animation.' },
      { name: 'valueFormat', type: '(value: number) => string', desc: 'Format numbers.' },
      { name: 'onSliceClick', type: '(info) => void', desc: 'info: { label, value, index, percent }.' },
      { name: 'ariaLabel', type: 'string', desc: 'Accessible label for the chart.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
    ],
    usage: `<PieChart data={[
  { label: 'Chrome', value: 64 },
  { label: 'Safari', value: 19 },
  { label: 'Firefox', value: 9 },
]} />

<DonutChart data={browsers} centerLabel={<strong>92%</strong>} />`,
    notes: ['PieChart and DonutChart share an implementation (donut = innerRatio 0.6)', 'Values < 5% skip their on-slice label', 'Percentages computed from the sum of values'],
  },
  {
    id: 'sparkline',
    name: 'Sparkline',
    category: 'Charts',
    description: 'Tiny axis-less chart for embedding in Stat cards, tables, and rows. Line, area, or bar. Scales to the data (not forced to 0).',
    props: [
      { name: 'data', type: 'number[]', required: true, desc: 'Data points.' },
      { name: 'width', type: 'number', default: '100', desc: 'Width in px.' },
      { name: 'height', type: 'number', default: '32', desc: 'Height in px.' },
      { name: 'type', type: "'line' | 'area' | 'bar'", default: "'line'", desc: 'Visual type.' },
      { name: 'color', type: 'string', default: '#FC4F00', desc: 'Line/bar/fill color.' },
      { name: 'curve', type: "'smooth' | 'linear'", default: "'smooth'", desc: 'Interpolation (line/area).' },
      { name: 'strokeWidth', type: 'number', default: '1.5', desc: 'Line thickness.' },
      { name: 'fillOpacity', type: 'number', default: '0.18', desc: 'Area fill opacity.' },
      { name: 'showLastDot', type: 'boolean', default: 'false', desc: 'Highlight the last point.' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Draw-in animation.' },
      { name: 'ariaLabel', type: 'string', desc: 'Accessible label for the chart.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
    ],
    usage: `<Sparkline data={[3, 7, 4, 9, 6, 11, 8]} />
<Sparkline type="area" color="#00A205" data={trend} showLastDot />
<Sparkline type="bar" data={[4, 8, 6, 10, 7]} />`,
  },
  // ── Navigation ────────────────────────────────────────────────────────
  {
    id: 'modal',
    name: 'Modal',
    category: 'Navigation',
    description: 'Modal dialog with overlay, focus trap, and glass effect. Part of the shared overlay stack: nested overlays render above it and Escape closes only the topmost one.',
    props: [
      { name: 'open', type: 'boolean', required: true, desc: 'Controls visibility.' },
      { name: 'onClose', type: '() => void', required: true, desc: 'Close callback.' },
      { name: 'title', type: 'string | ReactNode', desc: 'Header title.' },
      { name: 'titleSlot', type: 'ReactNode', desc: 'Alternative slot for custom header.' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Body content.' },
      { name: 'footer', type: 'ReactNode', desc: 'Footer content (buttons).' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'", default: "'md'", desc: 'Size preset. xl is large but not fullscreen (1080px / 90vh).' },
      { name: 'fullscreenBelow', type: "'sm' | 'md' | 'lg'", desc: 'Below this viewport breakpoint (640 / 768 / 1024px) the modal is fullscreen, above it a card per size.' },
      { name: 'width', type: 'number | string', desc: 'Explicit width. Overrides size.' },
      { name: 'maxHeight', type: 'number | string', desc: 'Explicit max height of the card; body scrolls beyond it. Overrides size height.' },
      { name: 'zIndex', type: 'number', desc: 'Override overlay z-index for one instance (default reads --sm-ui-z-overlay, fallback 99998, and rises above the parent overlay).' },
      { name: 'dismissable', type: 'boolean', default: 'true', desc: 'Allow closing via overlay/ESC/close button.' },
      { name: 'showHeaderDivider', type: 'boolean', default: 'true', desc: 'Show divider line under header.' },
      { name: 'closeOnOverlay', type: 'boolean', default: 'true', desc: 'Close on overlay click.' },
      { name: 'closeOnEscape', type: 'boolean', default: 'true', desc: 'Close on Escape key (only when the modal is the topmost overlay).' },
      { name: 'showClose', type: 'boolean', default: 'true', desc: 'Show close button (x).' },
      { name: 'initialFocus', type: "'container' | 'first' | RefObject", default: "'container'", desc: 'Where focus goes on open. Focus returns to the previously focused element on close.' },
      { name: 'disableBodyPadding', type: 'boolean', default: 'false', desc: 'Remove the default body padding (20px 24px) for full-bleed content.' },
      { name: 'bodyClassName', type: 'string', desc: 'Class for the scrollable body.' },
      { name: 'bodyStyle', type: 'CSSProperties', desc: 'Inline styles for the scrollable body.' },
      { name: 'className / style', type: 'string / CSSProperties', desc: 'Applied to the card element.' },
    ],
    usage: `const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
<Modal open={open} onClose={() => setOpen(false)} title="Confirm">
  <p>Are you sure?</p>
</Modal>

// Fullscreen on mobile, xl card on desktop, tabs edge-to-edge
<Modal open={open} onClose={close} size="xl" fullscreenBelow="md" disableBodyPadding>
  <Tabs ... />
</Modal>`,
    notes: ['Renders via React portal to document.body', 'Focus trap skips hidden (display: none) elements; body scroll lock', 'Select / Popover / ConfirmDialog opened inside render above the modal; clicking their portals does not close it', 'Animations respect prefers-reduced-motion', 'Glass effect with backdrop-filter: blur(32px)'],
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'Navigation',
    description: 'Side panel that slides in from left or right.',
    props: [
      { name: 'open', type: 'boolean', required: true, desc: 'Controls visibility.' },
      { name: 'onClose', type: '() => void', required: true, desc: 'Close callback.' },
      { name: 'position', type: "'left' | 'right'", default: "'right'", desc: 'Slide direction.' },
      { name: 'variant', type: "'edge' | 'floating'", default: "'edge'", desc: 'edge = attached to the viewport edge; floating = card with offset, radius and full border.' },
      { name: 'floatingOffset', type: 'number', default: '16', desc: 'Offset from the viewport edges for variant floating.' },
      { name: 'offsetTop', type: 'number', desc: 'Top offset of the floating panel in px. Overrides floatingOffset (variant floating).' },
      { name: 'offsetBottom', type: 'number', desc: 'Bottom offset of the floating panel in px, e.g. above a tab bar. Overrides floatingOffset (variant floating).' },
      { name: 'title', type: 'string', desc: 'Header title.' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Body content.' },
      { name: 'footer', type: 'ReactNode', desc: 'Footer content.' },
      { name: 'width', type: 'string | number', default: '400', desc: 'Panel width.' },
      { name: 'showClose', type: 'boolean', default: 'true', desc: 'Show close button.' },
      { name: 'closeOnOverlay', type: 'boolean', default: 'true', desc: 'Close on overlay click.' },
      { name: 'closeOnEscape', type: 'boolean', default: 'true', desc: 'Close on Escape (only when the drawer is the topmost overlay).' },
      { name: 'initialFocus', type: "'container' | 'first' | RefObject", default: "'container'", desc: 'Where focus goes on open; focus trap; focus returns on close.' },
      { name: 'disableBodyPadding', type: 'boolean', default: 'false', desc: 'Remove the default body padding (20px 24px) for custom layouts.' },
      { name: 'bodyStyle', type: 'CSSProperties', desc: 'Inline styles for the scrollable body.' },
      { name: 'bodyClassName', type: 'string', desc: 'Class for the scrollable body.' },
      { name: 'className / style', type: 'string / CSSProperties', desc: 'Applied to the drawer panel.' },
      { name: 'zIndex', type: 'number', desc: 'Override overlay z-index (default reads --sm-ui-z-overlay, fallback 99998, and rises above the parent overlay).' },
    ],
    usage: `<Drawer open={open} onClose={() => setOpen(false)} title="Details">
  <p>Drawer content</p>
</Drawer>

// Custom layout with no body padding (e.g. nav)
<Drawer open={open} onClose={close} disableBodyPadding>
  <nav>...</nav>
</Drawer>

// Floating panel
<Drawer open={open} onClose={close} variant="floating" width={360}>...</Drawer>`,
    notes: ['A ConfirmDialog or Modal opened from a Drawer renders above it without a zIndex prop'],
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Navigation',
    description: 'Breadcrumb navigation showing page hierarchy.',
    props: [
      { name: 'items', type: '{ label: string; href?: string; onClick?; icon? }[]', required: true, desc: 'Navigation items. Items without href render as a <button> (no href="#").' },
      { name: 'separator', type: 'ReactNode', default: "'/'", desc: 'Separator between items.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper element.' },
      { name: 'linkComponent', type: 'ElementType', default: "'a'", desc: 'Component used for items with href (Inertia / react-router Link). Receives href, onClick, style, children.' },
    ],
    usage: `<Breadcrumb items={[
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Current' },
]} />

// Client-side router
<Breadcrumb linkComponent={Link} items={items} />`,
  },
  {
    id: 'pagination',
    name: 'Pagination',
    category: 'Navigation',
    description: 'Page navigation with smart page reduction.',
    props: [
      { name: 'page', type: 'number', required: true, desc: 'Current page (1-indexed).' },
      { name: 'totalPages', type: 'number', required: true, desc: 'Total pages.' },
      { name: 'onChange', type: '(page: number) => void', required: true, desc: 'Page change callback.' },
      { name: 'siblings', type: 'number', default: '1', desc: 'Pages around current.' },
      { name: 'showFirst', type: 'boolean', default: 'true', desc: 'Show the first-page button.' },
      { name: 'showLast', type: 'boolean', default: 'true', desc: 'Show the last-page button.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset; button height 28 / 32 / 36 / 40px.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root <nav>.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLElement>', desc: 'aria-*, data-*, id and other attributes pass through to the root.' },
    ],
    usage: `<Pagination page={page} totalPages={20} onChange={setPage} />`,
  },
  {
    id: 'stepper',
    name: 'Stepper',
    category: 'Navigation',
    description: 'Step wizard for multi-step processes.',
    props: [
      { name: 'steps', type: '{ label: string; description?: string }[]', required: true, desc: 'Step definitions.' },
      { name: 'activeStep', type: 'number', required: true, desc: 'Active step index (0-based).' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Orientation.' },
      { name: 'clickable', type: "boolean | 'completed'", default: 'false', desc: 'Allow clicking steps.' },
      { name: 'onStepClick', type: '(index: number) => void', desc: 'Step click callback.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Stepper
  steps={[
    { label: 'Account', description: 'Create account' },
    { label: 'Profile', description: 'Fill details' },
    { label: 'Done' },
  ]}
  activeStep={1}
/>`,
  },
  {
    id: 'dropdownmenu',
    name: 'DropdownMenu',
    category: 'Navigation',
    description: 'Dropdown action menu with keyboard navigation, top/bottom positions, auto-flip and optional controlled state.',
    props: [
      { name: 'trigger', type: 'ReactNode', required: true, desc: 'Trigger element. Its own onClick (even with stopPropagation) does not block opening.' },
      { name: 'items', type: 'DropdownMenuItem[]', required: true, desc: 'Menu items: { label (string | ReactNode), icon?, suffix?, shortcut? (ReactNode), onClick?, disabled?, danger?, divider?, category?, keepOpenOnClick?, subItems?, unstyled? (renders the label without item padding and hover) }. suffix is shown also on items with subItems.' },
      { name: 'position', type: "'bottom-left' | 'bottom-right' | 'top-left' | 'top-right'", default: "'bottom-left'", desc: 'bottom-* opens below, top-* above; -left / -right = edge alignment.' },
      { name: 'align', type: "'start' | 'center' | 'end'", desc: 'Horizontal alignment of the menu to the trigger. Overrides the alignment implied by position (-left = start, -right = end).' },
      { name: 'offset', type: 'number', default: '6', desc: 'Gap between trigger and menu in px.' },
      { name: 'autoFlip', type: 'boolean', default: 'true', desc: 'Flip to the other side when there is no room.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper element.' },
      { name: 'open', type: 'boolean', desc: 'Controlled open state.' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', desc: 'Initial state for uncontrolled usage.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', desc: 'Called on open/close requests.' },
      { name: 'triggerOnRightClick', type: 'boolean', default: 'false', desc: 'Open on right-click instead of left.' },
    ],
    usage: `<DropdownMenu
  trigger={<Button variant="outline">Actions</Button>}
  items={[
    { category: 'Actions', label: '' },
    { label: 'Edit', icon: <PencilSimpleIcon size={16} />, onClick: handleEdit },
    { label: 'Copy', onClick: handleCopy },
    { category: 'Danger zone', label: '' },
    { label: 'Delete', danger: true, onClick: handleDelete },
  ]}
/>

// Badge next to a label, menu above a bottom tab bar
<DropdownMenu position="top-right" trigger={<Avatar initials="JN" />} items={[
  { label: 'Changelog', suffix: <Badge label="3" size="sm" variant="danger" />, onClick: openChangelog },
  { unstyled: true, label: <UserCard /> },
]} />`,
    notes: [
      'label accepts ReactNode; it gets the same padding as text so it stays in the vertical grid',
      'unstyled: true renders the label raw (no padding, hover or close) for fully custom rows',
      'suffix renders on the right of the label (badge dot, count); shortcut is a ReactNode too',
      'category: string renders an uppercase section header to group items',
      'Escape closes only the menu when it is the topmost overlay',
    ],
  },
  {
    id: 'link',
    name: 'Link',
    category: 'Navigation',
    description: 'Styled anchor link with icon support.',
    props: [
      { name: 'variant', type: "'default' | 'danger' | 'primary' | 'muted'", default: "'default'", desc: 'Color variant. primary = brand orange, muted = grey.' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon.' },
      { name: 'iconPosition', type: "'left' | 'right'", default: "'left'", desc: 'Icon position.' },
      { name: 'showIcon', type: 'boolean', default: 'true', desc: 'Conditionally hide the icon without removing the prop.' },
      { name: 'href', type: 'string', desc: 'URL.' },
      { name: '...rest', type: 'AnchorHTMLAttributes', desc: 'target, rel, onClick, aria-*, data-* pass through to the <a>.' },
    ],
    usage: `<Link href="/about">About us</Link>
<Link href="/delete" variant="danger">Delete account</Link>`,
  },
  {
    id: 'spotlight',
    name: 'Spotlight',
    category: 'Navigation',
    description: 'Command palette / search overlay. Controlled component — filtering is done by the consumer.',
    props: [
      { name: 'open', type: 'boolean', required: true, desc: 'Controls visibility.' },
      { name: 'onClose', type: '() => void', required: true, desc: 'Close callback.' },
      { name: 'value', type: 'string', required: true, desc: 'Search input value (controlled).' },
      { name: 'onChange', type: '(value: string) => void', required: true, desc: 'Input change callback.' },
      { name: 'results', type: 'SpotlightItem[]', required: true, desc: 'Pre-filtered results: { id, label, description?, category, icon?, onSelect }.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton loading state instead of results.' },
      { name: 'placeholder', type: 'string', default: "'Hledat...'", desc: 'Input placeholder.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the spotlight card.' },
    ],
    usage: `const [open, setOpen] = useState(false);
const [query, setQuery] = useState('');
const filtered = items.filter(i => i.label.toLowerCase().includes(query.toLowerCase()));

<Spotlight
  open={open}
  onClose={() => { setOpen(false); setQuery(''); }}
  value={query}
  onChange={setQuery}
  results={filtered}
  loading={isSearching}
/>`,
    notes: ['Consumer handles all filtering logic', 'Results grouped by category automatically', 'First result is highlighted on open and whenever results change, so Enter selects it without pressing ArrowDown', 'Root has role="dialog" + aria-modal, the input role="combobox", the list role="listbox"', 'Keyboard: arrows navigate, enter selects, escape closes (only the Spotlight, not an overlay below it)', 'loading=true shows skeleton rows while fetching results'],
  },
  // ── Feedback ──────────────────────────────────────────────────────────
  {
    id: 'toast',
    name: 'Toast (useToast)',
    category: 'Feedback',
    description: 'Toast notifications with auto-dismiss and stack animation. Requires ToasterProvider.',
    props: [
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", desc: 'Notification type. warning = between success and error (saved but not deployed).' },
      { name: 'title', type: 'string', required: true, desc: 'Notification title.' },
      { name: 'content', type: 'ReactNode', desc: 'Optional description below the title (text or node).' },
      { name: 'icon', type: 'ReactNode', desc: 'Custom icon (16px, rendered in the tinted icon box).' },
      { name: 'duration', type: 'number', default: '4000', desc: 'Auto-dismiss in ms (0 = permanent).' },
      { name: 'position (ToasterProvider)', type: "'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'", default: "'bottom-right'", desc: 'Screen position of the stack.' },
      { name: 'duration (ToasterProvider)', type: 'number', default: '4000', desc: 'Global default auto-dismiss in ms.' },
      { name: 'gap (ToasterProvider)', type: 'number', default: '8', desc: 'Vertical gap between toasts in the expanded (hovered) stack, px.' },
      { name: 'offset (ToasterProvider)', type: 'number', default: '16', desc: 'Distance from the screen edge in px.' },
      { name: 'maxToasts (ToasterProvider)', type: 'number', default: '5', desc: 'Maximum number of toasts in the DOM; the oldest are removed first.' },
      { name: 'toastWidth (ToasterProvider)', type: 'number', default: '340', desc: 'Width of one toast in px.' },
    ],
    usage: `// 1. Wrap app in ToasterProvider
<ToasterProvider position="bottom-right" duration={4000}>
  <App />
</ToasterProvider>

// 2. Use the hook
const { toast, dismiss } = useToast();
toast({ variant: 'success', title: 'Saved!', content: 'Changes saved.' });

// Manual dismiss
const id = toast({ title: 'Loading...', duration: 0 });
dismiss(id);`,
    notes: ['ToasterProvider must wrap the app', 'toast() returns an ID for manual dismiss', 'The Toast card itself (rendered by the provider) also accepts onClose, role (default "alert"), style and className', 'duration prop on ToasterProvider sets global default', 'Compact glass card (same surface as dropdowns) with a border and tinted icon box in the variant color', 'Toasts sit in their own layer (--sm-ui-z-toast, default 100050) above all kit overlays'],
  },
  {
    id: 'alert',
    name: 'Alert',
    category: 'Feedback',
    description: 'Informational banner with variant colors and optional close button.',
    props: [
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", desc: 'Visual variant.' },
      { name: 'title', type: 'string', required: true, desc: 'Alert heading.' },
      { name: 'children', type: 'ReactNode', desc: 'Description below title.' },
      { name: 'icon', type: 'ReactNode', desc: 'Custom icon (replaces default).' },
      { name: 'closable', type: 'boolean', default: 'false', desc: 'Show close button.' },
      { name: 'onClose', type: '() => void', desc: 'Close callback.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'role, aria-*, data-*, id and other div attributes pass through to the root.' },
    ],
    usage: `<Alert variant="success" title="Saved">Changes were saved successfully.</Alert>
<Alert variant="error" title="Error" closable onClose={handleClose}>Something went wrong.</Alert>`,
  },
  {
    id: 'banner',
    name: 'Banner',
    category: 'Feedback',
    description: 'Full-width announcement banner with variants. Supports sticky positioning and glass effect.',
    props: [
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", desc: 'Visual variant.' },
      { name: 'title', type: 'string', desc: 'Bold heading.' },
      { name: 'children', type: 'ReactNode', desc: 'Banner content.' },
      { name: 'closable', type: 'boolean', default: 'false', desc: 'Show close button.' },
      { name: 'onClose', type: '() => void', desc: 'Close callback.' },
      { name: 'icon', type: 'ReactNode', desc: 'Custom icon.' },
      { name: 'position', type: "'top' | 'bottom'", default: "'top'", desc: 'Accent bar position.' },
      { name: 'sticky', type: 'boolean', default: 'false', desc: 'Stick to top/bottom edge.' },
      { name: 'actions', type: 'ReactNode', desc: 'Action buttons on the right side.' },
      { name: 'dismissKey', type: 'string', desc: 'localStorage key for persistent dismiss.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Banner variant="warning" title="Maintenance" sticky>System will be unavailable tonight.</Banner>`,
  },
  {
    id: 'phoneinput',
    name: 'PhoneInput',
    category: 'Forms',
    description: 'Phone number input with country code selector, flag emojis, and search.',
    props: [
      { name: 'value', type: 'string', desc: 'Full international number e.g. "+420123456789".' },
      { name: 'onChange', type: '(value: string) => void', desc: 'Change callback with full number.' },
      { name: 'defaultCountry', type: 'string', default: "'CZ'", desc: 'Default country ISO code.' },
      { name: 'countries', type: 'Country[]', desc: 'Custom country list ({ code, name, dialCode, flag }).' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (height 28 / 32 / 36 / 40px).' },
      { name: 'helperText', type: 'string', desc: 'Helper text below the field (hidden while an error message is shown).' },
      { name: 'placeholder', type: 'string', desc: 'Placeholder of the number field.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable input.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
      { name: '...rest', type: 'InputHTMLAttributes', desc: 'Other native input attributes (id, name, aria-*, data-*, ...) pass through to the number <input>.' },
    ],
    usage: `<PhoneInput value={phone} onChange={setPhone} defaultCountry="CZ" label="Phone" />`,
  },
  {
    id: 'formwizard',
    name: 'FormWizard',
    category: 'Navigation',
    description: 'Multi-step form wizard wrapping Stepper with content areas and navigation buttons. Supports sync/async validation.',
    props: [
      { name: 'steps', type: 'FormWizardStep[]', required: true, desc: 'Steps: { label, description?, content, validate? }.' },
      { name: 'activeStep', type: 'number', required: true, desc: 'Current step index (0-based).' },
      { name: 'onStepChange', type: '(step: number) => void', required: true, desc: 'Step change callback.' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Stepper orientation.' },
      { name: 'showNavigation', type: 'boolean', default: 'true', desc: 'Show prev/next buttons.' },
      { name: 'finishLabel', type: 'string', default: "'Dokončit'", desc: 'Last step button text.' },
      { name: 'nextLabel', type: 'string', default: "'Další'", desc: 'Next button text.' },
      { name: 'prevLabel', type: 'string', default: "'Předchozí'", desc: 'Previous button text.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<FormWizard
  steps={[
    { label: 'Contact', content: <ContactForm />, validate: () => isValid },
    { label: 'Address', content: <AddressForm /> },
    { label: 'Summary', content: <Summary /> },
  ]}
  activeStep={step}
  onStepChange={setStep}
/>`,
    notes: ['validate() supports async (Promise<boolean>)', 'Backward navigation skips validation', 'On last step, onStepChange called with steps.length'],
  },
  {
    id: 'imagecropper',
    name: 'ImageCropper',
    category: 'Forms',
    description: 'Canvas-based image crop tool with drag, resize, aspect ratio lock, and circle mode.',
    props: [
      { name: 'src', type: 'string | File', required: true, desc: 'Image source URL or File object.' },
      { name: 'onCrop', type: '(result: Blob) => void', required: true, desc: 'Callback with cropped Blob.' },
      { name: 'onCancel', type: '() => void', desc: 'Cancel callback.' },
      { name: 'aspectRatio', type: 'number', desc: 'Width/height ratio. Undefined = freeform.' },
      { name: 'minWidth', type: 'number', default: '50', desc: 'Minimum crop width px.' },
      { name: 'minHeight', type: 'number', default: '50', desc: 'Minimum crop height px.' },
      { name: 'shape', type: "'rect' | 'circle'", default: "'rect'", desc: 'Crop shape. Circle forces 1:1.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<ImageCropper
  src={file}
  aspectRatio={1}
  shape="circle"
  onCrop={(blob) => uploadAvatar(blob)}
  onCancel={() => setShowCropper(false)}
/>`,
    notes: ['File src auto-creates/revokes object URL', 'Circle shape forces aspectRatio=1', 'Supports touch drag on mobile'],
  },
  {
    id: 'progress',
    name: 'ProgressBar / ProgressCircle',
    category: 'Feedback',
    description: 'Progress indicator as bar (ProgressBar) or circle (ProgressCircle). Supports variants, thresholds that switch the variant by value, and an indeterminate bar.',
    props: [
      { name: 'value', type: 'number', required: true, desc: 'Current value, 0 to max.' },
      { name: 'max', type: 'number', default: '100', desc: 'Maximum value.' },
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'danger'", default: "'default'", desc: 'Color variant.' },
      { name: 'thresholds', type: 'Array<{ value: number; variant: ProgressVariant }>', desc: 'Auto-switch variant based on value thresholds.' },
      { name: 'className / style', type: 'string / CSSProperties', desc: 'Applied to the root element.' },
      { name: 'size (ProgressBar)', type: "'xs' | 'sm' | 'md'", default: "'sm'", desc: 'Bar height.' },
      { name: 'label (ProgressBar)', type: 'string | boolean', default: 'false', desc: 'true = "X%", string = custom label.' },
      { name: 'striped (ProgressBar)', type: 'boolean', default: 'false', desc: 'Striped pattern.' },
      { name: 'animated (ProgressBar)', type: 'boolean', default: 'false', desc: 'Animate the stripes.' },
      { name: 'indeterminate (ProgressBar)', type: 'boolean', default: 'false', desc: 'Unknown progress: animated shimmer.' },
      { name: 'size (ProgressCircle)', type: 'number', default: '48', desc: 'Diameter in px.' },
      { name: 'thickness (ProgressCircle)', type: 'number', default: '4', desc: 'Stroke thickness in px.' },
      { name: 'showValue (ProgressCircle)', type: 'boolean', default: 'false', desc: 'Show "X%" in the center.' },
      { name: 'valueLabel (ProgressCircle)', type: '(value: number, max: number) => ReactNode', desc: 'Custom center content (overrides showValue).' },
      { name: 'label (ProgressCircle)', type: 'string', desc: 'Caption below the circle.' },
    ],
    usage: `<ProgressBar value={65} label />
<ProgressBar indeterminate />
<ProgressBar value={80} thresholds={[{value:30,variant:'danger'},{value:60,variant:'warning'},{value:100,variant:'success'}]} />
<ProgressCircle value={75} showValue />`,
    notes: ['ProgressBar and ProgressCircle are separate exports; the prop types differ (size, label)'],
  },
  {
    id: 'spinner',
    name: 'Spinner',
    category: 'Feedback',
    description: 'Rotating loading indicator.',
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg' | number", default: "'md'", desc: 'Size (sm: 16px, md: 24px, lg: 40px).' },
      { name: 'color', type: 'string', desc: 'Color (default: currentColor).' },
      { name: 'label', type: 'string', default: "'Načítání'", desc: 'ARIA label.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Spinner size="md" />
<Spinner size={32} color="#FC4F00" />`,
  },
  // ── Utility ───────────────────────────────────────────────────────────
  {
    id: 'divider',
    name: 'Divider',
    category: 'Utility',
    description: 'Separator line with optional text.',
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Orientation.' },
      { name: 'label', type: 'string', desc: 'Optional text (horizontal only).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Divider />
<Divider label="or" />`,
  },
  {
    id: 'stack',
    name: 'Stack',
    category: 'Utility',
    description: 'Flex layout container for easy element alignment.',
    props: [
      { name: 'direction', type: "'row' | 'column'", default: "'column'", desc: 'Layout direction.' },
      { name: 'gap', type: 'number | string', default: '8', desc: 'Gap between items.' },
      { name: 'align', type: "'start' | 'center' | 'end' | 'stretch'", default: "'stretch'", desc: 'Align items.' },
      { name: 'justify', type: "'start' | 'center' | 'end' | 'between' | 'around'", default: "'start'", desc: 'Justify content.' },
      { name: 'wrap', type: 'boolean', default: 'false', desc: 'Flex wrap.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Full width.' },
      { name: 'children', type: 'ReactNode', desc: 'Items to lay out.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Stack direction="row" gap={16} align="center">
  <Button>Cancel</Button>
  <Button variant="primary">Save</Button>
</Stack>`,
  },
  {
    id: 'container',
    name: 'Container',
    category: 'Utility',
    description: 'Wrapper container with max-width and centering.',
    props: [
      { name: 'maxWidth', type: "'sm' | 'md' | 'lg' | 'xl' | number", default: "'lg'", desc: 'Max width.' },
      { name: 'padding', type: 'number | string', default: '16', desc: 'Padding.' },
      { name: 'centered', type: 'boolean', default: 'true', desc: 'Center on page.' },
      { name: 'children', type: 'ReactNode', desc: 'Content.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Container maxWidth="lg">
  <h1>Page content</h1>
</Container>`,
  },
  {
    id: 'draglist',
    name: 'DragList',
    category: 'Utility',
    description: 'Drag & drop sortable list. Supports flat and tree mode with custom rendering.',
    props: [
      { name: 'items', type: 'DragListItem[]', required: true, desc: 'Items: { id, label, icon?, children?, expanded?, data? }.' },
      { name: 'onReorder', type: '(items) => void', required: true, desc: 'Reorder callback.' },
      { name: 'onExpandedChange', type: '(id: string, expanded: boolean, items: DragListItem[]) => void', desc: 'Called when a node is expanded / collapsed (chevron or auto-expand while dragging) with the whole tree carrying the toggled expanded flag. When provided, onReorder is not called for expand / collapse, so data changes can be told apart from view changes.' },
      { name: 'renderItem', type: '(item, dragProps) => ReactNode', desc: 'Custom render with drag handle props.' },
      { name: 'allowNesting', type: 'boolean', default: 'false', desc: 'Enable tree mode.' },
      { name: 'maxDepth', type: 'number', default: '3', desc: 'Max nesting depth.' },
      { name: 'dragMode', type: "'full' | 'handle'", default: "'full'", desc: 'Full card or handle-only drag.' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", desc: 'Row density. sm = compact 36px rows, 4px gaps, 22px indent per level, 13px text (long outlines: menu editors, process steps). Drag behavior is identical.' },
      { name: 'className', type: 'string', desc: 'CSS class of the outer container.' },
      { name: 'style', type: 'CSSProperties', desc: 'Inline styles of the outer container.' },
    ],
    usage: `<DragList
  items={items}
  onReorder={setItems}
  allowNesting
  dragMode="handle"
  renderItem={(item, { handleProps }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span {...handleProps}><DotsSixVerticalIcon size={16} /></span>
      <span>{item.label}</span>
    </div>
  )}
/>`,
    notes: ['renderItem receives handleProps for custom drag handle placement', 'allowNesting enables tree mode — drag to center of card to nest', 'Collapsed nodes auto-expand on hover during drag', 'Use size="sm" for outlines with dozens of rows; md is the default look', 'Without onExpandedChange, expand / collapse arrives through onReorder with the expanded flag toggled'],
  },
  {
    id: 'sortablelist',
    name: 'SortableList',
    category: 'Utility',
    description: 'Generic sortable list with drag & drop. Supports vertical/horizontal direction and explicit drag handle.',
    props: [
      { name: 'items', type: 'T[]', required: true, desc: 'Array of items to sort.' },
      { name: 'keyExtractor', type: '(item: T) => string | number', required: true, desc: 'Function to extract unique key from item.' },
      { name: 'renderItem', type: '(item: T, dragHandle: ReactNode) => ReactNode', required: true, desc: 'Render function for each item. dragHandle is the drag element.' },
      { name: 'onReorder', type: '(newOrder: T[]) => void', required: true, desc: 'Callback when order changes.' },
      { name: 'direction', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Sort direction.' },
      { name: 'handle', type: "'whole' | 'explicit'", default: "'whole'", desc: 'Whole item draggable or handle-only.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable drag.' },
      { name: 'gap', type: 'number | string', desc: 'Gap between items.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<SortableList
  items={priorities}
  keyExtractor={(item) => item.id}
  handle="explicit"
  onReorder={setPriorities}
  renderItem={(item, dragHandle) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {dragHandle}
      <span>{item.label}</span>
    </div>
  )}
/>`,
  },
  {
    id: 'splitter',
    name: 'Splitter',
    category: 'Utility',
    description: 'Resizable panel splitter with draggable divider. Supports horizontal/vertical orientation and size persistence.',
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Split direction.' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Two or more panels to split.' },
      { name: 'defaultSizes', type: 'number[]', desc: 'Default panel sizes in percent (e.g. [30, 70]).' },
      { name: 'minSizes', type: 'number[]', desc: 'Minimum panel sizes in px (per panel).' },
      { name: 'maxSizes', type: 'number[]', desc: 'Maximum panel sizes in px (per panel).' },
      { name: 'onResize', type: '(sizes: number[]) => void', desc: 'Callback with the current panel sizes in px while dragging.' },
      { name: 'persistKey', type: 'string', desc: 'localStorage key for size persistence.' },
      { name: 'dividerSize', type: 'number', default: '4', desc: 'Divider width in px.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable resizing.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Splitter orientation="horizontal">
  <div>Sidebar</div>
  <div>Content</div>
</Splitter>`,
  },
  // ── New components ────────────────────────────────────────────────────
  {
    id: 'numberinput',
    name: 'NumberInput',
    category: 'Forms',
    description: 'Numeric input with +/- buttons, min/max clamping on blur, step, prefix/suffix, helper text and an optional empty (null) state. Compact variant with stacked chevrons, inline variant for cell editing.',
    props: [
      { name: 'value', type: 'number (number | null with allowEmpty)', required: true, desc: 'Current value. The props are a discriminated union on allowEmpty.' },
      { name: 'onChange', type: '(value: number) => void', required: true, desc: 'Change callback. With allowEmpty the type is (value: number | null) => void.' },
      { name: 'allowEmpty', type: 'boolean', default: 'false', desc: 'Allow an empty field: clearing calls onChange(null) and blur does not replace an empty field with min.' },
      { name: 'variant', type: "'default' | 'compact' | 'inline'", default: "'default'", desc: 'default: side buttons. compact: stacked chevrons. inline: no buttons, no border at rest (cell editing), arrow keys still step.' },
      { name: 'min', type: 'number', desc: 'Minimum value. Out-of-range input is clamped on blur, not while typing.' },
      { name: 'max', type: 'number', desc: 'Maximum value.' },
      { name: 'step', type: 'number', default: '1', desc: 'Increment/decrement step (buttons and ArrowUp/ArrowDown).' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'required', type: 'boolean', desc: 'Required asterisk on the label.' },
      { name: 'placeholder', type: 'string', desc: 'Placeholder of the empty field.' },
      { name: 'helperText', type: 'string', desc: 'Helper text below the field (parity with Input).' },
      { name: 'prefix', type: 'string', desc: 'Text before value (e.g. "$").' },
      { name: 'suffix', type: 'string', desc: 'Text after value (e.g. "kg").' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable input.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (height 28 / 32 / 36 / 40px; inline variant is compact).' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretch to full container width (parity with Input/Button).' },
      { name: 'onCommit', type: '(value: number | null) => void', desc: 'Called on blur and Enter only when the value changed since focus.' },
      { name: 'id / name', type: 'string', desc: 'Native input attributes.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper <div>.' },
      { name: '...rest', type: 'InputHTMLAttributes', desc: 'Other native input attributes (aria-*, data-*, onFocus, onBlur, ...) pass through to the <input>.' },
    ],
    usage: `<NumberInput value={qty} onChange={setQty} min={0} max={100} label="Množství" />
<NumberInput variant="compact" value={count} onChange={setCount} suffix="ks" />
<NumberInput value={qty} onChange={setQty} fullWidth />
<NumberInput value={port} onChange={setPort} allowEmpty min={1} max={65535} helperText="Container port" />`,
    notes: ['Hold +/- button for continuous increment', 'While typing only in-range values propagate; the value is clamped when the field loses focus', 'Without allowEmpty an empty field falls back to the last valid value on blur'],
  },
  {
    id: 'combobox',
    name: 'Combobox',
    category: 'Forms',
    description: 'Input with autocomplete dropdown. Type to filter, select from options or enter custom values. Client-side filter can be disabled for server-side search.',
    props: [
      { name: 'options', type: 'ComboboxOption<V>[]', required: true, desc: '{ value: V; label?: string; ...any extra fields } for renderOption / filterOption. V = string | number, inferred from options.' },
      { name: 'value', type: 'V | null (multiple: V[])', required: true, desc: 'Current value. V (string | number) is inferred from options; props are a union on multiple / clearable.' },
      { name: 'onChange', type: '(value: V) => void', required: true, desc: 'Change callback. With clearable: (value: V | null); with multiple: (value: V[]).' },
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Allow selecting multiple options (renders tags).' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: 'Show clear button to reset selection (onChange receives null / []).' },
      { name: 'onInputChange', type: "(input: string, reason: 'input' | 'select' | 'reset' | 'clear') => void", desc: 'Called on every input text change. reason: input = the user typed, select = an option was chosen (single mode), reset = the kit reset the text (blur, outside click, external value change), clear = the clear button. Use for server-side search: filter only on reason === "input".' },
      { name: 'filterOption', type: 'boolean | (input, option) => boolean', default: 'true', desc: 'Client-side filter. false = none (server-side search shows exactly the given options); function = custom. Applied only after the user typed since opening; the pre-filled label of the selected option is not a filter.' },
      { name: 'onCreate', type: '(value: string) => void', desc: 'Called when Enter pressed with custom value (allowCustom only).' },
      { name: 'renderOption', type: '(option, highlighted) => ReactNode', desc: 'Custom option rendering.' },
      { name: 'notFoundContent', type: 'ReactNode | ((close: () => void) => ReactNode)', default: "'Žádné výsledky'", desc: 'Custom "no results" content. A function receives close() to dismiss the dropdown.' },
      { name: 'footer', type: 'ReactNode | ((close) => ReactNode)', desc: 'Content below options. Function receives close() to dismiss dropdown.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', desc: 'Called when dropdown opens/closes.' },
      { name: 'onSelect', type: '(value, option) => void', desc: 'Called when an option is selected.' },
      { name: 'onDeselect', type: '(value, option) => void', desc: 'Called when an option is deselected (multiple).' },
      { name: 'onClear', type: '() => void', desc: 'Called when selection is cleared.' },
      { name: 'onFocus', type: '(event) => void', desc: 'Called on focus.' },
      { name: 'onBlur', type: '(event) => void', desc: 'Called on blur.' },
      { name: 'allowCustom', type: 'boolean', default: 'false', desc: 'Allow typing arbitrary values.' },
      { name: 'placeholder', type: 'string', default: "'Hledat…'", desc: 'Placeholder text.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'helperText', type: 'string', desc: 'Helper text below the field (like Input). Hidden while an error message is shown.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable input.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show loading spinner instead of the search icon. The input stays editable (use disabled to lock it).' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (height 28 / 32 / 36 / 40px).' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretch to the full width of the parent (root display: flex; width: 100%), same as Input. The dropdown matches the field width.' },
      { name: 'id', type: 'string', desc: 'id of the native input. Auto-generated.' },
      { name: 'style', type: 'CSSProperties', desc: 'Inline styles of the root wrapper.' },
      { name: 'className', type: 'string', desc: 'CSS class of the root wrapper.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'data-*, aria-* and other div attributes pass through to the root wrapper; aria-label (when there is no label) is applied to the native input.' },
    ],
    usage: `<Combobox
  options={countries}
  value={country}
  onChange={setCountry}
  allowCustom
  onCreate={(val) => addCountry(val)}
  placeholder="Vyberte zemi..."
/>

// Multi-select
<Combobox
  multiple
  options={countries}
  value={selectedCountries}
  onChange={setSelectedCountries}
  placeholder="Vyberte země..."
/>

// Server-side search: no client filter, results may match fields other than label
<Combobox
  options={results}           // { value, label, name, client } - extra fields allowed
  value={op}
  onChange={setOp}
  onInputChange={searchOnServer}
  filterOption={false}
  loading={loading}
  renderOption={(o) => <>{o.value} - {o.name}</>}
/>`,
    notes: ['Opening the dropdown shows all options even when a value is pre-selected (filter resets on open)', 'Escape closes only the dropdown when it is inside a Modal / Popover'],
  },
  {
    id: 'colorpicker',
    name: 'ColorPicker',
    category: 'Forms',
    description: 'Color picker with swatch, hex input, and preset color palette.',
    props: [
      { name: 'value', type: 'string', required: true, desc: 'Current hex color.' },
      { name: 'onChange', type: '(color: string) => void', required: true, desc: 'Change callback.' },
      { name: 'presets', type: 'string[]', desc: 'Preset color palette (a default palette is used when omitted).' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable picker.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset; the hex input uses the control height scale (28 / 32 / 36 / 40px).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper <div>.' },
      { name: '...rest', type: 'InputHTMLAttributes', desc: 'Other native input attributes (id, name, aria-*, data-*, ...) pass through to the hex <input>.' },
    ],
    usage: `<ColorPicker value={color} onChange={setColor} label="Brand color" />`,
  },
  {
    id: 'rating',
    name: 'Rating',
    category: 'Forms',
    description: 'Star rating input with hover preview.',
    props: [
      { name: 'value', type: 'number', required: true, desc: 'Current rating.' },
      { name: 'onChange', type: '(value: number) => void', desc: 'Change callback. Without it the component is read-only.' },
      { name: 'max', type: 'number', default: '5', desc: 'Maximum stars.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: 'Display only, no interaction.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper <div>.' },
    ],
    usage: `<Rating value={rating} onChange={setRating} max={5} />
<Rating value={4.5} readOnly />`,
  },
  {
    id: 'otpinput',
    name: 'OTPInput',
    category: 'Forms',
    description: 'One-time password input with individual digit boxes. Supports paste, auto-advance, and separators.',
    props: [
      { name: 'length', type: 'number', default: '6', desc: 'Number of digit boxes.' },
      { name: 'value', type: 'string', required: true, desc: 'Current OTP string.' },
      { name: 'onChange', type: '(value: string) => void', required: true, desc: 'Change callback.' },
      { name: 'separatorAfter', type: 'number', desc: 'Insert separator after every N digits.' },
      { name: 'separator', type: 'ReactNode', default: "'-'", desc: 'Separator content.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable input.' },
      { name: 'autoFocus', type: 'boolean', default: 'false', desc: 'Auto-focus first box.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the wrapper <div>.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'aria-*, data-*, id and other div attributes pass through to the root.' },
    ],
    usage: `<OTPInput value={otp} onChange={setOtp} length={6} separatorAfter={3} />`,
    notes: ['Auto-advances to next box on input', 'Backspace moves to previous box', 'Paste fills all boxes'],
  },
  {
    id: 'calendar',
    name: 'Calendar',
    category: 'Data Display',
    description: 'Calendar with compact (date-picker with event dots) and full-size (month grid with spanning event bars) modes.',
    props: [
      { name: 'value', type: 'Date | null', desc: 'Selected date.' },
      { name: 'onChange', type: '(date: Date) => void', desc: 'Date select callback.' },
      { name: 'view', type: "'month' | 'week'", default: "'month'", desc: 'Calendar view (compact mode only).' },
      { name: 'fullSize', type: 'boolean', default: 'false', desc: 'Full-size mode with event bars instead of dots.' },
      { name: 'events', type: 'CalendarEvent[]', desc: 'Events: { id?, date, endDate?, title, color? (default #FC4F00), textColor? (default #ffffff), emoji?, tooltip?: ReactNode }.' },
      { name: 'onEventClick', type: '(event: CalendarEvent) => void', desc: 'Event click callback (fullSize).' },
      { name: 'firstDay', type: '0 | 1', default: '1', desc: 'First day of week (0=Sun, 1=Mon).' },
      { name: 'locale', type: "'cs' | 'en'", default: "'cs'", desc: 'Language for labels.' },
      { name: 'maxEventsPerDay', type: 'number', default: '3', desc: 'Max visible events per cell (fullSize).' },
      { name: 'showHeader', type: 'boolean', default: 'true', desc: 'Show the navigation header (month + arrows).' },
      { name: 'onNavigate', type: '(date: Date) => void', desc: 'Called when the displayed month / week changes; receives the first day of the displayed period.' },
      { name: 'initialDate', type: 'Date', default: 'new Date()', desc: 'Initial navigation date (uncontrolled).' },
      { name: 'minDate', type: 'Date', desc: 'Minimum selectable date.' },
      { name: 'maxDate', type: 'Date', desc: 'Maximum selectable date.' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", desc: 'Compact calendar size: sm = 28px cells (popovers, narrow columns), md = 36px.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `// Compact
<Calendar value={date} onChange={setDate} events={events} />
<Calendar size="sm" value={date} onChange={setDate} />

// Full-size with event bars
<Calendar fullSize events={events} onEventClick={(ev) => console.log(ev)} />`,
    notes: [
      'fullSize shows colored bars that span multiple days via endDate',
      'Compact mode shows event dots (original behavior)',
      'Multi-day events span across columns in full-size mode',
      'Events beyond maxEventsPerDay show "+N" indicator',
    ],
  },
  {
    id: 'timeline',
    name: 'Timeline',
    category: 'Data Display',
    description: 'Vertical or horizontal timeline with dots/icons and connecting line. Items accept ReactNode titles, a meta slot, custom content and section headings.',
    props: [
      { name: 'items', type: 'TimelineItem[]', required: true, desc: 'Items: { title: ReactNode, description?: ReactNode, date?, icon?, color? (default #FC4F00), meta?, content?, variant?: "dot" | "section" (default "dot"; section = group heading without a dot) }. date is a string; meta and content apply to the vertical orientation.' },
      { name: 'dotVariant', type: "'filled' | 'tinted' | 'outline'", default: "'tinted'", desc: 'Style of the dots (items without icon): filled = solid color, tinted = border plus soft tinted fill, outline = border only.' },
      { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Timeline orientation.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Timeline items={[
  { title: 'Created', date: '10:00', description: 'Order placed.' },
  { title: 'Shipped', date: '14:30', color: '#00A205' },
  { title: 'Delivered', date: '18:45' },
]} />

// Process with sections, badges and content
<Timeline items={[
  { variant: 'section', title: 'Phase 1', meta: <Badge label="3 steps" size="sm" variant="neutral" /> },
  { title: <>Analysis <Badge label="Always" size="sm" variant="success" /></>, content: <Button size="sm">Open</Button> },
]} />`,
    notes: ['meta renders right of the title, content below the description (vertical orientation)', 'variant section = group heading without a dot'],
  },
  {
    id: 'datalist',
    name: 'DataList',
    category: 'Data Display',
    description: 'Key-value pair list for detail views. Supports multi-column grid and striped rows.',
    props: [
      { name: 'items', type: '{ label: string; value: ReactNode }[]', required: true, desc: 'Key-value pairs.' },
      { name: 'columns', type: 'number', default: '1', desc: 'Number of columns.' },
      { name: 'striped', type: 'boolean', default: 'false', desc: 'Striped row backgrounds.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<DataList items={[
  { label: 'Name', value: 'John Doe' },
  { label: 'Email', value: 'john@example.com' },
  { label: 'Role', value: <Badge label="Admin" /> },
]} columns={2} />`,
  },
  {
    id: 'tree',
    name: 'Tree',
    category: 'Data Display',
    description: 'Tree view with expand/collapse, selection, and custom icons.',
    props: [
      { name: 'data', type: 'TreeNode[]', required: true, desc: 'Tree data: { id, label, icon?, children? }.' },
      { name: 'onSelect', type: '(node: TreeNode) => void', desc: 'Node select callback.' },
      { name: 'selectedId', type: 'string', desc: 'Currently selected node ID.' },
      { name: 'defaultExpanded', type: 'string[]', desc: 'Initially expanded node IDs.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Tree
  data={[
    { id: 'src', label: 'src', children: [
      { id: 'index', label: 'index.ts' },
    ]},
  ]}
  selectedId={selected}
  onSelect={(node) => setSelected(node.id)}
  defaultExpanded={['src']}
/>`,
  },
  {
    id: 'datagrid',
    name: 'DataGrid',
    category: 'Data Display',
    description: 'Advanced table with row selection, sticky header, and custom cell rendering.',
    props: [
      { name: 'columns', type: 'DataGridColumn<T>[]', required: true, desc: 'Column defs: { key, header, width?, minWidth?, align? ("left" | "center" | "right"), sortable?, editable? (placeholder, not implemented), render?: (value, row: T, index) => ReactNode }.' },
      { name: 'data', type: 'T[]', required: true, desc: 'Row data. DataGrid is generic in the row type T.' },
      { name: 'selectable', type: 'boolean', default: 'false', desc: 'Show row checkboxes.' },
      { name: 'onSelectionChange', type: '(ids: string[]) => void', desc: 'Selection change callback.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton rows.' },
      { name: 'stickyHeader', type: 'boolean', default: 'false', desc: 'Sticky table header.' },
      { name: 'rowKey', type: 'string', default: "'id'", desc: 'Key for row identification.' },
      { name: 'onRowClick', type: '(row: T) => void', desc: 'Row click callback.' },
      { name: 'onSort', type: "(key: string, direction: 'asc' | 'desc') => void", desc: 'Called when a sortable column header is clicked (toggles asc / desc). Sorting itself is done by the consumer.' },
      { name: 'sortKey', type: 'string', desc: 'Currently sorted column key (visual indicator and aria-sort).' },
      { name: 'sortDirection', type: "'asc' | 'desc'", desc: 'Current sort direction (visual indicator and aria-sort).' },
      { name: 'emptyText', type: 'string', default: "'Žádná data'", desc: 'Text shown when there is no data.' },
      { name: 'bordered', type: 'boolean', default: 'true', desc: 'Border, radius and background. false = flush grid for use inside Card.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'aria-*, data-*, id and other div attributes pass through to the root.' },
    ],
    usage: `<DataGrid
  columns={[
    { key: 'name', header: 'Name', sortable: true },
    { key: 'status', header: 'Status', align: 'center' },
  ]}
  data={users}
  selectable
  stickyHeader
/>`,
  },
  {
    id: 'mobiledatacard',
    name: 'MobileDataCard',
    category: 'Data Display',
    description: 'Mobile-friendly card-based data display. Each row becomes a card with label:value pairs. Combines Table sorting and DataGrid selection.',
    props: [
      { name: 'columns', type: 'MobileDataCardColumn<T>[]', required: true, desc: 'Column defs: { key, header, render?, hidden?, primary?, sortable? }.' },
      { name: 'data', type: 'T[]', required: true, desc: 'Row data. MobileDataCard is generic in the row type T.' },
      { name: 'primaryKey', type: 'string', desc: 'Key for card title. Alternative to primary on column.' },
      { name: 'rowKey', type: 'string', default: "'id'", desc: 'Row identifier key.' },
      { name: 'selectable', type: 'boolean', default: 'false', desc: 'Enable card checkboxes.' },
      { name: 'selectedIds', type: 'string[]', desc: 'Controlled selected IDs.' },
      { name: 'onSelectionChange', type: '(ids: string[]) => void', desc: 'Selection change callback.' },
      { name: 'onCardClick', type: '(row: T) => void', desc: 'Card click callback.' },
      { name: 'onSort', type: '(key, dir) => void', desc: 'Sort callback.' },
      { name: 'sortKey', type: 'string', desc: 'Active sort column.' },
      { name: 'sortDirection', type: "'asc' | 'desc'", desc: 'Sort direction.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton cards.' },
      { name: 'cardActions', type: '(row, index) => ReactNode', desc: 'Render action buttons in card footer.' },
      { name: 'skeletonCount', type: 'number', default: '3', desc: 'Number of skeleton cards while loading.' },
      { name: 'emptyContent', type: 'ReactNode', desc: 'Custom empty state content (replaces emptyText).' },
      { name: 'emptyText', type: 'string', default: "'Žádná data'", desc: 'Empty state text.' },
      { name: 'gap', type: 'number', default: '12', desc: 'Gap between cards in px.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<MobileDataCard
  columns={[
    { key: 'name', header: 'Name', primary: true, sortable: true },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' },
  ]}
  data={users}
  selectable
  onCardClick={(row) => openDetail(row)}
  cardActions={(row) => <Button size="sm" onClick={() => edit(row)}>Edit</Button>}
/>`,
    notes: [
      'Mark one column as primary to show it as the card title',
      'Same render(value, row, index) signature as Table/DataGrid columns',
      'Sort chips appear above cards for sortable columns',
      'cardActions renders a footer with action buttons per card',
    ],
  },
  {
    id: 'statusbadge',
    name: 'StatusBadge',
    category: 'Data Display',
    description: 'Status dot indicator with optional label and pulse animation. Supports custom statuses.',
    props: [
      { name: 'status', type: "'online' | 'offline' | 'away' | 'busy' | string", required: true, desc: 'Status type. Custom strings use color prop.' },
      { name: 'color', type: 'string', desc: 'Override dot color for custom statuses.' },
      { name: 'label', type: 'string', desc: 'Text label next to dot.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'pulse', type: 'boolean', default: 'false', desc: 'Pulsing animation on any status.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<StatusBadge status="online" label="Online" pulse />
<StatusBadge status="custom" color="#8B5CF6" label="In review" />`,
  },
  {
    id: 'appsidebar',
    name: 'AppSidebar',
    category: 'Navigation',
    description: 'Collapsible application sidebar with glass effect, edge or floating variant, optional built-in collapse toggle and header/footer slots.',
    props: [
      { name: 'children', type: 'ReactNode', required: true, desc: 'Sidebar content (nav items).' },
      { name: 'collapsed', type: 'boolean', default: 'false', desc: 'Collapsed state.' },
      { name: 'onCollapse', type: '(collapsed: boolean) => void', desc: 'Collapse change callback.' },
      { name: 'width', type: 'number', default: '260', desc: 'Expanded width in px.' },
      { name: 'collapsedWidth', type: 'number', default: '64', desc: 'Collapsed width in px.' },
      { name: 'variant', type: "'edge' | 'floating'", default: "'edge'", desc: 'edge = attached to the layout edge; floating = card with offset, radius and shadow.' },
      { name: 'floatingOffset', type: 'number', default: '16', desc: 'Offset of the floating panel in px.' },
      { name: 'collapsible', type: 'boolean', default: 'false', desc: 'Built-in collapse/expand button in the footer (calls onCollapse).' },
      { name: 'collapseLabel', type: '{ collapse: string; expand: string }', desc: 'Labels of the built-in button.' },
      { name: 'header', type: 'ReactNode', desc: 'Non-scrolling header above the navigation (logo).' },
      { name: 'footer', type: 'ReactNode', desc: 'Non-scrolling footer below the navigation (profile).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<AppSidebar collapsed={collapsed} onCollapse={setCollapsed} variant="floating" collapsible header={<Logo />}>
  <SidebarItem label="Dashboard" icon={<HouseIcon />} collapsed={collapsed} />
</AppSidebar>`,
    notes: ['Without collapsible add your own toggle', 'Icons center horizontally when collapsed'],
  },
  {
    id: 'sidebaritem',
    name: 'SidebarItem',
    category: 'Navigation',
    description: 'Navigation item for AppSidebar with icon, hover effect, active state, collapsible children, link rendering and a collapsed flyout.',
    props: [
      { name: 'label', type: 'string', required: true, desc: 'Item text label. In collapsed mode it is the aria-label and tooltip.' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon before text.' },
      { name: 'active', type: 'boolean', default: 'false', desc: 'Active (selected) state (aria-current="page").' },
      { name: 'href', type: 'string', desc: 'Render as <a href> (middle-click, copy address).' },
      { name: 'target', type: 'HTMLAttributeAnchorTarget', desc: 'Link target (e.g. "_blank"). Applied only to items with href.' },
      { name: 'rel', type: 'string', desc: 'Link rel attribute (items with href). With target="_blank" and no rel, "noopener noreferrer" is added automatically.' },
      { name: 'suffix', type: 'ReactNode', desc: 'Slot to the right of the label (count, badge, status). Hidden in a collapsed sidebar.' },
      { name: 'as', type: 'ElementType', default: "'a'", desc: 'Component used with href (Inertia / react-router Link).' },
      { name: 'size', type: "'sm' | 'md'", default: "'sm'", desc: 'sm = 13px font, md = 14px font and larger padding.' },
      { name: 'defaultExpanded', type: 'boolean', default: 'false', desc: 'Default expanded state (uncontrolled).' },
      { name: 'expanded', type: 'boolean', desc: 'Controlled expanded state.' },
      { name: 'onExpandedChange', type: '(expanded: boolean) => void', desc: 'Expand change callback.' },
      { name: 'onClick', type: '(e: MouseEvent<HTMLElement>) => void', desc: 'Click callback (not fired by the group chevron).' },
      { name: 'children', type: 'ReactNode', desc: 'Nested SidebarItem components. Enables collapsible mode.' },
      { name: 'collapsed', type: 'boolean', default: 'false', desc: 'Collapsed sidebar mode: icon only, aria-label, tooltip on the right; groups open a flyout with their children on click.' },
      { name: 'collapsedTooltip', type: 'boolean', default: 'true', desc: 'Show the label tooltip in collapsed mode.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable interaction (muted text and icon).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
      { name: 'ref / ...rest', type: 'Ref<HTMLElement> / HTMLAttributes', desc: 'Forwards ref; data-* and aria-* attributes pass through.' },
    ],
    usage: `<SidebarItem label="Dashboard" icon={<HouseIcon size={18} />} active onClick={...} />
<SidebarItem label="Projects" icon={<FolderIcon size={18} />} href="/projects" as={Link} />

<SidebarItem label="Settings" icon={<GearIcon size={18} />} defaultExpanded>
  <SidebarItem label="General" onClick={...} />
  <SidebarItem label="Security" onClick={...} />
</SidebarItem>`,
    notes: ['Nest SidebarItem inside SidebarItem for collapsible groups', 'collapsed prop shows icon-only mode (for collapsed AppSidebar); a collapsed group opens a flyout popover with its children and closes after picking one', 'Children animate open/close with max-height transition'],
  },
  {
    id: 'navbar',
    name: 'Navbar',
    category: 'Navigation',
    description: 'Top navigation bar with logo, content, and actions slots. Optional glass effect.',
    props: [
      { name: 'logo', type: 'ReactNode', desc: 'Left logo slot.' },
      { name: 'children', type: 'ReactNode', desc: 'Center content (nav links).' },
      { name: 'actions', type: 'ReactNode', desc: 'Right actions slot.' },
      { name: 'sticky', type: 'boolean', default: 'true', desc: 'Sticky positioning.' },
      { name: 'glass', type: 'boolean', default: 'true', desc: 'Glass effect background.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Navbar logo={<Logo />} actions={<Button>Login</Button>}>
  <a href="/">Home</a>
  <a href="/about">About</a>
</Navbar>`,
    notes: ['Sticky z-index reads the CSS variable --sm-ui-z-navbar (default 1000); override it to place the navbar relative to your own layers'],
  },
  {
    id: 'commandmenu',
    name: 'CommandMenu',
    category: 'Navigation',
    description: 'Command palette with grouped commands, search, keyboard shortcuts display.',
    props: [
      { name: 'open', type: 'boolean', required: true, desc: 'Controls visibility.' },
      { name: 'onClose', type: '() => void', required: true, desc: 'Close callback.' },
      { name: 'groups', type: 'CommandGroup[]', required: true, desc: 'Command groups: { label, items: CommandItem[] }.' },
      { name: 'placeholder', type: 'string', default: "'Zadejte příkaz...'", desc: 'Search placeholder.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the command menu card.' },
    ],
    usage: `<CommandMenu
  open={open}
  onClose={() => setOpen(false)}
  groups={[
    { label: 'Actions', items: [
      { id: 'new', label: 'New project', shortcut: '⌘N', onSelect: handleNew },
      { id: 'search', label: 'Search', icon: <MagnifyingGlassIcon />, onSelect: handleSearch },
    ]},
  ]}
/>`,
    notes: ['CommandItem: { id, label, description?, icon?, shortcut?, onSelect }', 'Search filters across all groups', 'Keyboard: arrows navigate, enter selects, escape closes'],
  },
  {
    id: 'sheet',
    name: 'Sheet',
    category: 'Navigation',
    description: 'Lightweight panel sliding from any direction. Glass effect with overlay.',
    props: [
      { name: 'open', type: 'boolean', required: true, desc: 'Controls visibility.' },
      { name: 'onClose', type: '() => void', required: true, desc: 'Close callback.' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Panel content.' },
      { name: 'side', type: "'bottom' | 'right' | 'left' | 'top'", default: "'bottom'", desc: 'Slide direction.' },
      { name: 'title', type: 'string', desc: 'Panel title.' },
      { name: 'showClose', type: 'boolean', default: 'true', desc: 'Show close button.' },
      { name: 'closeOnOverlay', type: 'boolean', default: 'true', desc: 'Close on overlay click.' },
      { name: 'closeOnEscape', type: 'boolean', default: 'true', desc: 'Close on Escape (only when topmost).' },
      { name: 'initialFocus', type: "'container' | 'first' | RefObject", default: "'container'", desc: 'Focus target on open; focus trap; focus returns on close.' },
      { name: 'disableBodyPadding', type: 'boolean', default: 'false', desc: 'Remove the default body padding (20px 24px).' },
      { name: 'bodyStyle / bodyClassName', type: 'CSSProperties / string', desc: 'Applied to the scrollable body.' },
      { name: 'zIndex', type: 'number', desc: 'Override overlay z-index for one instance.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the sheet panel.' },
    ],
    usage: `<Sheet open={open} onClose={() => setOpen(false)} side="bottom" title="Filters">
  <Select options={clients} value={client} onChange={setClient} />  {/* dropdown renders above the sheet */}
</Sheet>`,
  },
  {
    id: 'notification',
    name: 'Notification',
    category: 'Feedback',
    description: 'Persistent in-layout notification banner. Not an overlay — stays in document flow.',
    props: [
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", desc: 'Visual variant.' },
      { name: 'title', type: 'string', required: true, desc: 'Notification title.' },
      { name: 'children', type: 'ReactNode', desc: 'Description content.' },
      { name: 'closable', type: 'boolean', default: 'false', desc: 'Show close button.' },
      { name: 'onClose', type: '() => void', desc: 'Close callback.' },
      { name: 'icon', type: 'ReactNode', desc: 'Custom icon.' },
      { name: 'action', type: 'ReactNode', desc: 'Action button on the right.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<Notification variant="warning" title="Update available" action={<Button size="sm">Update</Button>}>
  Version 2.0 is ready to install.
</Notification>`,
    notes: ['Unlike Toast, this stays in the layout — not a floating overlay'],
  },
  {
    id: 'confirmdialog',
    name: 'ConfirmDialog',
    category: 'Feedback',
    description: 'Pre-built confirmation modal with confirm/cancel buttons. Uses Modal internally. For one-off confirmations, prefer the imperative useConfirm() hook + ConfirmProvider.',
    props: [
      { name: 'open', type: 'boolean', required: true, desc: 'Controls visibility.' },
      { name: 'onConfirm', type: '() => void', required: true, desc: 'Confirm callback.' },
      { name: 'onCancel', type: '() => void', required: true, desc: 'Cancel callback.' },
      { name: 'title', type: 'string', required: true, desc: 'Dialog title.' },
      { name: 'description', type: 'ReactNode', desc: 'Description: text or node (list of affected items, emphasis).' },
      { name: 'content', type: 'ReactNode | ({ confirm, cancel, setConfirmDisabled }) => ReactNode', desc: 'Custom content below the description, e.g. a type-to-confirm input that enables the confirm button.' },
      { name: 'confirmDisabled', type: 'boolean', default: 'false', desc: 'Disable the confirm button.' },
      { name: 'confirmLabel', type: 'string', default: "'Potvrdit'", desc: 'Confirm button text.' },
      { name: 'cancelLabel', type: 'string', default: "'Zrušit'", desc: 'Cancel button text.' },
      { name: 'variant', type: "'default' | 'danger'", default: "'default'", desc: 'Danger variant: red confirm button.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Loading state on confirm button.' },
      { name: 'zIndex', type: 'number', desc: 'Override z-index; by default it renders above the overlay it was opened from (Drawer, Modal).' },
      { name: 'closeOnOverlay / closeOnEscape / dismissable', type: 'boolean', default: 'true', desc: 'Parity with Modal.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the dialog card.' },
    ],
    usage: `<ConfirmDialog
  open={open}
  onConfirm={handleDelete}
  onCancel={() => setOpen(false)}
  title="Smazat položku?"
  description="Tato akce je nevratná."
  variant="danger"
  confirmLabel="Smazat"
/>

// Type-to-confirm
<ConfirmDialog
  open={open}
  title="Smazat projekt?"
  variant="danger"
  confirmDisabled
  description={<>Pro potvrzení napište <strong>{slug}</strong>.</>}
  content={({ setConfirmDisabled }) => (
    <Input placeholder={slug} onChange={(e) => setConfirmDisabled(e.target.value !== slug)} />
  )}
  onConfirm={deleteProject}
  onCancel={close}
/>`,
    notes: ['Opened from a Drawer it is visible above the drawer without any zIndex prop', 'ConfirmOptions of useConfirm() accept the same description / content / confirmDisabled / dismissable'],
  },
  {
    id: 'copybutton',
    name: 'CopyButton',
    category: 'Feedback',
    description: 'Button that copies text to clipboard. Shows check icon on success.',
    props: [
      { name: 'text', type: 'string', required: true, desc: 'Text to copy.' },
      { name: 'children', type: 'ReactNode', desc: 'Button content (for button variant).' },
      { name: 'variant', type: "'icon' | 'button'", default: "'icon'", desc: 'Icon-only or full button.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset (height 28 / 32 / 36 / 40px).' },
      { name: 'label', type: 'string', default: "'Kopírovat'", desc: 'Button text in the button variant.' },
      { name: 'successLabel', type: 'string', default: "'Zkopírováno'", desc: 'Button text after a successful copy.' },
      { name: 'onCopy', type: '() => void', desc: 'Callback after successful copy (e.g. show toast).' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the <button>.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLButtonElement>', desc: 'aria-*, data-*, title and other button attributes pass through.' },
    ],
    usage: `<CopyButton text="npm install @smworks-cz/ui-kit" onCopy={() => toast({ title: 'Copied!' })} />`,
    notes: ['2-second success state with check icon', 'Clipboard API with execCommand fallback', 'onCopy callback for custom feedback (e.g. toast)'],
  },
  {
    id: 'funnelchart',
    name: 'FunnelChart',
    category: 'Charts',
    description: 'Dependency-free SVG funnel chart: stages from widest to narrowest with conversion percentages between them. Hover tooltip, grow-in animation, responsive to container width.',
    props: [
      { name: 'stages', type: 'FunnelStage[]', required: true, desc: 'Stages from top (widest) to bottom: { label: string; value: number (>= 0); color?: string }. Color defaults to the palette by position.' },
      { name: 'stageHeight', type: 'number', default: '44', desc: 'Height of a single stage in px.' },
      { name: 'gap', type: 'number', default: '22', desc: 'Vertical gap between stages in px (also holds the conversion label).' },
      { name: 'showConversion', type: 'boolean', default: 'true', desc: 'Show conversion percentage between stages (relative to the previous stage).' },
      { name: 'showValues', type: 'boolean', default: 'true', desc: 'Show value and label inside each stage.' },
      { name: 'showTooltip', type: 'boolean', default: 'true', desc: 'Hover tooltip.' },
      { name: 'stageRadius', type: 'number', default: '6', desc: 'Corner radius of stages.' },
      { name: 'width', type: 'number', desc: 'Explicit width in px; omit for responsive (fills container).' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Grow-in animation on mount.' },
      { name: 'valueFormat', type: '(value: number) => string', desc: 'Format values (default toLocaleString).' },
      { name: 'onStageClick', type: '(info) => void', desc: 'info: { label, index, value }.' },
      { name: 'ariaLabel', type: 'string', desc: 'Accessible label for the chart.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
    ],
    usage: `<FunnelChart
  stages={[
    { label: 'Visits', value: 12000 },
    { label: 'Sign-ups', value: 3400 },
    { label: 'Trials', value: 1200 },
    { label: 'Paid', value: 410 },
  ]}
/>`,
    notes: ['Stage widths are proportional to value relative to the largest stage'],
  },
  {
    id: 'heatmap',
    name: 'Heatmap',
    category: 'Charts',
    description: 'Dependency-free SVG heatmap: a matrix of cells colored on a sequential scale of one base color. Row and column labels, optional values in cells, hover tooltip, responsive to container width.',
    props: [
      { name: 'data', type: '(number | null | undefined)[][]', required: true, desc: 'Matrix of values, data[row][column]. null / undefined renders an empty cell.' },
      { name: 'rows', type: 'string[]', required: true, desc: 'Row labels (left axis).' },
      { name: 'columns', type: 'string[]', required: true, desc: 'Column labels (top axis).' },
      { name: 'color', type: 'string', default: "'#FC4F00'", desc: 'Base color of the sequential scale (low values transparent, high values solid).' },
      { name: 'domain', type: '[number, number]', desc: 'Fixed value domain [min, max]. Default: min / max of the data.' },
      { name: 'cellHeight', type: 'number', default: '32', desc: 'Height of a single row in px.' },
      { name: 'gap', type: 'number', default: '3', desc: 'Gap between cells in px.' },
      { name: 'cellRadius', type: 'number', default: '4', desc: 'Corner radius of cells.' },
      { name: 'showValues', type: 'boolean', default: 'false', desc: 'Print the value inside each cell.' },
      { name: 'showTooltip', type: 'boolean', default: 'true', desc: 'Hover tooltip.' },
      { name: 'width', type: 'number', desc: 'Explicit width in px; omit for responsive (fills container).' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Fade-in animation on mount.' },
      { name: 'valueFormat', type: '(value: number) => string', desc: 'Format cell / tooltip numbers (default toLocaleString).' },
      { name: 'valueLabel', type: 'string', default: "'Hodnota'", desc: 'Label of the value in the tooltip.' },
      { name: 'onCellClick', type: '(info) => void', desc: 'info: { row, rowIndex, column, columnIndex, value: number | null }.' },
      { name: 'ariaLabel', type: 'string', desc: 'Accessible label for the chart.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root wrapper.' },
    ],
    usage: `<Heatmap
  rows={['Mon', 'Tue', 'Wed']}
  columns={['9:00', '12:00', '15:00', '18:00']}
  data={[
    [2, 8, 5, 1],
    [4, 9, 7, 3],
    [1, null, 6, 2],
  ]}
  showValues
/>`,
    notes: ['data[row][column] must match rows and columns lengths', 'Pass domain to compare several heatmaps on the same scale'],
  },
  {
    id: 'accessdenied',
    name: 'AccessDenied',
    category: 'Feedback',
    description: 'Ready-made "you do not have access here" box built on Alert, with default Czech title and description and an optional action below.',
    props: [
      { name: 'title', type: 'string', default: "'Sem nemáte přístup'", desc: 'Heading.' },
      { name: 'description', type: 'ReactNode', default: "'Pro zobrazení tohoto obsahu nemáte dostatečná oprávnění.'", desc: 'Description under the heading.' },
      { name: 'action', type: 'ReactNode', desc: 'Action under the description, typically a Button (e.g. request access).' },
      { name: 'icon', type: 'ReactNode', desc: 'Custom icon. Without it the default icon of the variant is used.' },
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", default: "'warning'", desc: 'Alert variant.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `<AccessDenied />
<AccessDenied
  description="The overview is available to administrators only."
  action={<Button size="sm" variant="outline">Request access</Button>}
/>`,
  },
  {
    id: 'chat',
    name: 'Chat',
    category: 'Data Display',
    description: 'Chat thread with a composer and support for streamed answers. Assistant messages render through Markdown, user messages as plain text. Enter sends, Shift+Enter inserts a new line.',
    props: [
      { name: 'messages', type: 'ChatMessage[]', required: true, desc: 'Thread messages, oldest first: { id: string; role: "user" | "assistant" | "system"; content: string; createdAt?: Date | string | number (shown as HH:MM); author?: string; avatar?: string | ReactNode (image URL or custom node; none = no avatar); status?: "streaming" | "done" | "error" (default "done") }.' },
      { name: 'onSend', type: '(text: string) => void', desc: 'Called when the user submits the composer (Enter or button). The composer is cleared afterwards.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Shows a typing indicator at the end of the thread (waiting for the first token).' },
      { name: 'placeholder', type: 'string', default: "'Napište zprávu...'", desc: 'Composer placeholder.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables the composer and sending.' },
      { name: 'renderContent', type: '(message: ChatMessage, defaultNode: ReactNode) => ReactNode', desc: 'Custom rendering of the message content; the second argument is the default rendering.' },
      { name: 'emptyState', type: 'ReactNode', default: "'Zatím žádné zprávy. Napište první zprávu.'", desc: 'Content shown when the thread is empty.' },
      { name: 'autoScroll', type: 'boolean', default: 'true', desc: 'Keeps the thread at the end on new messages and while streaming, until the user scrolls up.' },
      { name: 'sendLabel', type: 'string', default: "'Odeslat zprávu'", desc: 'aria-label of the send button.' },
      { name: 'maxComposerHeight', type: 'number', default: '160', desc: 'Max height of the composer field in px; a scrollbar appears beyond it.' },
      { name: 'height', type: 'CSSProperties["height"]', default: "'100%'", desc: 'Height of the component.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'style, className, aria-*, data-* and other div attributes pass through to the root (onSubmit is replaced by onSend).' },
    ],
    usage: `const [messages, setMessages] = useState<ChatMessage[]>([]);

<Chat
  height={480}
  messages={messages}
  loading={waiting}
  onSend={(text) => ask(text)}
/>`,
    notes: ['Stream an answer by updating the last assistant message content and keeping status "streaming"; set "done" when finished, "error" on failure', 'Exports: Chat, types ChatMessage, ChatProps, ChatRole, ChatMessageStatus'],
  },
  {
    id: 'markdown',
    name: 'Markdown',
    category: 'Data Display',
    description: 'Small built-in Markdown renderer with no dependencies. Converts text to React elements (no dangerouslySetInnerHTML); links allow only http(s), mailto and relative URLs. Incomplete input (unclosed code fence, **, link) renders sensibly and never throws, so it suits streamed answers.',
    props: [
      { name: 'content', type: 'string', required: true, desc: 'Markdown text.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'style, className, aria-*, data-* and other div attributes pass through to the root.' },
    ],
    usage: `<Markdown content={"# Title\n\nText with **bold** and a [link](https://example.com)."} />`,
    notes: ['Supports headings, paragraphs, bold, italic, inline code, fenced code blocks with a language label, bullet and numbered lists (nested), links, blockquotes, horizontal rule and simple tables', 'Used internally by Chat for assistant messages'],
  },
  {
    id: 'periodfilter',
    name: 'PeriodFilter / resolvePeriod',
    category: 'Forms',
    description: 'Single period filter: year, quarter, month or custom date range. Composes SegmentedControl (mode), Select (year, quarter, month) and DatePicker (range). Use the resolvePeriod() helper to turn the value into a { from, to } date range.',
    props: [
      { name: 'value', type: 'PeriodValue', required: true, desc: 'Current value: { kind: "year" | "quarter" | "month" | "custom"; year?: number; quarter?: number (1-4); month?: number (1-12); from?: Date | null; to?: Date | null }.' },
      { name: 'onChange', type: '(value: PeriodValue) => void', required: true, desc: 'Called when the mode or any value changes.' },
      { name: 'years', type: 'number[] | { from: number; to: number }', default: 'last 6 years incl. the current one', desc: 'Offered years: a list or a range.' },
      { name: 'kinds', type: 'PeriodKind[]', default: "['year', 'quarter', 'month', 'custom']", desc: 'Modes to show, in order.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size of all inner controls.' },
      { name: 'labels', type: 'Partial<PeriodFilterLabels>', desc: 'Override texts (defaults are Czech): { year, quarter, month, custom, quarterOption: (q) => string, months: string[12], rangePlaceholder }.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables all controls.' },
      { name: 'style / className', type: 'CSSProperties / string', desc: 'Applied to the root element.' },
    ],
    usage: `const [period, setPeriod] = useState<PeriodValue>({ kind: 'year', year: 2026 });
const { from, to } = resolvePeriod(period);

<PeriodFilter value={period} onChange={setPeriod} years={{ from: 2022, to: 2026 }} />`,
    notes: ['resolvePeriod(value: PeriodValue): { from: Date; to: Date } - from is 00:00:00.000 of the first day, to is 23:59:59.999 of the last day', 'resolvePeriod fills missing parts with the current year / quarter / month; an incomplete custom range returns the whole current year', 'Exports: PeriodFilter, resolvePeriod, types PeriodValue, PeriodKind, PeriodFilterProps, PeriodFilterLabels'],
  },
  {
    id: 'widgetgrid',
    name: 'WidgetGrid / WidgetGrid.Item',
    category: 'Data Display',
    description: 'Widget grid for dashboards and overviews: a CSS grid with `columns` columns. WidgetGrid.Item (also exported as Widget) renders as a Card with a header. colSpan can be responsive, based on the measured width of the grid itself (ResizeObserver), not the viewport.',
    props: [
      { name: 'columns (WidgetGrid)', type: 'number', default: '12', desc: 'Number of grid columns.' },
      { name: 'gap (WidgetGrid)', type: 'number', default: '16', desc: 'Gap between widgets in px.' },
      { name: 'rowHeight (WidgetGrid)', type: 'number', desc: 'Minimum row height in px (rows can grow with content). Without it rows fit their content and rowSpan is only a reservation.' },
      { name: 'children (WidgetGrid)', type: 'ReactNode', desc: 'Widgets (WidgetGrid.Item / Widget).' },
      { name: 'colSpan (Item)', type: 'number | { base?: number; md?: number; lg?: number }', default: 'all columns', desc: 'Columns to span. Responsive keys follow the grid container width: base = narrow (default full row), md from 640px, lg from 1024px.' },
      { name: 'rowSpan (Item)', type: 'number', default: '1', desc: 'Number of rows to span.' },
      { name: 'title (Item)', type: 'ReactNode', desc: 'Widget heading.' },
      { name: 'subtitle (Item)', type: 'ReactNode', desc: 'Widget subheading.' },
      { name: 'actions (Item)', type: 'ReactNode', desc: 'Actions on the right of the header (link, button, badge).' },
      { name: 'padding (Item)', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Content padding.' },
      { name: 'bordered (Item)', type: 'boolean', default: 'true', desc: 'Show the widget border.' },
      { name: '...rest', type: 'HTMLAttributes<HTMLDivElement>', desc: 'style, className, aria-*, data-* pass through to the grid root / the widget wrapper.' },
    ],
    usage: `<WidgetGrid>
  <WidgetGrid.Item colSpan={{ base: 12, md: 6, lg: 4 }} title="Revenue">
    <Stat label="Revenue" value="€52,400" />
  </WidgetGrid.Item>
  <WidgetGrid.Item colSpan={{ base: 12, lg: 8 }} title="Orders" actions={<Link href="/orders">All</Link>}>
    <LineChart categories={days} series={series} />
  </WidgetGrid.Item>
</WidgetGrid>`,
    notes: ['WidgetGrid.Item and Widget are the same component', 'Exports: WidgetGrid, Widget, types WidgetGridProps, WidgetProps, WidgetColSpan, ResponsiveColSpan'],
  },
];

// ── Hooks ────────────────────────────────────────────────────────────────

const hooks = [
  {
    id: 'useoverlaystate',
    name: 'useOverlayState',
    description: 'State of the shared overlay stack (Modal, Drawer, Sheet, Popover, dropdowns...). Use it to pause global keyboard shortcuts while a kit overlay is open.',
    returns: '{ open: boolean; count: number; topKind: "modal" | "popover" | null }',
    usage: `import { useOverlayState } from '${PKG}';

const { open } = useOverlayState();
useEffect(() => {
  if (open) return; // a kit overlay is open, leave shortcuts alone
  const handler = (e: KeyboardEvent) => { if (e.key === 'n') createTask(); };
  document.addEventListener('keydown', handler);
  return () => document.removeEventListener('keydown', handler);
}, [open]);`,
    notes: ['Replaces document.querySelector("[role=dialog]") checks', 'Updates synchronously when overlays open or close'],
  },
  {
    id: 'useoverlay',
    name: 'useOverlay',
    description: 'Registers a custom app layer (tour over a modal, lightbox, editor menu) in the kit overlay stack, so Escape closes only the topmost layer, parent outside-click ignores clicks into it and it gets a z-index above its parent.',
    returns: '{ id, zIndex, contextValue, contains(target) }',
    usage: `import { useOverlay, OverlayContext } from '${PKG}';

function TourOverlay({ open, onClose, children }) {
  const ref = useRef<HTMLDivElement>(null);
  const { zIndex, contextValue } = useOverlay({
    open,
    kind: 'modal',            // 'modal' | 'popover' - picks the z-index base
    onEscape: onClose,        // called only when this layer is topmost
    getNodes: () => [ref.current],
  });
  if (!open) return null;
  return createPortal(
    <OverlayContext.Provider value={contextValue}>
      <div ref={ref} style={{ position: 'fixed', inset: 0, zIndex }}>{children}</div>
    </OverlayContext.Provider>,
    document.body,
  );
}`,
    notes: ['Wrap the layer content in OverlayContext.Provider so overlays rendered inside know their parent', 'Pass an empty onEscape to swallow Escape without closing', 'Z-index bases: --sm-ui-z-overlay 99998, --sm-ui-z-popover 99999, --sm-ui-z-toast 100050; constants exported as Z_INDEX, live values via getZIndexBase(kind)'],
  },
  {
    id: 'usetheme',
    name: 'useTheme',
    description: 'Hook to detect current theme. Returns "light" or "dark". Reacts to changes automatically.',
    returns: "'light' | 'dark'",
    usage: `import { useTheme } from '${PKG}';

const theme = useTheme(); // 'light' | 'dark'

// Inline tokens pattern (recommended)
const tokens = {
  dark: { bg: '#1a1a1a', text: '#fff' },
  light: { bg: '#fff', text: '#1a1a1a' },
} as const;
const t = tokens[useTheme()];`,
    notes: [
      'SSR-safe (useSyncExternalStore): the server renders "light", the client re-renders with the real theme right after hydration',
      'Reads data-theme attribute from <html> or <body>',
      'Falls back to prefers-color-scheme media query',
      'Default: "light"',
      'Correct on the first render (no light-mode flash when data-theme is set before mount)',
      'Works without matchMedia (jsdom, SSR) - no polyfill needed in tests',
      'Uses MutationObserver + matchMedia listener for reactivity',
    ],
  },
  {
    id: 'usereducedmotion',
    name: 'useReducedMotion',
    description: 'Returns true when the user has reduced motion enabled in the OS (prefers-reduced-motion: reduce). The kit skips overlay animations in that case. Reacts to changes.',
    returns: 'boolean',
    usage: `import { useReducedMotion } from '${PKG}';

const reduced = useReducedMotion();
const transition = reduced ? 'none' : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)';`,
    notes: ['Returns false when matchMedia is unavailable (SSR, jsdom)'],
  },
  {
    id: 'usefocustrap',
    name: 'useFocusTrap',
    description: 'Traps Tab / Shift+Tab inside a container. Hidden (display: none) elements are skipped, so wrapping works with responsively hidden tabs. Used by Modal, Drawer and Sheet.',
    returns: 'void',
    usage: `import { useFocusTrap } from '${PKG}';

const ref = useRef<HTMLDivElement>(null);
useFocusTrap(ref, { active: open, initialFocus: 'first' });

<div ref={ref} tabIndex={-1}>...</div>`,
    notes: ['Signature: useFocusTrap(containerRef, { active: boolean; initialFocus?: "container" | "first" | RefObject<HTMLElement | null>; returnFocus?: boolean; overlayId?: string })', 'initialFocus defaults to "container" (the container needs tabIndex={-1}); returnFocus defaults to true (focus returns to the previously focused element on deactivation)', 'Pass overlayId (from useOverlay) so focus inside nested portals (Popover, Select) counts as inside the trap', 'Acts only when focus is inside the container, so nested portals are not forced back'],
  },
  {
    id: 'useconfirm',
    name: 'useConfirm',
    description: 'Hook for imperative confirmation dialogs. Returns a confirm(options) => Promise<boolean>. Requires ConfirmProvider.',
    returns: '(options: ConfirmOptions) => Promise<boolean>',
    usage: `import { ConfirmProvider, useConfirm } from '${PKG}';

// 1. Wrap app once (e.g. next to ToasterProvider)
<ConfirmProvider>
  <App />
</ConfirmProvider>

// 2. Use the hook
const confirm = useConfirm();
const ok = await confirm({ title: 'Smazat položku?', description: 'Tato akce je nevratná.', variant: 'danger', confirmLabel: 'Smazat' });
if (ok) await deleteItem();`,
    notes: ['Must be called inside <ConfirmProvider>', 'Resolves true on confirm, false on cancel/overlay/ESC', 'ConfirmOptions: { title, description?: ReactNode, content?, confirmDisabled?, confirmLabel?, cancelLabel?, variant?, dismissable? }', 'Declarative <ConfirmDialog> remains available for controlled usage'],
  },
  {
    id: 'usetoast',
    name: 'useToast',
    description: 'Hook for triggering toast notifications. Returns { toast, dismiss }. Requires ToasterProvider.',
    returns: '{ toast: (options) => string, dismiss: (id) => void }',
    usage: `import { useToast } from '${PKG}';

const { toast, dismiss } = useToast();

// Fire notification
toast({ variant: 'success', title: 'Saved!' });

// Permanent toast with manual dismiss
const id = toast({ title: 'Loading...', duration: 0 });
await doWork();
dismiss(id);`,
    notes: ['Must be called inside <ToasterProvider>', 'toast() returns an ID string', 'duration: 0 creates permanent toast'],
  },
];

// ─── Generate markdown ──────────────────────────────────────────────────────

function propsTable(props) {
  if (!props || props.length === 0) return '';
  let md = '## Props\n\n';
  md += '| Prop | Type | Default | Required | Description |\n';
  md += '|------|------|---------|----------|-------------|\n';
  for (const p of props) {
    const req = p.required ? 'Yes' : '';
    const def = p.default || '—';
    md += `| \`${p.name}\` | \`${p.type}\` | ${def} | ${req} | ${p.desc} |\n`;
  }
  return md;
}

function componentDoc(c) {
  let md = `# ${c.name}\n\n`;
  md += `${c.description}\n\n`;
  md += `**Import:** \`import { ${c.name.split(' / ')[0]} } from '${PKG}'\`\n\n`;
  md += propsTable(c.props);
  if (c.usage) {
    md += `\n## Usage\n\n\`\`\`tsx\n${c.usage}\n\`\`\`\n`;
  }
  if (c.notes) {
    md += `\n## Notes\n\n${c.notes.map(n => `- ${n}`).join('\n')}\n`;
  }
  return md;
}

function hookDoc(h) {
  let md = `# ${h.name}\n\n`;
  md += `${h.description}\n\n`;
  md += `**Import:** \`import { ${h.name} } from '${PKG}'\`\n\n`;
  md += `**Returns:** \`${h.returns}\`\n\n`;
  md += `## Usage\n\n\`\`\`tsx\n${h.usage}\n\`\`\`\n`;
  if (h.notes) {
    md += `\n## Notes\n\n${h.notes.map(n => `- ${n}`).join('\n')}\n`;
  }
  return md;
}

// ─── Write files ────────────────────────────────────────────────────────────

// Per-component files
// Frontmatter is per-file only (never in all.md) — consumed as the group label
// when the kit is imported into claude.ai/design.
for (const c of components) {
  writeFileSync(join(OUT, `${c.id}.md`), `---\ncategory: ${c.category}\n---\n\n${componentDoc(c)}`);
}
for (const h of hooks) {
  writeFileSync(join(OUT, `${h.id}.md`), hookDoc(h));
}

// Design system
const designSystemSrc = join(__dirname, '..', 'preview', 'DESIGN_SYSTEM.md');
const designSystem = readFileSync(designSystemSrc, 'utf-8');
writeFileSync(join(OUT, 'design-system.md'), designSystem);

// all.md
let all = `# SMWORKS UI KIT — LLM Documentation\n\n`;
all += `Package: \`${PKG}\`\n\n`;
all += `Peer dependencies: \`react >= 18\`, \`react-dom >= 18\`, \`@phosphor-icons/react >= 2.1.0\`\n\n`;
all += `Theme: Set \`data-theme="dark"\` or \`data-theme="light"\` on \`<html>\` or \`<body>\`. Use \`useTheme()\` hook to read; it is SSR-safe (the server renders light, the client switches right after hydration).\n\n`;
all += `Fonts: components use the CSS variables \`--sm-ui-font\` (body, default 'Zalando Sans') and \`--sm-ui-font-display\` (headings and labels, default 'Zalando Sans Expanded'). Load the bundled font files with \`import '${PKG}/fonts.css'\`, or override the variables to use your own fonts.\n\n`;
all += `Next.js / RSC: the bundle starts with \`'use client'\`, so components can be imported from Server Components files without extra wrappers.\n\n`;
all += `Icons: Use \`@phosphor-icons/react\` with Icon suffix (e.g. \`PlusIcon\`, \`XIcon\`).\n\n`;
all += `Overlays: all overlays share one stack. Nested overlays (Select in Modal, ConfirmDialog in Drawer) render above their parent, Escape closes only the topmost, parent outside-click ignores nested portals. Z-index CSS vars: \`--sm-ui-z-overlay\` 99998, \`--sm-ui-z-popover\` 99999, \`--sm-ui-z-toast\` 100050, \`--sm-ui-z-navbar\` 1000 (sticky Navbar).\n\n`;
all += `Tokens: \`import { tokens, Z_INDEX, getZIndexBase } from '${PKG}'\` exposes colors, theme colors, glass, shadows, radius, fonts, fieldLabel typography and the z-index scale. Control scale tokens (also exported individually): \`controlHeight\` (xs 28 / sm 32 / md 36 / lg 40 px), \`controlFontSize\` (12 / 13 / 14 / 16 px), \`controlPaddingX\` (8 / 10 / 12 / 14 px), \`controlIconSize\` (14 / 14 / 16 / 18 px), \`fieldLabelGap\` (6 px between label and field) and \`focusRing\` (\`0 0 0 3px rgba(252,79,0,0.25)\`). All form controls and Button share this scale: sizes xs | sm | md | lg with a fixed height, so mixed controls in a row align.\n\n`;
all += `Naming: Button is the single button component (IconButton is a deprecated wrapper). Prefer Button with \`icon\` and \`aria-label\` for icon-only buttons.\n\n`;
all += `---\n\n`;

const categories = [...new Set(components.map(c => c.category))];
for (const cat of categories) {
  all += `# ${cat}\n\n`;
  for (const c of components.filter(x => x.category === cat)) {
    all += componentDoc(c) + '\n---\n\n';
  }
}

all += `# Hooks\n\n`;
for (const h of hooks) {
  all += hookDoc(h) + '\n---\n\n';
}

writeFileSync(join(OUT, 'all.md'), all);

// index.md
let index = `# SMWORKS UI KIT — LLM Docs Index\n\n`;
index += `For complete documentation in one file: [all.md](all.md)\n\n`;
index += `## Components\n\n`;
for (const cat of categories) {
  index += `### ${cat}\n\n`;
  for (const c of components.filter(x => x.category === cat)) {
    index += `- [${c.name}](${c.id}.md)\n`;
  }
  index += '\n';
}
index += `## Hooks\n\n`;
for (const h of hooks) {
  index += `- [${h.name}](${h.id}.md)\n`;
}
index += `\n## Design System\n\n- [Design Tokens & Patterns](design-system.md)\n`;

writeFileSync(join(OUT, 'index.md'), index);

const totalFiles = components.length + hooks.length + 3; // + all.md, index.md, design-system.md
console.log(`Generated ${totalFiles} LLM doc files in preview/public/llm/`);
