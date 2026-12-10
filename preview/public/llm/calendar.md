---
category: Data Display
---

# Calendar

Calendar with compact (date-picker with event dots) and full-size (month grid with spanning event bars) modes.

**Import:** `import { Calendar } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `Date | null` | — |  | Selected date. |
| `onChange` | `(date: Date) => void` | — |  | Date select callback. |
| `view` | `'month' | 'week'` | 'month' |  | Calendar view (compact mode only). |
| `fullSize` | `boolean` | false |  | Full-size mode with event bars instead of dots. |
| `events` | `CalendarEvent[]` | — |  | Events: { id?, date, endDate?, title, color? (default #FC4F00), textColor? (default #ffffff), emoji?, tooltip?: ReactNode }. |
| `onEventClick` | `(event: CalendarEvent) => void` | — |  | Event click callback (fullSize). |
| `firstDay` | `0 | 1` | 1 |  | First day of week (0=Sun, 1=Mon). |
| `locale` | `'cs' | 'en'` | 'cs' |  | Language for labels. |
| `maxEventsPerDay` | `number` | 3 |  | Max visible events per cell (fullSize). |
| `showHeader` | `boolean` | true |  | Show the navigation header (month + arrows). |
| `onNavigate` | `(date: Date) => void` | — |  | Called when the displayed month / week changes; receives the first day of the displayed period. |
| `initialDate` | `Date` | new Date() |  | Initial navigation date (uncontrolled). |
| `minDate` | `Date` | — |  | Minimum selectable date. |
| `maxDate` | `Date` | — |  | Maximum selectable date. |
| `size` | `'sm' | 'md'` | 'md' |  | Compact calendar size: sm = 28px cells (popovers, narrow columns), md = 36px. |
| `style / className` | `CSSProperties / string` | — |  | Applied to the root element. |

## Usage

```tsx
// Compact
<Calendar value={date} onChange={setDate} events={events} />
<Calendar size="sm" value={date} onChange={setDate} />

// Full-size with event bars
<Calendar fullSize events={events} onEventClick={(ev) => console.log(ev)} />
```

## Notes

- fullSize shows colored bars that span multiple days via endDate
- Compact mode shows event dots (original behavior)
- Multi-day events span across columns in full-size mode
- Events beyond maxEventsPerDay show "+N" indicator
