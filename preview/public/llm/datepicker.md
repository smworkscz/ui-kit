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
| `value` | `Date | null | [Date, Date]` | — |  | Current value. |
| `onChange` | `(value: any) => void` | — |  | Change callback. |
| `label` | `string` | — |  | Label text. |
| `error` | `boolean | string` | — |  | Error state. |
| `disabled` | `boolean` | false |  | Disable interaction. |
| `clearable` | `boolean` | false |  | Clear button. |
| `size` | `'sm' | 'md' | 'lg'` | 'md' |  | Size preset. |
| `minDate` | `Date` | — |  | Minimum allowed date. |
| `maxDate` | `Date` | — |  | Maximum allowed date. |
| `presets` | `Array<{ label, value }>` | — |  | Quick-select date presets shown in the calendar. |
| `presetsLabel` | `string` | 'Rychlý výběr' |  | Header text for presets section. |
| `disabledDates` | `(date: Date) => boolean` | — |  | Function to disable specific dates in the calendar. |
| `placeholder` | `string` | — |  | Placeholder text (default derived from mode / showTime). |

## Usage

```tsx
<DatePicker label="Date" value={date} onChange={setDate} />
<DatePicker mode="range" value={[start, end]} onChange={setRange} />
<DatePicker showTime label="Date & Time" />
```

## Notes

- Popover has a fixed width per size (does not stretch to the trigger)
- Registered in the overlay stack: works inside Modal / Popover, Escape closes only the calendar
