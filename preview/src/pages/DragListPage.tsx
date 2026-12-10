import React, { useState } from 'react';
import { DragList } from '../../../src';
import type { DragListItem } from '../../../src';
import { Folder, File, DotsSixVertical } from '@phosphor-icons/react';
import { PageLayout, H1, H2, Paragraph, Playground, PropsTable, CodeBlock, VariantShowcase } from './shared';
import type { PlaygroundControl, PropDef } from './shared';

const controls: PlaygroundControl[] = [
  { type: 'select', prop: 'size', label: 'Velikost', options: ['md', 'sm'], defaultValue: 'md' },
  { type: 'boolean', prop: 'allowNesting', label: 'Stromový režim', defaultValue: false },
  { type: 'boolean', prop: 'handleMode', label: 'Drag jen za handle', defaultValue: false },
];

const propDefs: PropDef[] = [
  { name: 'items', type: 'DragListItem<T>[]', required: true, description: 'Seznam položek.' },
  { name: 'onReorder', type: '(items: DragListItem<T>[]) => void', required: true, description: 'Callback změny pořadí.' },
  { name: 'onExpandedChange', type: '(id: string, expanded: boolean, items: DragListItem<T>[]) => void', description: 'Voláno při rozbalení/sbalení uzlu (chevron i auto-expand při dragu) s celým stromem s přepnutým expanded. Pokud je zadáno, onReorder se pro rozbalení nevolá.' },
  { name: 'renderItem', type: '(item: DragListItem<T>, dragProps: DragHandleProps) => ReactNode', description: 'Vlastní render s přístupem k drag handle props.' },
  { name: 'allowNesting', type: 'boolean', defaultValue: 'false', description: 'Povolí stromový režim s vnořováním.' },
  { name: 'maxDepth', type: 'number', defaultValue: '3', description: 'Maximální hloubka vnoření.' },
  { name: 'dragMode', type: "'full' | 'handle'", defaultValue: "'full'", description: 'Celá karta přetahovatelná nebo jen za handle.' },
  { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Hustota řádků. sm = kompaktní řádky 36px s menšími mezerami a odsazením pro dlouhé osnovy. Chování drag & drop se nemění.' },
  { name: 'className', type: 'string', description: 'CSS třída vnějšího kontejneru.' },
  { name: 'style', type: 'CSSProperties', description: 'Inline styly vnějšího kontejneru.' },
];

const itemPropDefs: PropDef[] = [
  { name: 'id', type: 'string', required: true, description: 'Unikátní identifikátor položky.' },
  { name: 'label', type: 'string', required: true, description: 'Text položky.' },
  { name: 'icon', type: 'ReactNode', description: 'Ikona před textem.' },
  { name: 'children', type: 'DragListItem<T>[]', description: 'Vnořené položky (jen allowNesting).' },
  { name: 'expanded', type: 'boolean', description: 'Zda je uzel rozbalen.' },
  { name: 'data', type: 'T', description: 'Libovolná vlastní data položky.' },
];

const handlePropDefs: PropDef[] = [
  { name: 'handleProps', type: '{ onMouseDown, style, aria-label }', description: 'Spread na element sloužící jako drag handle.' },
  { name: 'isDragging', type: 'boolean', description: 'Zda je položka právě přetahována.' },
  { name: 'depth', type: 'number', description: 'Hloubka vnoření (0 = root).' },
  { name: 'isExpanded', type: 'boolean', description: 'Zda je položka rozbalena.' },
  { name: 'toggleExpand', type: '() => void', description: 'Přepne rozbalení/sbalení.' },
  { name: 'hasChildren', type: 'boolean', description: 'Zda má položka potomky.' },
];

// ── Simple demo ─────────────────────────────────────────────────────────────

const FlatDemo: React.FC<{ size: 'sm' | 'md'; allowNesting: boolean; handleMode: boolean }> = ({ size, allowNesting, handleMode }) => {
  const [items, setItems] = useState<DragListItem[]>([
    { id: '1', label: 'Položka 1' },
    { id: '2', label: 'Položka 2' },
    { id: '3', label: 'Položka 3' },
    { id: '4', label: 'Položka 4' },
  ]);
  return (
    <div style={{ width: 340 }}>
      <DragList
        items={items}
        onReorder={setItems}
        allowNesting={allowNesting}
        dragMode={handleMode ? 'handle' : 'full'}
        size={size}
      />
    </div>
  );
};

// ── Tree demo ───────────────────────────────────────────────────────────────

const TreeDemo: React.FC = () => {
  const [items, setItems] = useState<DragListItem[]>([
    {
      id: 'src',
      label: 'src',
      icon: <Folder size={16} weight="fill" />,
      expanded: true,
      children: [
        {
          id: 'components',
          label: 'components',
          icon: <Folder size={16} weight="fill" />,
          expanded: true,
          children: [
            { id: 'button', label: 'Button.tsx', icon: <File size={16} /> },
            { id: 'input', label: 'Input.tsx', icon: <File size={16} /> },
            { id: 'modal', label: 'Modal.tsx', icon: <File size={16} /> },
          ],
        },
        {
          id: 'hooks',
          label: 'hooks',
          icon: <Folder size={16} weight="fill" />,
          children: [
            { id: 'useTheme', label: 'useTheme.ts', icon: <File size={16} /> },
            { id: 'useToast', label: 'useToast.ts', icon: <File size={16} /> },
          ],
        },
        { id: 'index', label: 'index.ts', icon: <File size={16} /> },
      ],
    },
    { id: 'package', label: 'package.json', icon: <File size={16} /> },
    { id: 'readme', label: 'README.md', icon: <File size={16} /> },
  ]);

  return (
    <div style={{ width: 380 }}>
      <DragList items={items} onReorder={setItems} allowNesting maxDepth={4} />
    </div>
  );
};

// Density demo: same outline in md and sm

const outline = (): DragListItem[] => [
  {
    id: 'f1',
    label: 'Fáze 1: Analýza',
    expanded: true,
    children: [
      {
        id: 'f1k1',
        label: 'Sběr požadavků',
        expanded: true,
        children: [
          { id: 'f1k1p1', label: 'Workshop s klientem' },
          { id: 'f1k1p2', label: 'Zápis a schválení' },
        ],
      },
      { id: 'f1k2', label: 'Odhad pracnosti' },
    ],
  },
  {
    id: 'f2',
    label: 'Fáze 2: Realizace',
    expanded: true,
    children: [
      { id: 'f2k1', label: 'Vývoj' },
      { id: 'f2k2', label: 'Testování' },
      { id: 'f2k3', label: 'Nasazení' },
    ],
  },
  { id: 'f3', label: 'Fáze 3: Předání' },
];

const DensityDemo: React.FC = () => {
  const [md, setMd] = useState<DragListItem[]>(outline);
  const [sm, setSm] = useState<DragListItem[]>(outline);
  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <div style={{ width: 340 }} data-testid="draglist-md">
        <DragList items={md} onReorder={setMd} allowNesting />
      </div>
      <div style={{ width: 340 }} data-testid="draglist-sm">
        <DragList items={sm} onReorder={setSm} allowNesting size="sm" />
      </div>
    </div>
  );
};

