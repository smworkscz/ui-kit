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
    description: 'Button for primary actions, secondary operations, and outline variants. Supports icons, loading state, and can render as a link.',
    props: [
      { name: 'variant', type: "'primary' | 'secondary' | 'outline' | 'danger' | 'danger-outline'", default: "'primary'", desc: 'Visual style. Danger is filled red (#EF3838); danger-outline is a red outline with red text.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'icon', type: 'ReactNode', desc: 'Optional icon (SVG or component).' },
      { name: 'iconPosition', type: "'left' | 'right'", default: "'left'", desc: 'Icon position relative to text.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Shows spinner and disables interaction.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretches button to full container width.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables interaction.' },
      { name: 'onClick', type: '() => void', desc: 'Click callback. Inherited from native HTML attributes.' },
      { name: 'href', type: 'string', desc: 'If provided, renders as <a> instead of <button>.' },
      { name: 'children', type: 'ReactNode', desc: 'Button text content.' },
      { name: 'loadingPosition', type: "'replace' | 'after-text'", default: "'replace'", desc: 'Spinner position during loading.' },
    ],
    usage: `<Button variant="primary" onClick={handleClick}>Save</Button>
<Button variant="outline" icon={<PlusIcon size={16} />}>Add</Button>
<Button loading>Processing...</Button>
<Button href="/about">Link button</Button>`,
    notes: ['Renders as `<a>` when `href` is provided, otherwise `<button>`', 'Icon-only mode (square) when no children provided', 'Uses `@phosphor-icons/react` for icons'],
  },
  {
    id: 'iconbutton',
    name: 'IconButton',
    category: 'Forms',
    description: 'Icon-only button with required accessible label. Compact alternative to Button for toolbar actions.',
    props: [
      { name: 'icon', type: 'ReactNode', required: true, desc: 'Icon element.' },
      { name: 'label', type: 'string', required: true, desc: 'Accessible aria-label.' },
      { name: 'variant', type: "'default' | 'ghost' | 'outline' | 'danger'", default: "'default'", desc: 'Visual style.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables interaction.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Shows spinner and disables interaction.' },
      { name: 'tooltip', type: 'string', desc: 'Tooltip text on hover.' },
    ],
    usage: `<IconButton icon={<TrashIcon size={16} />} label="Delete" variant="danger" onClick={handleDelete} />
<IconButton icon={<PencilSimpleIcon size={16} />} label="Edit" variant="ghost" />
<IconButton icon={<PlusIcon size={16} />} label="Add" loading />`,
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
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretches to full width.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disables input.' },
    ],
    usage: `<Input label="Email" placeholder="you@example.com" />
<Input icon={<MagnifyingGlassIcon size={16} />} placeholder="Search..." />
<Input type="password" label="Password" />
<Input error="This field is required" />
<Input loading clearable />`,
    notes: ['Extends native `<input>` HTML attributes', 'Password toggle auto-enabled for type="password"', 'Forward ref supported'],
  },
  {
    id: 'select',
    name: 'Select',
    category: 'Forms',
    description: 'Dropdown select with search, multi-select, clear, and keyboard navigation.',
    props: [
      { name: 'label', type: 'string', desc: 'Label text above the select (uppercase styled).' },
      { name: 'required', type: 'boolean', default: 'false', desc: 'Shows a required asterisk on the label (parity with Input/FormField).' },
      { name: 'options', type: 'SelectOption[]', required: true, desc: 'Array of { value: string; label?: string; disabled?: boolean }.' },
      { name: 'value', type: 'string | string[] | null', desc: 'Current value (string for single, array for multiple).' },
      { name: 'onChange', type: '(value: any) => void', desc: 'Change callback.' },
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Enable multi-select.' },
      { name: 'searchable', type: 'boolean', default: 'false', desc: 'Show search/filter input in dropdown.' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: 'Show clear button.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable select.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show spinner instead of chevron.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state or message.' },
      { name: 'placeholder', type: 'string', default: "'Vyberte…'", desc: 'Placeholder text.' },
      { name: 'onSearch', type: '(query: string) => Promise<SelectOption[]>', desc: 'Async server-side search.' },
      { name: 'creatable', type: 'boolean', default: 'false', desc: 'Allow creating new values.' },
      { name: 'onCreateOption', type: '(label: string) => void', desc: 'Called when creating new value.' },
      { name: 'chipDisplay', type: "'inline' | 'count'", default: "'inline'", desc: 'How to display selected items in multiple mode.' },
      { name: 'renderOption', type: '(option, selected) => ReactNode', desc: 'Custom option rendering.' },
      { name: 'renderValue', type: '(option) => ReactNode', desc: 'Custom selected value rendering.' },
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
/>`,
    notes: ['Portal-based dropdown for proper stacking', 'Keyboard navigation (arrows, enter, escape)', 'Multi-select shows tags for selected values'],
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
      { name: 'value', type: 'Date | null | [Date, Date]', desc: 'Current value.' },
      { name: 'onChange', type: '(value: any) => void', desc: 'Change callback.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable interaction.' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: 'Clear button.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'minDate', type: 'Date', desc: 'Minimum allowed date.' },
      { name: 'maxDate', type: 'Date', desc: 'Maximum allowed date.' },
      { name: 'presets', type: 'Array<{ label, value }>', desc: 'Quick-select date presets shown in the calendar.' },
      { name: 'presetsLabel', type: 'string', default: "'Rychlý výběr'", desc: 'Header text for presets section.' },
      { name: 'disabledDates', type: '(date: Date) => boolean', desc: 'Function to disable specific dates in the calendar.' },
    ],
    usage: `<DatePicker label="Date" value={date} onChange={setDate} />
<DatePicker mode="range" value={[start, end]} onChange={setRange} />
<DatePicker showTime label="Date & Time" />`,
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
    ],
    usage: `<Checkbox label="I agree" checked={agreed} onChange={setAgreed} />
<Checkbox indeterminate label="Select all" />`,
  },
  {
    id: 'radio',
    name: 'RadioGroup',
    category: 'Forms',
    description: 'Radio button group for selecting one option from a list.',
    props: [
      { name: 'value', type: 'string', desc: 'Currently selected value.' },
      { name: 'onChange', type: '(value: string) => void', desc: 'Change callback.' },
      { name: 'options', type: '{ value: string; label: string; disabled?: boolean }[]', required: true, desc: 'List of options.' },
      { name: 'label', type: 'string', desc: 'Group label.' },
      { name: 'direction', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Layout direction.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
    ],
    usage: `<RadioGroup
  label="Notification method"
  options={[
    { value: 'email', label: 'Email' },
    { value: 'sms', label: 'SMS' },
    { value: 'push', label: 'Push' },
  ]}
  value={method}
  onChange={setMethod}
/>`,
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
    ],
    usage: `<Switch label="Dark mode" checked={dark} onChange={setDark} />`,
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
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'rows', type: 'number', default: '4', desc: 'Visible rows.' },
      { name: 'maxLength', type: 'number', desc: 'Max characters (shows counter).' },
      { name: 'resize', type: "'none' | 'vertical' | 'both'", default: "'vertical'", desc: 'Resize mode.' },
      { name: 'autoHeight', type: 'boolean', default: 'false', desc: 'Auto-grow to fit content.' },
      { name: 'minRows', type: 'number', default: '1', desc: 'Min rows (with autoHeight).' },
      { name: 'maxRows', type: 'number', desc: 'Max rows before scrolling (with autoHeight).' },
    ],
    usage: `<Textarea label="Description" placeholder="Write..." maxLength={500} />
<Textarea autoHeight minRows={2} maxRows={10} />`,
  },
  {
    id: 'slider',
    name: 'Slider',
    category: 'Forms',
    description: 'Range slider for selecting numeric values. Supports range mode.',
    props: [
      { name: 'value', type: 'number | [number, number]', required: true, desc: 'Current value.' },
      { name: 'onChange', type: '(value) => void', desc: 'Change callback.' },
      { name: 'min', type: 'number', default: '0', desc: 'Minimum value.' },
      { name: 'max', type: 'number', default: '100', desc: 'Maximum value.' },
      { name: 'step', type: 'number', default: '1', desc: 'Step size.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'showValue', type: 'boolean', default: 'false', desc: 'Show current value.' },
      { name: 'range', type: 'boolean', default: 'false', desc: 'Range mode (min-max).' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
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
      { name: 'accept', type: 'string', desc: "Allowed file types (e.g. 'image/*,.pdf')." },
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Allow multiple files.' },
      { name: 'maxSize', type: 'number', desc: 'Max file size in bytes.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable upload.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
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
      { name: 'data', type: "(string | { value, label?, icon?, disabled? })[]", required: true, desc: 'Segment data. Can have icon, label, or both.' },
      { name: 'value', type: 'string', required: true, desc: 'Currently selected value.' },
      { name: 'onChange', type: '(value: string) => void', required: true, desc: 'Change callback.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretch to container width.' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: 'Orientation.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable all segments.' },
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
      { name: 'columns', type: 'TableColumn[]', required: true, desc: 'Column definitions: { key, header, sortable?, width?, render? }.' },
      { name: 'data', type: 'any[]', required: true, desc: 'Data rows.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton rows.' },
      { name: 'emptyText', type: 'string', default: "'Žádná data'", desc: 'Empty state text.' },
      { name: 'onSort', type: '(key, direction) => void', desc: 'Sort callback.' },
      { name: 'striped', type: 'boolean', default: 'false', desc: 'Alternating row colors.' },
      { name: 'hoverable', type: 'boolean', default: 'true', desc: 'Row hover highlight.' },
      { name: 'onRowClick', type: '(row, index) => void', desc: 'Row click callback.' },
      { name: 'rowActions', type: '(row) => ReactNode', desc: 'Render action buttons for each row.' },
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
      { name: 'title', type: 'string', desc: 'Card heading.' },
      { name: 'subtitle', type: 'string', desc: 'Secondary subheading.' },
      { name: 'header', type: 'ReactNode', desc: 'Custom header (overrides title/subtitle).' },
      { name: 'footer', type: 'ReactNode', desc: 'Footer content (separated by divider).' },
      { name: 'children', type: 'ReactNode', desc: 'Card body.' },
      { name: 'hoverable', type: 'boolean', default: 'false', desc: 'Lift on hover.' },
      { name: 'bordered', type: 'boolean', default: 'true', desc: 'Show border.' },
      { name: 'padding', type: "'none' | 'sm' | 'md' | 'lg'", default: "'md'", desc: 'Inner spacing.' },
    ],
    usage: `<Card title="Project" subtitle="Details" footer={<Button>Save</Button>}>
  <p>Card body content</p>
</Card>`,
  },
  {
    id: 'accordion',
    name: 'Accordion / AccordionItem',
    category: 'Data Display',
    description: 'Collapsible content sections.',
    props: [
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Allow multiple open items (Accordion).' },
      { name: 'title', type: 'string', required: true, desc: 'Item title (AccordionItem).' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Item content (AccordionItem).' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', desc: 'Start expanded (AccordionItem).' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable toggle (AccordionItem).' },
    ],
    usage: `<Accordion>
  <AccordionItem title="Section 1">Content 1</AccordionItem>
  <AccordionItem title="Section 2" defaultOpen>Content 2</AccordionItem>
</Accordion>`,
  },
  {
    id: 'tabs',
    name: 'Tabs / Tab / TabPanel',
    category: 'Data Display',
    description: 'Tabbed content switcher with underline and pills variants.',
    props: [
      { name: 'value', type: 'string', required: true, desc: 'Active tab value (Tabs).' },
      { name: 'onChange', type: '(value: string) => void', required: true, desc: 'Tab change callback (Tabs).' },
      { name: 'variant', type: "'underline' | 'pills'", default: "'underline'", desc: 'Tab style (Tabs).' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size (Tabs).' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretch tabs (Tabs).' },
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
      { name: 'content', type: 'string | ReactNode', required: true, desc: 'Tooltip content.' },
      { name: 'children', type: 'ReactElement', required: true, desc: 'Trigger element.' },
      { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", desc: 'Position.' },
      { name: 'delay', type: 'number', default: '0', desc: 'Show delay in ms.' },
      { name: 'mode', type: "'anchor' | 'cursor'", default: "'anchor'", desc: 'Positioning mode. cursor follows mouse.' },
      { name: 'autoFlip', type: 'boolean', default: 'true', desc: 'Auto-flip when tooltip exits viewport.' },
      { name: 'offset', type: '[number, number]', default: '[0, 0]', desc: 'Offset from trigger/cursor in px.' },
      { name: 'openDelay', type: 'number', desc: 'Open delay in ms. Overrides delay.' },
      { name: 'closeDelay', type: 'number', default: '0', desc: 'Close delay in ms for hover-out grace.' },
    ],
    usage: `<Tooltip content="Delete this item" position="top">
  <Button variant="outline">Delete</Button>
</Tooltip>`,
  },
  {
    id: 'popover',
    name: 'Popover',
    category: 'Data Display',
    description: 'Floating panel with arbitrary content, triggered by click or hover.',
    props: [
      { name: 'content', type: 'ReactNode', required: true, desc: 'Popover content.' },
      { name: 'children', type: 'ReactElement', required: true, desc: 'Trigger element.' },
      { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", default: "'bottom'", desc: 'Position.' },
      { name: 'trigger', type: "'click' | 'hover'", default: "'click'", desc: 'Trigger type.' },
    ],
    usage: `<Popover content={<div>Popover content here</div>} trigger="click">
  <Button>Open popover</Button>
</Popover>`,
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
      { name: 'icon', type: 'ReactNode', desc: 'Illustration icon.' },
      { name: 'action', type: 'ReactNode', desc: 'Action button.' },
      { name: 'preset', type: "'no-data' | 'no-results' | 'no-permission' | 'error' | 'coming-soon'", desc: 'Preset with default icon, title, description.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
    ],
    usage: `<EmptyState
  icon={<TrayIcon size={48} />}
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
      { name: 'value', type: 'string | number', required: true, desc: 'Main value.' },
      { name: 'change', type: 'number', desc: 'Percentage change.' },
      { name: 'changeLabel', type: 'string', desc: 'Change description text.' },
      { name: 'trend', type: "'up' | 'down' | 'neutral'", default: "'neutral'", desc: 'Trend direction.' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton placeholder.' },
      { name: 'onClick', type: '() => void', desc: 'Click callback — stat behaves as a button.' },
      { name: 'helper', type: 'string | ReactNode', desc: 'Helper text below the value.' },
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
      { name: 'size', type: "'2xs' | 'xs' | 'sm' | 'md' | 'lg'", default: "'sm'", desc: 'Size of all avatars in the stack.' },
      { name: 'spacing', type: "'tight' | 'normal' | 'loose'", default: "'normal'", desc: 'Overlap spacing between avatars.' },
      { name: 'direction', type: "'ltr' | 'rtl'", default: "'ltr'", desc: 'Overlap direction.' },
      { name: 'overflowTooltip', type: 'string | ((count) => string)', desc: 'Tooltip for +N indicator.' },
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
    description: 'Tag for categorization. Badge for status labels with semantic color variants.',
    props: [
      { name: 'label', type: 'string', required: true, desc: 'Tag/Badge text.' },
      { name: 'onRemove', type: '() => void', desc: 'Remove callback — shows ✕ button (Tag only).' },
      { name: 'variant', type: "'default' | 'success' | 'info' | 'warning' | 'danger'", default: "'default'", desc: 'Badge semantic color. default = orange (brand). (Badge only).' },
      { name: 'color', type: 'string', desc: 'Custom Badge background color, overrides variant (Badge only).' },
    ],
    usage: `<Tag label="React" onRemove={() => remove('react')} />
<Badge label="NEW" />
<Badge label="Schváleno" variant="success" />
<Badge label="Zamítnuto" variant="danger" />`,
    notes: ['Badge text is automatically uppercased', 'Badge variant default is unchanged (orange) — additive, no breaking change', 'Tag and Badge are separate exports from the same module'],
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
      { name: 'legend', type: "'top' | 'bottom' | 'none'", desc: "Legend position. Default 'top' when >1 series." },
      { name: 'yDomain', type: '[number, number]', desc: 'Fixed y range; default auto (nice, includes 0).' },
      { name: 'strokeWidth', type: 'number', default: '2', desc: 'Line thickness.' },
      { name: 'fillOpacity', type: 'number', default: '0.15', desc: 'Area fill opacity.' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Draw-in animation on mount.' },
      { name: 'valueFormat', type: '(value: number) => string', desc: 'Format axis/tooltip numbers.' },
      { name: 'onPointClick', type: '(info) => void', desc: 'info: { category, categoryIndex, series, value }.' },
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
    notes: ['LineChart and AreaChart share an implementation (AreaChart = area default)', 'Default series palette starts at brand #FC4F00; override per series with color', 'data is aligned 1:1 with categories'],
  },
  {
    id: 'barchart',
    name: 'BarChart',
    category: 'Charts',
    description: 'Dependency-free SVG bar chart. Vertical/horizontal, grouped/stacked, grid, axes, hover tooltip, legend, grow-in animation. Responsive to container width.',
    props: [
      { name: 'series', type: 'ChartSeries[]', required: true, desc: 'Series: { name, data: number[], color? }, data aligned to categories.' },
      { name: 'categories', type: 'string[]', required: true, desc: 'Category labels.' },
      { name: 'height', type: 'number', default: '260', desc: 'Chart height in px.' },
      { name: 'width', type: 'number', desc: 'Explicit width; omit for responsive.' },
      { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Bar direction.' },
      { name: 'stacked', type: 'boolean', default: 'false', desc: 'Stack series instead of grouping.' },
      { name: 'showGrid', type: 'boolean', default: 'true', desc: 'Grid on the value axis.' },
      { name: 'showCategoryAxis / showValueAxis', type: 'boolean', default: 'true', desc: 'Axis labels.' },
      { name: 'showTooltip', type: 'boolean', default: 'true', desc: 'Hover tooltip.' },
      { name: 'showValues', type: 'boolean', default: 'false', desc: 'Value on top of bars (single series, non-stacked).' },
      { name: 'legend', type: "'top' | 'bottom' | 'none'", desc: "Legend position. Default 'top' when >1 series." },
      { name: 'valueDomain', type: '[number, number]', desc: 'Fixed value range; default auto (includes 0).' },
      { name: 'barRadius', type: 'number', default: '4', desc: 'Bar corner radius.' },
      { name: 'maxBarSize', type: 'number', desc: 'Max bar (group) thickness in px.' },
      { name: 'animate', type: 'boolean', default: 'true', desc: 'Grow-in animation.' },
      { name: 'valueFormat', type: '(value: number) => string', desc: 'Format numbers.' },
      { name: 'onBarClick', type: '(info) => void', desc: 'info: { category, categoryIndex, series, value }.' },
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
    description: 'Modal dialog with overlay, focus trap, and glass effect.',
    props: [
      { name: 'open', type: 'boolean', required: true, desc: 'Controls visibility.' },
      { name: 'onClose', type: '() => void', required: true, desc: 'Close callback.' },
      { name: 'title', type: 'string | ReactNode', desc: 'Header title.' },
      { name: 'titleSlot', type: 'ReactNode', desc: 'Alternative slot for custom header.' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Body content.' },
      { name: 'footer', type: 'ReactNode', desc: 'Footer content (buttons).' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl' | 'fullscreen'", default: "'md'", desc: 'Size preset. xl is large but not fullscreen (1080px / 90vh).' },
      { name: 'width', type: 'number | string', desc: 'Explicit width. Overrides size.' },
      { name: 'maxHeight', type: 'number | string', desc: 'Explicit max height of the card; body scrolls beyond it. Overrides size height.' },
      { name: 'zIndex', type: 'number', desc: 'Override overlay z-index (default reads CSS var --sm-ui-z-overlay, fallback 99998).' },
      { name: 'dismissable', type: 'boolean', default: 'true', desc: 'Allow closing via overlay/ESC/close button.' },
      { name: 'showHeaderDivider', type: 'boolean', default: 'true', desc: 'Show divider line under header.' },
      { name: 'closeOnOverlay', type: 'boolean', default: 'true', desc: 'Close on overlay click.' },
      { name: 'closeOnEscape', type: 'boolean', default: 'true', desc: 'Close on Escape key.' },
      { name: 'showClose', type: 'boolean', default: 'true', desc: 'Show close button (×).' },
    ],
    usage: `const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open</Button>
<Modal open={open} onClose={() => setOpen(false)} title="Confirm">
  <p>Are you sure?</p>
</Modal>`,
    notes: ['Renders via React portal to document.body', 'Includes focus trap and body scroll lock', 'Glass effect with backdrop-filter: blur(32px)'],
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
      { name: 'title', type: 'string', desc: 'Header title.' },
      { name: 'children', type: 'ReactNode', required: true, desc: 'Body content.' },
      { name: 'footer', type: 'ReactNode', desc: 'Footer content.' },
      { name: 'width', type: 'string | number', default: '400', desc: 'Panel width.' },
      { name: 'showClose', type: 'boolean', default: 'true', desc: 'Show close button.' },
      { name: 'closeOnOverlay', type: 'boolean', default: 'true', desc: 'Close on overlay click.' },
      { name: 'disableBodyPadding', type: 'boolean', default: 'false', desc: 'Remove the default body padding (20px 24px) for custom layouts.' },
      { name: 'bodyStyle', type: 'CSSProperties', desc: 'Inline styles for the scrollable body.' },
      { name: 'bodyClassName', type: 'string', desc: 'Class for the scrollable body.' },
      { name: 'zIndex', type: 'number', desc: 'Override overlay z-index (default reads CSS var --sm-ui-z-overlay, fallback 99998).' },
    ],
    usage: `<Drawer open={open} onClose={() => setOpen(false)} title="Details">
  <p>Drawer content</p>
</Drawer>

// Custom layout with no body padding (e.g. nav)
<Drawer open={open} onClose={close} disableBodyPadding>
  <nav>...</nav>
</Drawer>`,
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'Navigation',
    description: 'Breadcrumb navigation showing page hierarchy.',
    props: [
      { name: 'items', type: '{ label: string; href?: string }[]', required: true, desc: 'Navigation items.' },
      { name: 'separator', type: 'ReactNode', default: "'/'", desc: 'Separator between items.' },
    ],
    usage: `<Breadcrumb items={[
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Current' },
]} />`,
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
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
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
    description: 'Dropdown action menu with keyboard navigation.',
    props: [
      { name: 'trigger', type: 'ReactNode', required: true, desc: 'Trigger element.' },
      { name: 'items', type: 'DropdownMenuItem[]', required: true, desc: 'Menu items: { label (string | ReactNode), icon?, onClick?, disabled?, danger?, divider?, category?, shortcut?, keepOpenOnClick?, subItems? }.' },
      { name: 'position', type: "'bottom-left' | 'bottom-right'", default: "'bottom-left'", desc: 'Menu position.' },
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

// ReactNode label without onClick — passive custom content (no padding, no hover, no close)
// ReactNode label with onClick — clickable custom item (no padding, has hover, closes)`,
    notes: [
      'label accepts ReactNode for custom content',
      'ReactNode label without onClick: no padding, no hover, no close on click',
      'ReactNode label with onClick: no padding, has hover, closes on click',
      'category: string renders an uppercase section header to group items',
    ],
  },
  {
    id: 'link',
    name: 'Link',
    category: 'Navigation',
    description: 'Styled anchor link with icon support.',
    props: [
      { name: 'variant', type: "'default' | 'danger'", default: "'default'", desc: 'Color variant.' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon.' },
      { name: 'iconPosition', type: "'left' | 'right'", default: "'left'", desc: 'Icon position.' },
      { name: 'href', type: 'string', desc: 'URL.' },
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
    notes: ['Consumer handles all filtering logic', 'Results grouped by category automatically', 'Keyboard: arrows navigate, enter selects, escape closes', 'loading=true shows skeleton rows while fetching results'],
  },
  // ── Feedback ──────────────────────────────────────────────────────────
  {
    id: 'toast',
    name: 'Toast (useToast)',
    category: 'Feedback',
    description: 'Toast notifications with auto-dismiss and stack animation. Requires ToasterProvider.',
    props: [
      { name: 'variant', type: "'info' | 'success' | 'error'", default: "'info'", desc: 'Notification type.' },
      { name: 'title', type: 'string', required: true, desc: 'Notification title.' },
      { name: 'content', type: 'string', desc: 'Optional description.' },
      { name: 'icon', type: 'ReactNode', desc: 'Custom icon.' },
      { name: 'duration', type: 'number', default: '4000', desc: 'Auto-dismiss in ms (0 = permanent).' },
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
    notes: ['ToasterProvider must wrap the app', 'toast() returns an ID for manual dismiss', 'duration prop on ToasterProvider sets global default'],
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
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable input.' },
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
    description: 'Progress indicator as bar or circle. Supports variants, thresholds, and indeterminate mode.',
    props: [
      { name: 'value', type: 'number', required: true, desc: 'Value 0-max.' },
      { name: 'max', type: 'number', default: '100', desc: 'Maximum value.' },
      { name: 'size', type: "'xs' | 'sm' | 'md'", default: "'md'", desc: 'Size (ProgressBar).' },
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'danger'", default: "'default'", desc: 'Color variant.' },
      { name: 'color', type: 'string', default: "'#E8612D'", desc: 'Bar/circle color (overrides variant).' },
      { name: 'showValue', type: 'boolean', default: 'false', desc: 'Show percentage.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'striped', type: 'boolean', default: 'false', desc: 'Striped effect (ProgressBar).' },
      { name: 'animated', type: 'boolean', default: 'false', desc: 'Animate stripes (ProgressBar).' },
      { name: 'thresholds', type: 'Array<{ value, variant }>', desc: 'Auto-switch variant based on value thresholds.' },
      { name: 'indeterminate', type: 'boolean', default: 'false', desc: 'Infinite animation without specific value (ProgressBar).' },
      { name: 'valueLabel', type: 'string | ((value) => string)', desc: 'Custom center label (ProgressCircle).' },
      { name: 'thickness', type: 'number', desc: 'Circle stroke thickness (ProgressCircle).' },
    ],
    usage: `<ProgressBar value={65} showValue label="Upload" />
<ProgressBar indeterminate label="Loading..." />
<ProgressBar value={80} thresholds={[{value:30,variant:'danger'},{value:60,variant:'warning'},{value:100,variant:'success'}]} />
<ProgressCircle value={75} showValue />`,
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
      { name: 'renderItem', type: '(item, dragProps) => ReactNode', desc: 'Custom render with drag handle props.' },
      { name: 'allowNesting', type: 'boolean', default: 'false', desc: 'Enable tree mode.' },
      { name: 'maxDepth', type: 'number', default: '3', desc: 'Max nesting depth.' },
      { name: 'dragMode', type: "'full' | 'handle'", default: "'full'", desc: 'Full card or handle-only drag.' },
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
    notes: ['renderItem receives handleProps for custom drag handle placement', 'allowNesting enables tree mode — drag to center of card to nest', 'Collapsed nodes auto-expand on hover during drag'],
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
      { name: 'minSizes', type: 'number[]', desc: 'Minimum panel sizes in percent.' },
      { name: 'maxSizes', type: 'number[]', desc: 'Maximum panel sizes in percent.' },
      { name: 'onResize', type: '(sizes: number[]) => void', desc: 'Callback when panel sizes change.' },
      { name: 'persistKey', type: 'string', desc: 'localStorage key for size persistence.' },
      { name: 'dividerSize', type: 'number', default: '4', desc: 'Divider width in px.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable resizing.' },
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
    description: 'Numeric input with +/- buttons, min/max clamping, step, prefix/suffix. Compact variant with stacked chevrons.',
    props: [
      { name: 'value', type: 'number', required: true, desc: 'Current value.' },
      { name: 'onChange', type: '(value: number) => void', required: true, desc: 'Change callback.' },
      { name: 'variant', type: "'default' | 'compact'", default: "'default'", desc: 'Default: side buttons. Compact: stacked chevrons on right.' },
      { name: 'min', type: 'number', desc: 'Minimum value.' },
      { name: 'max', type: 'number', desc: 'Maximum value.' },
      { name: 'step', type: 'number', default: '1', desc: 'Increment/decrement step.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'prefix', type: 'string', desc: 'Text before value (e.g. "$").' },
      { name: 'suffix', type: 'string', desc: 'Text after value (e.g. "kg").' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable input.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'fullWidth', type: 'boolean', default: 'false', desc: 'Stretch to full container width (parity with Input/Button).' },
    ],
    usage: `<NumberInput value={qty} onChange={setQty} min={0} max={100} label="Množství" />
<NumberInput variant="compact" value={count} onChange={setCount} suffix="ks" />
<NumberInput value={qty} onChange={setQty} fullWidth />`,
    notes: ['Hold +/- button for continuous increment', 'Value is clamped to min/max on change'],
  },
  {
    id: 'combobox',
    name: 'Combobox',
    category: 'Forms',
    description: 'Input with autocomplete dropdown. Type to filter, select from options or enter custom values.',
    props: [
      { name: 'options', type: '{ value: string; label?: string }[]', required: true, desc: 'Available options.' },
      { name: 'value', type: 'string | string[]', required: true, desc: 'Current value. string[] when multiple.' },
      { name: 'onChange', type: '(value: any) => void', required: true, desc: 'Change callback. Returns string[] when multiple.' },
      { name: 'multiple', type: 'boolean', default: 'false', desc: 'Allow selecting multiple options (renders tags).' },
      { name: 'clearable', type: 'boolean', default: 'false', desc: 'Show clear button to reset selection.' },
      { name: 'onInputChange', type: '(input: string) => void', desc: 'Callback for input text changes (for async filtering).' },
      { name: 'onCreate', type: '(value: string) => void', desc: 'Called when Enter pressed with custom value (allowCustom only).' },
      { name: 'renderOption', type: '(option, highlighted) => ReactNode', desc: 'Custom option rendering.' },
      { name: 'notFoundContent', type: 'ReactNode', desc: 'Custom "no results" content.' },
      { name: 'footer', type: 'ReactNode | ((close) => ReactNode)', desc: 'Content below options. Function receives close() to dismiss dropdown.' },
      { name: 'onOpenChange', type: '(open: boolean) => void', desc: 'Called when dropdown opens/closes.' },
      { name: 'onSelect', type: '(value, option) => void', desc: 'Called when an option is selected.' },
      { name: 'onDeselect', type: '(value, option) => void', desc: 'Called when an option is deselected (multiple).' },
      { name: 'onClear', type: '() => void', desc: 'Called when selection is cleared.' },
      { name: 'onFocus', type: '(event) => void', desc: 'Called on focus.' },
      { name: 'onBlur', type: '(event) => void', desc: 'Called on blur.' },
      { name: 'allowCustom', type: 'boolean', default: 'false', desc: 'Allow typing arbitrary values.' },
      { name: 'placeholder', type: 'string', desc: 'Placeholder text.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'error', type: 'boolean | string', desc: 'Error state.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable input.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show loading spinner.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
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
/>`,
  },
  {
    id: 'colorpicker',
    name: 'ColorPicker',
    category: 'Forms',
    description: 'Color picker with swatch, hex input, and preset color palette.',
    props: [
      { name: 'value', type: 'string', required: true, desc: 'Current hex color.' },
      { name: 'onChange', type: '(color: string) => void', required: true, desc: 'Change callback.' },
      { name: 'presets', type: 'string[]', desc: 'Preset color palette.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable picker.' },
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
      { name: 'onChange', type: '(value: number) => void', desc: 'Change callback.' },
      { name: 'max', type: 'number', default: '5', desc: 'Maximum stars.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'readOnly', type: 'boolean', default: 'false', desc: 'Display only, no interaction.' },
      { name: 'label', type: 'string', desc: 'Label text.' },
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
      { name: 'events', type: 'CalendarEvent[]', desc: 'Events: { date, endDate?, title, color?, textColor?, emoji? }.' },
      { name: 'onEventClick', type: '(event: CalendarEvent) => void', desc: 'Event click callback (fullSize).' },
      { name: 'firstDay', type: '0 | 1', default: '1', desc: 'First day of week (0=Sun, 1=Mon).' },
      { name: 'locale', type: "'cs' | 'en'", default: "'cs'", desc: 'Language for labels.' },
      { name: 'maxEventsPerDay', type: 'number', default: '3', desc: 'Max visible events per cell (fullSize).' },
      { name: 'initialDate', type: 'Date', desc: 'Initial navigation date.' },
      { name: 'minDate', type: 'Date', desc: 'Minimum selectable date.' },
      { name: 'maxDate', type: 'Date', desc: 'Maximum selectable date.' },
    ],
    usage: `// Compact
<Calendar value={date} onChange={setDate} events={events} />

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
    description: 'Vertical or horizontal timeline with dots/icons and connecting line.',
    props: [
      { name: 'items', type: 'TimelineItem[]', required: true, desc: 'Items: { title, description?, date?, icon?, color? }.' },
      { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", desc: 'Timeline orientation.' },
    ],
    usage: `<Timeline items={[
  { title: 'Created', date: '10:00', description: 'Order placed.' },
  { title: 'Shipped', date: '14:30', color: '#00A205' },
  { title: 'Delivered', date: '18:45' },
]} />`,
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
      { name: 'columns', type: 'DataGridColumn[]', required: true, desc: 'Column defs with optional align, minWidth.' },
      { name: 'data', type: 'any[]', required: true, desc: 'Row data.' },
      { name: 'selectable', type: 'boolean', default: 'false', desc: 'Show row checkboxes.' },
      { name: 'onSelectionChange', type: '(ids: string[]) => void', desc: 'Selection change callback.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton rows.' },
      { name: 'stickyHeader', type: 'boolean', default: 'false', desc: 'Sticky table header.' },
      { name: 'rowKey', type: 'string', default: "'id'", desc: 'Key for row identification.' },
      { name: 'onRowClick', type: '(row: any) => void', desc: 'Row click callback.' },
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
      { name: 'columns', type: 'MobileDataCardColumn[]', required: true, desc: 'Column defs: { key, header, render?, hidden?, primary?, sortable? }.' },
      { name: 'data', type: 'any[]', required: true, desc: 'Row data.' },
      { name: 'primaryKey', type: 'string', desc: 'Key for card title. Alternative to primary on column.' },
      { name: 'rowKey', type: 'string', default: "'id'", desc: 'Row identifier key.' },
      { name: 'selectable', type: 'boolean', default: 'false', desc: 'Enable card checkboxes.' },
      { name: 'selectedIds', type: 'string[]', desc: 'Controlled selected IDs.' },
      { name: 'onSelectionChange', type: '(ids: string[]) => void', desc: 'Selection change callback.' },
      { name: 'onCardClick', type: '(row: any) => void', desc: 'Card click callback.' },
      { name: 'onSort', type: '(key, dir) => void', desc: 'Sort callback.' },
      { name: 'sortKey', type: 'string', desc: 'Active sort column.' },
      { name: 'sortDirection', type: "'asc' | 'desc'", desc: 'Sort direction.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Show skeleton cards.' },
      { name: 'cardActions', type: '(row, index) => ReactNode', desc: 'Render action buttons in card footer.' },
      { name: 'emptyText', type: 'string', default: "'Žádná data'", desc: 'Empty state text.' },
      { name: 'gap', type: 'number', default: '12', desc: 'Gap between cards in px.' },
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
    ],
    usage: `<StatusBadge status="online" label="Online" pulse />
<StatusBadge status="custom" color="#8B5CF6" label="In review" />`,
  },
  {
    id: 'appsidebar',
    name: 'AppSidebar',
    category: 'Navigation',
    description: 'Collapsible application sidebar with glass effect. No built-in toggle — consumer provides their own.',
    props: [
      { name: 'children', type: 'ReactNode', required: true, desc: 'Sidebar content (nav items).' },
      { name: 'collapsed', type: 'boolean', default: 'false', desc: 'Collapsed state.' },
      { name: 'onCollapse', type: '(collapsed: boolean) => void', desc: 'Collapse change callback.' },
      { name: 'width', type: 'number', default: '260', desc: 'Expanded width in px.' },
      { name: 'collapsedWidth', type: 'number', default: '64', desc: 'Collapsed width in px.' },
    ],
    usage: `<AppSidebar collapsed={collapsed} onCollapse={setCollapsed}>
  <nav>...</nav>
</AppSidebar>`,
    notes: ['No built-in collapse button — add your own', 'Icons center horizontally when collapsed'],
  },
  {
    id: 'sidebaritem',
    name: 'SidebarItem',
    category: 'Navigation',
    description: 'Navigation item for AppSidebar with icon, hover effect, active state, and collapsible children.',
    props: [
      { name: 'label', type: 'string', required: true, desc: 'Item text label.' },
      { name: 'icon', type: 'ReactNode', desc: 'Icon before text.' },
      { name: 'active', type: 'boolean', default: 'false', desc: 'Active (selected) state.' },
      { name: 'defaultExpanded', type: 'boolean', default: 'false', desc: 'Default expanded state (uncontrolled).' },
      { name: 'expanded', type: 'boolean', desc: 'Controlled expanded state.' },
      { name: 'onExpandedChange', type: '(expanded: boolean) => void', desc: 'Expand change callback.' },
      { name: 'onClick', type: '() => void', desc: 'Click callback.' },
      { name: 'children', type: 'ReactNode', desc: 'Nested SidebarItem components. Enables collapsible mode.' },
      { name: 'collapsed', type: 'boolean', default: 'false', desc: 'Collapsed sidebar mode (icon only).' },
      { name: 'disabled', type: 'boolean', default: 'false', desc: 'Disable interaction.' },
    ],
    usage: `<SidebarItem label="Dashboard" icon={<HouseIcon size={18} />} active onClick={...} />

<SidebarItem label="Settings" icon={<GearIcon size={18} />} defaultExpanded>
  <SidebarItem label="General" onClick={...} />
  <SidebarItem label="Security" onClick={...} />
</SidebarItem>`,
    notes: ['Nest SidebarItem inside SidebarItem for collapsible groups', 'collapsed prop shows icon-only mode (for collapsed AppSidebar)', 'Children animate open/close with max-height transition'],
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
    ],
    usage: `<Navbar logo={<Logo />} actions={<Button>Login</Button>}>
  <a href="/">Home</a>
  <a href="/about">About</a>
</Navbar>`,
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
      { name: 'placeholder', type: 'string', desc: 'Search placeholder.' },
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
    ],
    usage: `<Sheet open={open} onClose={() => setOpen(false)} side="bottom" title="Filters">
  <FilterForm />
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
      { name: 'description', type: 'string', desc: 'Description text.' },
      { name: 'confirmLabel', type: 'string', default: "'Potvrdit'", desc: 'Confirm button text.' },
      { name: 'cancelLabel', type: 'string', default: "'Zrušit'", desc: 'Cancel button text.' },
      { name: 'variant', type: "'default' | 'danger'", default: "'default'", desc: 'Danger variant: red confirm button.' },
      { name: 'loading', type: 'boolean', default: 'false', desc: 'Loading state on confirm button.' },
    ],
    usage: `<ConfirmDialog
  open={open}
  onConfirm={handleDelete}
  onCancel={() => setOpen(false)}
  title="Smazat položku?"
  description="Tato akce je nevratná."
  variant="danger"
  confirmLabel="Smazat"
/>`,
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
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", desc: 'Size preset.' },
      { name: 'onCopy', type: '() => void', desc: 'Callback after successful copy (e.g. show toast).' },
    ],
    usage: `<CopyButton text="npm install @smworks-cz/ui-kit" onCopy={() => toast({ title: 'Copied!' })} />`,
    notes: ['2-second success state with check icon', 'Clipboard API with execCommand fallback', 'onCopy callback for custom feedback (e.g. toast)'],
  },
];

// ── Hooks ────────────────────────────────────────────────────────────────

const hooks = [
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
      'Reads data-theme attribute from <html> or <body>',
      'Falls back to prefers-color-scheme media query',
      'Default: "light"',
      'Uses MutationObserver + matchMedia listener for reactivity',
    ],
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
    notes: ['Must be called inside <ConfirmProvider>', 'Resolves true on confirm, false on cancel/overlay/ESC', 'ConfirmOptions: { title, description?, confirmLabel?, cancelLabel?, variant? }', 'Declarative <ConfirmDialog> remains available for controlled usage'],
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
all += `Theme: Set \`data-theme="dark"\` or \`data-theme="light"\` on \`<body>\`. Use \`useTheme()\` hook to read.\n\n`;
all += `Icons: Use \`@phosphor-icons/react\` with Icon suffix (e.g. \`PlusIcon\`, \`XIcon\`).\n\n`;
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
