# design-sync notes — @smworks-cz/ui-kit

Repo-specific gotchas for future syncs. Read this before re-running.

## Environment

- **Chromium needs a local lib shim.** The machine has `chromium_headless_shell-1200`
  cached but lacks `libnspr4`, `libnss3`, `libnssutil3`, `libasound2`, and there is no
  passwordless sudo. Fix without root:
  `apt-get download libnss3 libnspr4 libasound2 libasound2-data` then `dpkg -x` each into
  `.design-sync/.cache/chromium-libs/`, and export
  `LD_LIBRARY_PATH=<repo>/.design-sync/.cache/chromium-libs/usr/lib/x86_64-linux-gnu`
  before any validate/capture run.
- **Two playwright versions coexist.** The repo pins `playwright` 1.59.1 (chromium rev
  1217, NOT cached); `.ds-sync/` pins 1.57.0 (rev 1200, cached). Converter scripts resolve
  playwright from `.ds-sync/`, so they work. Any ad-hoc `node -e` probe must run with cwd
  inside `.ds-sync/`, or it picks up the repo's 1.59.1 and fails with
  `Executable doesn't exist ... chromium_headless_shell-1217`.
- **Always `cd` to the repo root explicitly in each shell command.** The shell cwd drifts
  between calls in this setup. A run from the wrong cwd makes `ds-bundle/` and
  `.design-sync/` look like they vanished; nothing is actually deleted.
- `preview-rebuild.mjs` takes ~2 minutes for 13 components. The default 120s Bash timeout
  kills it — pass a longer timeout.
- **A color-emoji font is required for capture.** `PhoneInput` renders country flags as
  emoji; with no emoji face installed every flag is a tofu box. The machine had none. Fix
  without root: `apt-get download fonts-noto-color-emoji`, `dpkg -x` it, copy the .ttf into
  `~/.local/share/fonts/`, `fc-cache -f`. This is a capture-environment fix only - the font
  is deliberately NOT shipped via `extraFonts` (it is ~10MB, and real browsers supply their
  own emoji face).
- **The capture browser's clock is not the host clock.** `package-capture.mjs` pins
  `new Date()` to 2024-05-15. Calendar sheets read "Kveten 2024" regardless of the host
  date. Anything date-derived in a preview is not reproducible against the host date; use
  `initialDate` when a fixed month matters.
- Node 22.16.0, yarn 1.22.22 (`yarn install --frozen-lockfile`, not `--immutable`).

## Config decisions

- `cssEntry: .design-sync/base.css` — **load-bearing, do not drop.** The kit is pure
  CSS-in-JS (inline `tokens` objects per component), so it ships no stylesheet and
  `_ds_bundle.css` would be an empty runtime stub. Without base.css, `<body>` has no
  `font-family` and every design built with this kit renders page-level text in the
  browser default serif (verified: computed font was "Times New Roman"). base.css carries
  the `body`/`h1-h6` font defaults and the global `::placeholder` rule the kit expects its
  host app to provide. After it: body -> `Zalando Sans`, headings -> `Zalando Sans Expanded`.
- `extraFonts: src/fonts/fonts.css` — ships 15 Zalando TTFs. These are NOT in the published
  npm `dist/` (tsup only bundles `src/index.ts`, `files: ["dist"]`), so the design bundle is
  better provisioned than the npm package.
- `docsDir: preview/public/llm` — 71 components bind their real doc automatically.
- **Grouping comes from `category:` frontmatter.** `scripts/generate-llm-docs.mjs` was
  changed (this sync) to emit that frontmatter per component file; it already carried
  `category` in its `components` array. Frontmatter is per-file only, never in `all.md`.
  Re-run `yarn generate:llm-docs` after touching that script. Groups: Forms 25,
  Data Display 24, Navigation 14, Feedback 11, Charts 6, Utility 6.
- `docsMap` stubs in `.design-sync/docs-stubs/` cover the 15 exported sub-components with
  no doc page (Badge, AreaChart, DonutChart, RadioGroup, TabPanel, ...). The stub supplies
  only `category:`; the props body is still synthesized from the `.d.ts`.
