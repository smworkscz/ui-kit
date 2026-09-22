---
category: Data Display
---

# Card

Content card for grouping related information.

**Import:** `import { Card } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `title` | `ReactNode` | — |  | Card heading. |
| `subtitle` | `ReactNode` | — |  | Secondary subheading. |
| `headerActions` | `ReactNode` | — |  | Actions on the right of the title row (link, button, badge). Keeps the kit title typography and header padding. |
| `header` | `ReactNode` | — |  | Custom header replacing title/subtitle/headerActions; rendered without padding. |
| `footer` | `ReactNode` | — |  | Footer content (separated by divider). |
| `children` | `ReactNode` | — |  | Card body. |
| `hoverable` | `boolean` | false |  | Lift on hover. |
| `bordered` | `boolean` | true |  | Show border. |
| `padding` | `'none' | 'sm' | 'md' | 'lg'` | 'md' |  | Spacing of body and footer. The header keeps md padding (and gets a divider) when padding is none. |
| `...rest` | `HTMLAttributes<div>` | — |  | onClick, data-*, aria-* pass through to the root. |

## Usage

```tsx
<Card title="Project" subtitle="Details" footer={<Button>Save</Button>}>
  <p>Card body content</p>
</Card>

// Title + action, flush table
<Card title="Recent changes" headerActions={<Link href="/log">All</Link>} padding="none">
  <Table bordered={false} columns={cols} data={rows} />
</Card>
```
