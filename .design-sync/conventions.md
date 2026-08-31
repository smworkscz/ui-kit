# Building with SMWORKS UI KIT

## Setup

Most components need no wrapper. Two hooks do:

- `useToast()` requires an ancestor `<ToasterProvider>`
- `useConfirm()` requires an ancestor `<ConfirmProvider>`

Theme is an attribute, not a provider. Set `data-theme="dark"` or `data-theme="light"` on
`<body>` (or `<html>`); `useTheme()` reads it via MutationObserver and falls back to
`prefers-color-scheme`, defaulting to light. Every component reads the theme itself, so
switching that one attribute re-themes the whole tree.

```jsx
<ToasterProvider>
  <YourApp />
</ToasterProvider>
```

## Styling idiom: no CSS classes

This kit has **no utility-class vocabulary and no class-name API**. Do not write
`bg-surface`, `text-body`, or any other class and expect it to resolve — nothing will.
Components style themselves internally from inline design-token objects. You style your
own layout glue with **inline styles**, which is exactly what this repo's own examples do.

Every component accepts `style` and `className` for escape-hatch tweaks only.

Brand values to use in your own glue:

| Purpose | Value |
|---|---|
| Primary / accent | `#FC4F00` (hover `#FF6D2A`) |
| Error, danger | `#EF3838` |
| Success | `#00A205` |
| Background | `#ffffff` light, `#1a1a1a` dark |
| Text | `#1a1a1a` light, `#eaeaea` dark; muted `#999999` / `#888888` |
| Border | `rgba(0,0,0,0.08)` light, `rgba(255,255,255,0.1)` dark |
| Body font | `'Zalando Sans', sans-serif` |
| Heading / label font | `'Zalando Sans Expanded', sans-serif` |
| Radius | 8px inputs and buttons, 12px cards and dropdowns, 16px modals |
| Motion | `180ms cubic-bezier(0.16, 1, 0.3, 1)` |
| Glass overlay | `backdrop-filter: blur(20px)` over a semi-transparent surface |

Both fonts are already applied globally by the bundled `styles.css` (body and `h1`-`h6`),
so plain text inherits the brand typography without extra work.

Overlay stacking is CSS-variable driven, so you can renest it globally:
`--sm-ui-z-overlay` (default 99998, backdrops) and `--sm-ui-z-popover` (default 99999,
floating elements). `Modal` and `Drawer` also take a per-instance `zIndex`.

Icons come from `@phosphor-icons/react` at a default size of `16`.

## API traps that will cost you a render

These are non-obvious and each one fails quietly:

- **`Tabs` picks its children by `displayName`.** Wrapping a `Tab` or `TabPanel` in a
  `<div>` makes it silently vanish. `Tabs` is fully controlled: `value` + `onChange`.
- **`Button` has no `ghost` variant** — only `primary | secondary | outline | danger |
  danger-outline`. `ghost` belongs to `IconButton`. `secondary` is borderless.
- **`Select` has no `fullWidth`** (Input, Textarea, NumberInput and SegmentedControl have
  it). Use `style={{ width: '100%' }}`.
- **`clearable` X buttons and character counters read the controlled `value` prop.** With
  `defaultValue` the X never appears and the counter reads 0.
- **`RadioGroup` takes `options: RadioGroupOption[]`, not `Radio` children.**
- **`Badge` vs `StatusBadge`**: Badge is a semantic label pill (`label` + `variant`);
  StatusBadge is a presence dot (`status: online | offline | away | busy`).
- **`AppSidebar` is `height: 100%`** — give it a fixed-height flex parent or it collapses.
- **`Link` is `display: inline-flex`** with its own padding: an action trigger, not a prose
  link. Don't embed it mid-sentence.

## Where the truth is

Read the per-component `<Name>.prompt.md` (props, usage, notes) and `<Name>.d.ts` (the
exact contract) before using a component — they are generated from the shipped types, so
they never lag the code. `guidelines/preview/DESIGN_SYSTEM.md` carries the full token reference.

## Idiomatic example

```jsx
<Card style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 20 }}>
  <h2 style={{ fontFamily: "'Zalando Sans Expanded', sans-serif", fontSize: 18 }}>
    Objednávky
  </h2>
  <Table
    columns={[
      { key: 'name', header: 'Název', sortable: true },
      { key: 'status', header: 'Stav', render: (v) => <Badge label={v} variant="success" /> },
    ]}
    data={rows}
  />
  <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
    <Button variant="secondary">Zrušit</Button>
    <Button icon={<Plus size={16} weight="bold" />}>Přidat</Button>
  </div>
</Card>
```