- `overrides`: `cardMode: "single"` + `primaryStory: "Default"` for the nine overlay
  components (Modal, Drawer, Sheet, Spotlight, CommandMenu, ConfirmDialog, DropdownMenu,
  Popover, Tooltip). All configured viewports verified sufficient.

## Preview harness behaviors (learned the hard way)

- **`position: fixed` is trapped inside the story cell.** `emit.mjs` puts
  `transform: translateZ(0)` on `.ds-cell` and `.ds-single`, making them the containing
  block for fixed descendants. Portal overlays (-> `document.body`) are unaffected, but
  `ToasterProvider` renders its stack inline with `position: fixed`, so toasts anchored
  bottom-right land beside the card. Fix: give the provider's child a screen-sized frame
  (`minHeight: 620`). Any inline-fixed component needs the same.
- **Components with no controlled `open` prop** (`Popover`, `Tooltip`, `DropdownMenu`) are
  opened in previews by dispatching a real bubbling `MouseEvent` at the trigger from a
  `useEffect`. That is the component's real code path, not a lookalike. Safe because the
  outside-click handlers listen on `mousedown` only.
- Toasts raised in a preview must pass `duration: 0` — the 4000ms default auto-dismiss can
  empty the card before the screenshot.
- Cards render light-theme on white with no `data-theme`, so `useTheme()` falls back to
  light. Correct and consistent — do not add a theme wrapper.
- `useToast` / `useConfirm` are importable in previews from `'@smworks-cz/ui-kit'` even
  though they are not in `manifest.exported`.

## Component API traps (verified against the shipped .d.ts)

These bit real authoring passes. They belong in `conventions.md` too, because the design
agent will hit every one of them.

- **`Tabs` selects children by `child.type.displayName`** (`'Tab'` / `'TabPanel'`).
  Wrapping a `Tab` or `TabPanel` in any element makes it silently disappear. `Tabs` is
  fully controlled — `value` + `onChange` both required.
- **`Button` has no `ghost` variant** — only `primary | secondary | outline | danger |
  danger-outline`. `ghost` belongs to `IconButton`. `Button variant="secondary"` is
  borderless/transparent.
- **`Select` has no `fullWidth`** (unlike Input/Textarea/NumberInput/SegmentedControl).
  Use `style={{ width: '100%' }}`.
- **`clearable` and character counters read the controlled `value` prop.** `Input.clearable`
  shows its X only when `value` is non-empty; `Textarea`'s `maxLength` counter derives from
  `value`. `defaultValue` does not count. `Input.passwordToggle` suppresses the clear button.
- **`RadioGroup` takes `options: RadioGroupOption[]`, not `Radio` children.** `Radio` itself
  is standalone. Same file-layout surprise for `InputGroup` (in `Input.tsx`) and
  `CheckboxGroup` (in `Checkbox.tsx`); `Badge` and `TagItem` live in `Tag.tsx`.
- **`Badge` vs `StatusBadge`**: Badge is a semantic label pill (`label` + `variant`);
  StatusBadge is a presence dot (`status: online|offline|away|busy`). Not interchangeable.
- **`AppSidebar` is `height: 100%`** — it collapses without a fixed-height flex parent, and
  its content div has no `gap`, so items need an explicit flex-column wrapper.
- **`Link` is `display: inline-flex`** with its own padding — an action trigger, not a prose
  link. Embedding it mid-sentence produces visible gaps around punctuation. Its default
  variant is `#1a1a1a` at rest and only turns brand orange on hover.
- `Switch` and `Rating` have no `error` prop, unlike Checkbox/Radio/Input.
- `Spotlight` / `CommandMenu` cap at `maxHeight: 60vh` (372px at the 620px overlay
  viewport) — beyond ~5 rows + 2 headers the last row clips in a still.
