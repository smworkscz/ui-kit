---
category: Data Display
---

# Tabs / Tab / TabPanel

Tabbed content switcher with underline and pills variants.

**Import:** `import { Tabs } from '@smworks-cz/ui-kit'`

## Props

| Prop | Type | Default | Required | Description |
|------|------|---------|----------|-------------|
| `value` | `V` | — | Yes | Active tab value (Tabs). Tabs is generic (V extends string): value / onChange are typed to your union of literals. |
| `onChange` | `(value: V) => void` | — | Yes | Tab change callback (Tabs). |
| `variant` | `'underline' | 'pills'` | 'underline' |  | Tab style (Tabs). |
| `size` | `'xs' | 'sm' | 'md' | 'lg'` | 'md' |  | Size (Tabs); tab height 28 / 32 / 36 / 40px. |
| `fullWidth` | `boolean` | false |  | Stretch tabs (Tabs). |
| `...rest` | `HTMLAttributes<HTMLDivElement>` | — |  | aria-*, data-*, id and other div attributes pass through to the Tabs root. |
| `Tab: value, label, disabled?, icon?` | `string, string, boolean, ReactNode` | — |  | Tab props: unique value, text label, disabled flag, icon before the label. |
| `TabPanel: value, children` | `string, ReactNode` | — |  | Panel shown while its value equals the active tab. |

## Usage

```tsx
<Tabs value={tab} onChange={setTab}>
  <Tab value="general" label="General" />
  <Tab value="settings" label="Settings" />
  <TabPanel value="general">General content</TabPanel>
  <TabPanel value="settings">Settings content</TabPanel>
</Tabs>
```
