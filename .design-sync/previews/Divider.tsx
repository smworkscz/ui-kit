import React from 'react';
import { Divider, Button, IconButton } from '@smworks-cz/ui-kit';
import {
  TextB,
  TextItalic,
  TextUnderline,
  TextAlignLeft,
  TextAlignCenter,
  ListBullets,
  LinkSimple,
} from '@phosphor-icons/react';

const panel: React.CSSProperties = {
  border: '1px solid rgba(0,0,0,0.10)',
  borderRadius: 10,
  background: '#ffffff',
  maxWidth: 420,
};

const row: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 16px',
  fontSize: 14,
};

const value: React.CSSProperties = { opacity: 0.6 };

export const Basic = () => (
  <div style={panel}>
    <div style={row}><span>Jméno</span><span style={value}>Jana Nováková</span></div>
    <Divider />
    <div style={row}><span>E-mail</span><span style={value}>jana.novakova@smworks.cz</span></div>
    <Divider />
    <div style={row}><span>Telefon</span><span style={value}>+420 601 234 567</span></div>
    <Divider />
    <div style={row}><span>Role</span><span style={value}>Vedoucí projektu</span></div>
  </div>
);

export const WithLabel = () => (
  <div style={{ display: 'grid', gap: 16, maxWidth: 320 }}>
    <Button fullWidth>Přihlásit se e-mailem</Button>
    <Divider label="nebo" />
    <Button fullWidth variant="outline">Pokračovat přes Google</Button>
  </div>
);

export const Sections = () => (
  <div style={{ display: 'grid', gap: 14, maxWidth: 420 }}>
    <Divider label="Osobní údaje" />
    <div style={{ fontSize: 14, opacity: 0.75, lineHeight: 1.6 }}>
      Jana Nováková, nar. 12. 4. 1988, Bělohorská 118, Praha 6
    </div>
    <Divider label="Fakturační údaje" />
    <div style={{ fontSize: 14, opacity: 0.75, lineHeight: 1.6 }}>
      Novák s.r.o., IČO 27419203, DIČ CZ27419203
    </div>
    <Divider label="Doprava" />
    <div style={{ fontSize: 14, opacity: 0.75, lineHeight: 1.6 }}>
      Zásilkovna — výdejní místo Zličín, doručení do 2 pracovních dnů
    </div>
  </div>
);

export const Vertical = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'stretch',
      gap: 20,
      padding: '16px 20px',
      border: '1px solid rgba(0,0,0,0.10)',
      borderRadius: 10,
      background: '#ffffff',
      maxWidth: 460,
    }}
  >
    {[
      { label: 'Objednávky', v: '128' },
      { label: 'Obrat', v: '412 800 Kč' },
      { label: 'Průměr', v: '3 225 Kč' },
    ].map((s, i) => (
      <React.Fragment key={s.label}>
        {i > 0 && <Divider orientation="vertical" />}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, opacity: 0.55, marginBottom: 4 }}>{s.label}</div>
          <div style={{ fontFamily: "'Zalando Sans Expanded', sans-serif", fontWeight: 500, fontSize: 18 }}>
            {s.v}
          </div>
        </div>
      </React.Fragment>
    ))}
  </div>
);

export const Toolbar = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'stretch',
      gap: 6,
      padding: 6,
      border: '1px solid rgba(0,0,0,0.10)',
      borderRadius: 10,
      background: '#ffffff',
      width: 'fit-content',
    }}
  >
    <IconButton icon={<TextB size={16} />} label="Tučně" variant="ghost" size="sm" />
    <IconButton icon={<TextItalic size={16} />} label="Kurzíva" variant="ghost" size="sm" />
    <IconButton icon={<TextUnderline size={16} />} label="Podtržení" variant="ghost" size="sm" />
    <Divider orientation="vertical" style={{ margin: '0 4px' }} />
    <IconButton icon={<TextAlignLeft size={16} />} label="Vlevo" variant="ghost" size="sm" />
    <IconButton icon={<TextAlignCenter size={16} />} label="Na střed" variant="ghost" size="sm" />
    <Divider orientation="vertical" style={{ margin: '0 4px' }} />
    <IconButton icon={<ListBullets size={16} />} label="Odrážky" variant="ghost" size="sm" />
    <IconButton icon={<LinkSimple size={16} />} label="Odkaz" variant="ghost" size="sm" />
  </div>
);