const ExpandDemo: React.FC = () => {
  const [items, setItems] = useState<DragListItem[]>(outline);
  const [reorders, setReorders] = useState(0);
  const [expands, setExpands] = useState(0);
  return (
    <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 12 }} data-testid="draglist-expand-demo">
      <DragList
        items={items}
        allowNesting
        size="sm"
        onReorder={(next) => { setItems(next); setReorders((n) => n + 1); }}
        onExpandedChange={(_id, _expanded, next) => { setItems(next); setExpands((n) => n + 1); }}
      />
      <span style={{ fontFamily: "'Zalando Sans', sans-serif", fontSize: 12, opacity: 0.6 }}>
        onReorder: <span data-testid="draglist-reorder-count">{reorders}</span>, onExpandedChange: <span data-testid="draglist-expand-count">{expands}</span>
      </span>
    </div>
  );
};

// ── Custom render demo ──────────────────────────────────────────────────────

const CustomRenderDemo: React.FC = () => {
  const [items, setItems] = useState<DragListItem[]>([
    { id: '1', label: 'Design review', data: { priority: 'high' } },
    { id: '2', label: 'Fix bug #234', data: { priority: 'medium' } },
    { id: '3', label: 'Update docs', data: { priority: 'low' } },
    { id: '4', label: 'Deploy v0.2', data: { priority: 'high' } },
  ]);

  const priorityColors: Record<string, string> = {
    high: '#EF3838',
    medium: '#E8612D',
    low: '#888888',
  };

  return (
    <div style={{ width: 380 }}>
      <DragList
        items={items}
        onReorder={setItems}
        dragMode="handle"
        renderItem={(item, { handleProps }) => (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
            <span {...handleProps} style={{ ...handleProps.style, display: 'inline-flex', padding: '2px' }}>
              <DotsSixVertical size={16} weight="bold" style={{ opacity: 0.4 }} />
            </span>
            <span style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: priorityColors[item.data?.priority] ?? '#888',
              flexShrink: 0,
            }} />
            <span style={{ flex: 1, fontSize: 14 }}>{item.label}</span>
            <span style={{ fontSize: 11, opacity: 0.4, textTransform: 'uppercase' }}>
              {item.data?.priority}
            </span>
          </div>
        )}
      />
    </div>
  );
};