- **Item-shape interfaces are not emitted** into the bundle `.d.ts` (`BreadcrumbItem`,
  `StepItem`, `FormWizardStep`, `DropdownMenuItem`, `SpotlightItem`, `CommandGroup`,
  `CommandItem`). Read `src/components/<Name>/<Name>.tsx` for them.

## Charts

- **`animate={false}` is mandatory in every chart still.** All six chart components default
  `animate: true` with a 600ms draw-in, but capture's `settle()` only awaits fonts and image
  decode. At frame 0 lines have `strokeDashoffset: 1`, areas `fillOpacity: 0`, bars
  `scaleY(0)`, pie/donut `scale(0.6)` + `opacity: 0`, and PieChart's `showLabels` percentages
  are gated on `mounted` so they never appear. This was the real cause of Sparkline's
  original `[RENDER_BLANK]` floor card.
- **Never pass `width` to a cartesian chart.** `useChartWidth` measures `clientWidth` via
  ResizeObserver when `width` is omitted, so a `maxWidth` wrapper adapts to the card. An
  explicit `width` pins and clips. Pie/Donut are the exception - they take a fixed `size`.
- `ChartSeries` / `PieDatum` shapes are exported from `charts/chartShared.tsx` but are NOT
  emitted into the bundle `.d.ts` - same item-shape trap as elsewhere.
- `AreaChart` is `LineChart` with `defaultArea: true`; `DonutChart` is `PieChart` with
  `defaultInnerRatio: 0.6`. Pie/Donut `legend` enum is `right | bottom | none` (no `top`).
- `Skeleton` defaults to `width: 100%`, `height: 1em` - a bare one is an invisible hairline.
  Always give explicit dimensions inside a real loading composition.
- `DataGrid` selection is internal state only (no controlled `selectedIds`), so a still can
  only show empty checkboxes. `MobileDataCard` does support controlled `selectedIds`.

## Bugs found in the repo (reported, NOT fixed by the sync)

- `preview/public/llm/progress.md` and `preview/src/pages/ProgressPage.tsx` document
  `showValue`, `color`, `strokeWidth` on **ProgressBar**. None exist on `ProgressBarProps`;
  the real prop is `label?: string | boolean`. `showValue` exists only on ProgressCircle.
  The llm docs are published, so LLM consumers are being given a non-existent API.
- `preview/src/pages/CopyButtonPage.tsx:38` calls `toast.success(...)`, but `useToast()`
  returns `{ toast, dismiss }` where `toast` is `(options: ToastOptions) => string`. That
  demo throws at runtime.
- `preview/src/pages/NavbarPage.tsx` uses `Button variant="ghost"` (3x) — not a Button
  variant.

## Known render warns

(filled in after the final validate — see the "Known render warns" list below any time a
new warn appears; an unrecorded warn on a re-sync should be treated as new.)

## Re-sync risks

- `.design-sync/base.css` duplicates the `body`/`h1-h6` font rules that
  `preview/src/styles.css` sets for the docs app. If the brand typography changes, both
  must change. This is the one place sync-owned styling can silently drift from the repo.
- The `category:` frontmatter emission lives in `scripts/generate-llm-docs.mjs`. If that
  script is regenerated or reverted wholesale, grouping collapses to a single bucket.
- Several previews depend on internal DOM structure or uncontrolled-open behavior
  (`DropdownMenu`'s AutoOpen clicks `firstElementChild.firstElementChild`; Popover/Tooltip
  dispatch synthetic pointer events). If those components gain a controlled `open` prop,
  simplify these previews rather than leaving the DOM-walking in place.
- Grades are invalidated when the authored `.tsx` or preview-affecting config changes.
  Adding `cssEntry`/`overrides` mid-run correctly cleared the first four grades — expect
  that, and re-capture rather than assuming the grade cache is stale-proof.
- Fonts are `.ttf`, not `.woff2` — ~77KB each, 15 files. A future move to woff2 would
  shrink the uploaded bundle noticeably.
- `Avatar.src` previews use initials fallback: the capture sandbox has no network.
