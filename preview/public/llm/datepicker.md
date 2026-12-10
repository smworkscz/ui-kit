---
category: Forms
---

# DatePicker

Date picker with calendar popup. Supports single and range mode with optional time selection, presets, and disabled dates.

**Import:** `import { DatePicker } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `mode` | `'single' | 'range'` | 'single' |  | Selection mode. |
| `showTime` | `boolean` | false |  | Add time selection (hours 0-23, minutes 0-59; type freely or use arrow keys). |
| `open` | `boolean` | — |  | Controlled open state of the calendar popover. When set, parent controls open via onOpenChange. |
| `defaultOpen` | `boolean` | false |  | Initial open state for uncontrolled usage. |
| `onOpenChange` | `(open: boolean) => void` | — |  | Called when the popover requests open/close. |
| `value` | `Date | null (mode single) | [Date | null, Date | null] (mode range)` | — |  | Current value; typed by mode (props are a discriminated union on mode). |
| `onChange` | `(value: Date | null) => void (single) | (value: [Date | null, Date | null]) => void (range)` | — |  | Change callback, typed by mode. In range mode the end is null while the selection is in progress. |
| `label` | `string` | — |  | Label text. |
| `required` | `boolean` | — |  | Shows a required asterisk on the label. |
| `helperText` | `string` | — |  | Helper text below the field (hidden while an error message is shown). |
| `loading` | `boolean` | false |  | Shows a spinner and makes the field non-interactive. |
| `fullWidth` | `boolean` | false |  | Stretches to the container width. |
| `firstDayOfWeek` | `number` | 1 |  | First day of the week (ISO: 1 = Monday). |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable interaction. |
| `clearable` | `boolean` | false |  | Shows a clear button (resets to null; in range mode to [null, null]). |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size preset (height 28 / 32 / 36 / 40px). |
| `minDate` | `Date` | — |  | Minimum allowed date. |
| `maxDate` | `Date` | — |  | Maximum allowed date. |
| `presets` | `Array<{ label: string; value: Date | [Date, Date] }>` | — |  | Quick-select date presets shown in the calendar. |
| `presetsLabel` | `string` | 'Rychlý výběr' |  | Header text for presets section. |
| `disabledDates` | `(date: Date) => boolean` | — |  | Function to disable specific dates in the calendar. |
| `placeholder` | `string` | — |  | Placeholder text (default derived from mode / showTime). |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root wrapper. |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | data-*, aria-* and other div attributes pass through to the root wrapper. |

## Usage

```tsx
<DatePicker label="Date" value={date} onChange={setDate} />
<DatePicker mode="range" value={[start, end]} onChange={setRange} />
<DatePicker showTime label="Date & Time" />
```

## Notes

- Popover has a fixed width per size (does not stretch to the trigger)
- Registered in the overlay stack: works inside Modal / Popover, Escape closes only the calendar
