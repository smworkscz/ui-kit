import React from 'react';
import { Splitter } from '@smworks-cz/ui-kit';
import { Folder, FileCode, Terminal, Warning } from '@phosphor-icons/react';

// Splitter is height: 100% — it collapses without a sized parent.
const shell = (h: number): React.CSSProperties => ({
  height: h,
  border: '1px solid rgba(0,0,0,0.10)',
  borderRadius: 10,
  overflow: 'hidden',
  background: '#ffffff',
  maxWidth: 620,
});

const pane: React.CSSProperties = {
  height: '100%',
  padding: 14,
  boxSizing: 'border-box',
  fontSize: 13,
  lineHeight: 1.7,
};

const paneMuted: React.CSSProperties = { ...pane, background: 'rgba(0,0,0,0.028)' };

const paneTitle: React.CSSProperties = {
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontWeight: 500,
  fontSize: 11,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  opacity: 0.45,
  marginBottom: 8,
};

const item: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 8, padding: '3px 0' };

export const Basic = () => (
  <div style={shell(260)}>
    <Splitter>
      <div style={paneMuted}>
        <div style={paneTitle}>Projekt</div>
        <div style={item}><Folder size={15} weight="fill" /> components</div>
        <div style={item}><FileCode size={15} /> Button.tsx</div>
        <div style={item}><FileCode size={15} /> Input.tsx</div>
        <div style={item}><FileCode size={15} /> Splitter.tsx</div>
      </div>
      <div style={pane}>
        <div style={paneTitle}>Splitter.tsx</div>
        <div style={{ opacity: 0.75 }}>
          Rozdělovač panelů s přetahovatelným separátorem. Podporuje horizontální
          i vertikální orientaci, minimální a maximální velikosti panelů a uložení
          poměru do localStorage přes <code>persistKey</code>.
        </div>
      </div>
    </Splitter>
  </div>
);

export const Vertical = () => (
  <div style={shell(280)}>
    <Splitter orientation="vertical">
      <div style={pane}>
        <div style={paneTitle}>Náhled objednávky</div>
        <div style={{ opacity: 0.75 }}>
          OBJ-2481 — Novák s.r.o., 12 400 Kč včetně DPH.<br />
          Doručení Zásilkovnou na výdejní místo Zličín.
        </div>
      </div>
      <div style={paneMuted}>
        <div style={paneTitle}>Protokol</div>
        <div style={{ ...item, opacity: 0.75 }}><Terminal size={15} /> 08:42 Objednávka vytvořena</div>
        <div style={{ ...item, opacity: 0.75 }}><Terminal size={15} /> 08:44 Platba potvrzena</div>
        <div style={{ ...item, color: '#B45309' }}><Warning size={15} /> 09:10 Sklad: 1 položka chybí</div>
      </div>
    </Splitter>
  </div>
);

export const CustomSizes = () => (
  <div style={shell(240)}>
    <Splitter defaultSizes={[28, 72]} minSizes={[160, 240]}>
      <div style={paneMuted}>
        <div style={paneTitle}>Filtry — 28 %</div>
        <div style={{ opacity: 0.75 }}>Stav: Vyřízeno<br />Sklad: Zličín<br />Do 10 000 Kč</div>
      </div>
      <div style={pane}>
        <div style={paneTitle}>Výsledky — 72 %</div>
        <div style={{ opacity: 0.75 }}>
          Nalezeno 34 objednávek. Panel vlevo se nezmenší pod 160 px,
          panel vpravo pod 240 px.
        </div>
      </div>
    </Splitter>
  </div>
);

export const ThreePanels = () => (
  <div style={shell(240)}>
    <Splitter defaultSizes={[24, 38, 38]} dividerSize={6}>
      <div style={paneMuted}>
        <div style={paneTitle}>Složky</div>
        <div style={{ opacity: 0.75 }}>Doručená pošta<br />Odeslané<br />Archiv</div>
      </div>
      <div style={pane}>
        <div style={paneTitle}>Zprávy</div>
        <div style={{ opacity: 0.75 }}>Jana Nováková — Faktura 2024001832<br />Petr Dvořák — Termín instalace</div>
      </div>
      <div style={paneMuted}>
        <div style={paneTitle}>Detail</div>
        <div style={{ opacity: 0.75 }}>Dobrý den, posílám fakturu za srpen se splatností 14 dní.</div>
      </div>
    </Splitter>
  </div>
);

export const Disabled = () => (
  <div style={shell(200)}>
    <Splitter disabled defaultSizes={[40, 60]}>
      <div style={paneMuted}>
        <div style={paneTitle}>Navigace</div>
        <div style={{ opacity: 0.75 }}>Poměr panelů je uzamčen — separátor nereaguje na tažení.</div>
      </div>
      <div style={pane}>
        <div style={paneTitle}>Obsah</div>
        <div style={{ opacity: 0.75 }}>Použij pro tiskový náhled nebo režim jen pro čtení.</div>
      </div>
    </Splitter>
  </div>
);