export const DragListPage: React.FC = () => (
  <PageLayout>
    <H1>DragList</H1>
    <Paragraph large>
      Přeřaditelný seznam s drag & drop. Podporuje plochý i stromový režim,
      vlastní render s ovladatelným drag handlem.
    </Paragraph>

    <Playground controls={controls} render={(props) => <FlatDemo size={props.size as 'sm' | 'md'} allowNesting={props.allowNesting} handleMode={props.handleMode} />} />

    <H2>Hustota řádků</H2>
    <Paragraph>
      Pro dlouhé osnovy (editor menu, fáze a kroky procesu) je <code style={{ fontSize: 12, padding: '1px 4px', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}>size="sm"</code>:
      řádky 36 px, mezery 4 px, odsazení 22 px na úroveň. Výchozí <code style={{ fontSize: 12, padding: '1px 4px', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}>md</code> zůstává beze změny.
    </Paragraph>
    <VariantShowcase label="Stejná osnova v md (vlevo) a sm (vpravo)">
      <DensityDemo />
    </VariantShowcase>

    <H2>Rozbalení bez změny dat</H2>
    <Paragraph>
      S <code style={{ fontSize: 12, padding: '1px 4px', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}>onExpandedChange</code> chodí
      rozbalení a sbalení uzlu (chevron i auto-expand při přetahování) zvlášť a <code style={{ fontSize: 12, padding: '1px 4px', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}>onReorder</code> se
      volá jen při skutečné změně pořadí. Konzument tak nemusí porovnávat strom, aby rozbalení nevypadalo jako změna dat.
    </Paragraph>
    <VariantShowcase label="Klikněte na chevron: počítadlo onReorder zůstane na nule">
      <ExpandDemo />
    </VariantShowcase>

    <H2>Stromový režim</H2>
    <Paragraph>
      S <code style={{ fontSize: 12, padding: '1px 4px', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}>allowNesting</code> lze
      položky vnořovat přetažením na střed karty. Složky se automaticky rozbalí při podržení.
    </Paragraph>
    <TreeDemo />

    <H2>Vlastní render s handlem</H2>
    <Paragraph>
      Funkce <code style={{ fontSize: 12, padding: '1px 4px', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}>renderItem</code> přijímá
      položku a objekt s <code style={{ fontSize: 12, padding: '1px 4px', borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.08)' }}>handleProps</code> pro
      umístění drag handlu kamkoliv v layoutu.
    </Paragraph>
    <CustomRenderDemo />

    <CodeBlock>{`import { DragList } from '@smworks-cz/ui-kit';
import type { DragListItem } from '@smworks-cz/ui-kit';
import { DotsSixVertical } from '@phosphor-icons/react';

function TaskList() {
  const [items, setItems] = useState<DragListItem[]>([
    { id: '1', label: 'Design review', data: { priority: 'high' } },
    { id: '2', label: 'Fix bug #234', data: { priority: 'medium' } },
    { id: '3', label: 'Update docs', data: { priority: 'low' } },
  ]);

  return (
    <DragList
      items={items}
      onReorder={setItems}
      dragMode="handle"
      renderItem={(item, { handleProps }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          {/* Drag handle — uživatel přetahuje jen za tento element */}
          <span {...handleProps}>
            <DotsSixVertical size={16} weight="bold" />
          </span>

          {/* Vlastní obsah */}
          <span>{item.label}</span>
          <span>{item.data?.priority}</span>
        </div>
      )}
    />
  );
}`}</CodeBlock>

    <H2>DragList Props</H2>
    <PropsTable props={propDefs} />

    <H2>DragListItem</H2>
    <PropsTable props={itemPropDefs} />

    <H2>DragHandleProps (renderItem)</H2>
    <PropsTable props={handlePropDefs} />
  </PageLayout>
);
