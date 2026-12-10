import React from 'react';
import { useTheme } from '../../../src';
import { PageLayout, H1, H2, Paragraph, Code, InfoBox, CodeBlock } from './shared';

// ─── Color swatch ───────────────────────────────────────────────────────────

const Swatch: React.FC<{ color: string; label: string; value: string }> = ({ color, label, value }) => {
  const theme = useTheme();
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 6,
          backgroundColor: color,
          border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
          flexShrink: 0,
        }}
      />
      <div>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: 12, opacity: 0.5, fontFamily: "'SF Mono', monospace" }}>{value}</div>
      </div>
    </div>
  );
};

// ─── Token table ────────────────────────────────────────────────────────────

const TokenRow: React.FC<{ token: string; value: string; desc: string }> = ({ token, value, desc }) => {
  const theme = useTheme();
  return (
    <tr>
      <td style={{ padding: '8px 12px', borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
        <Code>{token}</Code>
      </td>
      <td style={{ padding: '8px 12px', fontFamily: "'SF Mono', monospace", fontSize: 12, opacity: 0.7, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
        {value}
      </td>
      <td style={{ padding: '8px 12px', fontSize: 13, opacity: 0.6, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}` }}>
        {desc}
      </td>
    </tr>
  );
};

export const DesignTokensPage: React.FC = () => {
  const theme = useTheme();

  return (
    <PageLayout>
      <H1>Design tokeny</H1>
      <Paragraph large>
        Přehled všech barev, typografie, efektů a rozměrů používaných
        v SMWORKS UI KIT komponentách.
      </Paragraph>

      <H2>Barvy - primární</H2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 8, marginBottom: 16 }}>
        <Swatch color="#FC4F00" label="Primary" value="#FC4F00" />
        <Swatch color="#FF6D2A" label="Primary Hover" value="#FF6D2A" />
      </div>

      <H2>Barvy - sémantické</H2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 8, marginBottom: 16 }}>
        <Swatch color="#EF3838" label="Error" value="#EF3838" />
        <Swatch color="#00A205" label="Success" value="#00A205" />
      </div>

      <H2>Barvy - neutrální (tmavý režim)</H2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 8, marginBottom: 16 }}>
        <Swatch color="#1a1a1a" label="Background" value="#1a1a1a" />
        <Swatch color="#ffffff" label="Text Primary" value="#ffffff" />
        <Swatch color="#eaeaea" label="Text Secondary" value="#eaeaea" />
        <Swatch color="#888888" label="Text Muted" value="#888888" />
      </div>

      <H2>Barvy - neutrální (světlý režim)</H2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, marginTop: 8, marginBottom: 16 }}>
        <Swatch color="#ffffff" label="Background" value="#ffffff" />
        <Swatch color="#1a1a1a" label="Text Primary" value="#1a1a1a" />
        <Swatch color="#333333" label="Text Secondary" value="#333333" />
        <Swatch color="#999999" label="Text Muted" value="#999999" />
      </div>

      <H2>Typografie</H2>
      <div style={{ marginTop: 8, marginBottom: 16 }}>
        <div style={{ fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)", fontSize: 24, marginBottom: 8 }}>
          Zalando Sans — Body text
        </div>
        <div style={{ fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)", fontSize: 24, marginBottom: 16 }}>
          Zalando Sans Expanded — Headings
        </div>
      </div>
      <Paragraph>
        Fonty jsou CSS proměnné s fallbackem: <Code>--sm-ui-font</Code> (body) a <Code>--sm-ui-font-display</Code> (nadpisy, popisky).
      </Paragraph>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ textAlign: 'left', opacity: 0.5 }}>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Prvek</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Velikost</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Popis</th>
          </tr>
        </thead>
        <tbody>
          <TokenRow token="10px" value="Expanded, 400" desc="Kategorie, badge, labely" />
          <TokenRow token="12px" value="Regular, 400" desc="Sekundární text, popisy" />
          <TokenRow token="14px" value="Regular, 400–500" desc="Výchozí velikost textu" />
          <TokenRow token="16px" value="Regular, 400" desc="Vyhledávací pole" />
          <TokenRow token="18px" value="Regular, 600" desc="Záhlaví modálů, sekcí" />
        </tbody>
      </table>

      <H2>Výšky ovládacích prvků</H2>
      <Paragraph>
        Jednotná škála pro Button, Input, Select, Combobox, DatePicker, Textarea, Tabs (pilulky) a další. Výška je pevná,
        rámeček 1px. Písmo ovládacího prvku odpovídá velikosti.
      </Paragraph>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 8 }}>
        <thead>
          <tr style={{ textAlign: 'left', opacity: 0.5 }}>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Token</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>xs / sm / md / lg</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Popis</th>
          </tr>
        </thead>
        <tbody>
          <TokenRow token="controlHeight" value="28 / 32 / 36 / 40 px" desc="Výška ovládacího prvku" />
          <TokenRow token="controlFontSize" value="12 / 13 / 14 / 16 px" desc="Velikost písma" />
          <TokenRow token="controlPaddingX" value="8 / 10 / 12 / 14 px" desc="Vodorovný padding textu" />
          <TokenRow token="controlIconSize" value="14 / 14 / 16 / 18 px" desc="Velikost ikony uvnitř prvku" />
          <TokenRow token="fieldLabelGap" value="6 px" desc="Mezera mezi popiskem a polem (stejná u všech polí)" />
          <TokenRow token="focusRing" value="0 0 0 3px rgba(252,79,0,0.25)" desc="Focus ring z primary barvy" />
        </tbody>
      </table>

      <H2>Glass efekt</H2>
      <Paragraph>
        Glassmorphismus se používá pro overlay a sticky prvky. Kombinuje
        poloprůhledné pozadí s rozmazáním pozadí:
      </Paragraph>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          marginTop: 8,
        }}
      >
        {[
          { label: 'Spotlight', blur: '32px', alpha: '0.65' },
          { label: 'Modal', blur: '32px', alpha: '0.65' },
          { label: 'Drawer', blur: '32px', alpha: '0.65' },
          { label: 'Top bar', blur: '20px', alpha: '0.7' },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              padding: '12px 16px',
              borderRadius: 8,
              backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
              border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
            }}
          >
            <div style={{ fontWeight: 500, fontSize: 13, marginBottom: 4 }}>{item.label}</div>
            <div style={{ fontSize: 12, opacity: 0.5, fontFamily: "'SF Mono', monospace" }}>
              blur({item.blur}) · alpha {item.alpha}
            </div>
          </div>
        ))}
      </div>

      <H2>Border radius</H2>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 8 }}>
        <thead>
          <tr style={{ textAlign: 'left', opacity: 0.5 }}>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Prvek</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Hodnota</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Použití</th>
          </tr>
        </thead>
        <tbody>
          <TokenRow token="4px" value="Tag" desc="Malé inline prvky" />
          <TokenRow token="6px" value="kbd" desc="Klávesové zkratky" />
          <TokenRow token="8px" value="Button, Input" desc="Interaktivní a formulářové prvky" />
          <TokenRow token="12px" value="Card, Dropdown, Badge" desc="Kontejnery" />
          <TokenRow token="16px" value="Modal" desc="Velké overlay" />
        </tbody>
      </table>

      <H2>Animace</H2>
      <InfoBox>
        Všechny overlay komponenty používají state machine{' '}
        <Code>idle → opening → open → closing</Code> s dobou trvání{' '}
        <strong>180 ms</strong> a easing <Code>cubic-bezier(0.16, 1, 0.3, 1)</Code>.
        Při <Code>prefers-reduced-motion: reduce</Code> se animace overlayů vynechají.
      </InfoBox>

      <H2>Export tokenů</H2>
      <Paragraph>
        Hodnoty výše jsou exportované z balíčku, takže je aplikace nemusí opisovat z buildu (paleta v Tailwind
        configu, glass hodnoty tab baru, barvy rámečků panelů).
      </Paragraph>
      <CodeBlock>{`import { tokens, Z_INDEX, getZIndexBase } from '@smworks-cz/ui-kit';

tokens.colors.primary          // '#FC4F00'
tokens.theme.dark.panelBg      // 'rgba(24,24,24,0.65)'  (Drawer / Modal / Sheet)
tokens.theme.dark.panelBorder  // 'rgba(255,255,255,0.1)'
tokens.glass.panelBlur         // 'blur(32px) saturate(1.4)'
tokens.radius.card             // 12
tokens.fonts.heading           // "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)"
tokens.controlHeight.md        // 36
tokens.fieldLabel              // typografie popisku pole (10px, uppercase)
tokens.animation.duration      // 180

Z_INDEX.overlay                // 99998
getZIndexBase('popover')       // aktuální hodnota z CSS proměnné`}</CodeBlock>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 8 }}>
        <thead>
          <tr style={{ textAlign: 'left', opacity: 0.5 }}>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Klíč</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Obsah</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Použití</th>
          </tr>
        </thead>
        <tbody>
          <TokenRow token="tokens.colors" value="primary, primaryHover, primaryAlpha, error, success, info, warning" desc="Brand a sémantická paleta" />
          <TokenRow token="tokens.theme.dark / light" value="background, surface, surfaceGlass, panelBg, panelBorder, inputBg, inputBorder, text, textSecondary, textMuted, placeholder, border, divider, hover, overlay" desc="Neutrální barvy per motiv" />
          <TokenRow token="tokens.glass" value="blur, panelBlur, backdropBlur" desc="Glass efekt dropdownů, panelů, overlayů" />
          <TokenRow token="tokens.shadows.dark / light" value="elevated, high" desc="Stíny dropdownů a modálů" />
          <TokenRow token="tokens.radius" value="tag, kbd, button, input, badge, card, dropdown, modal" desc="Zaoblení" />
          <TokenRow token="tokens.fonts" value="body, heading" desc="CSS proměnné s fallbackem (--sm-ui-font, --sm-ui-font-display)" />
          <TokenRow token="tokens.fieldLabel" value="fontFamily, fontSize, textTransform..." desc="Popisek pole (viz FieldLabel)" />
          <TokenRow token="tokens.animation" value="duration, easing, hover" desc="Délky a easing přechodů" />
          <TokenRow token="tokens.controlHeight / controlFontSize / ..." value="viz tabulka Výšky ovládacích prvků" desc="Měřítko ovládacích prvků" />
          <TokenRow token="tokens.zIndex / Z_INDEX" value="overlay, popover, toast" desc="Fallbacky z-index proměnných" />
        </tbody>
      </table>

      <H2>Vrstvení (z-index)</H2>
      <Paragraph>
        Overlaye čtou základ z CSS proměnných a sdílejí jeden stack: vnořený overlay (Modal v Draweru, Select v Modalu)
        dostane <Code>rodič + 1</Code>, nový modální overlay jde nad vše právě otevřené. Kit tak může nad základ
        vystoupat o počet současně otevřených vrstev. Toasty mají vlastní, nejvyšší vrstvu.
      </Paragraph>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 8 }}>
        <thead>
          <tr style={{ textAlign: 'left', opacity: 0.5 }}>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Proměnná</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Výchozí</th>
            <th style={{ padding: '8px 12px', fontWeight: 500, borderBottom: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>Použití</th>
          </tr>
        </thead>
        <tbody>
          <TokenRow token="--sm-ui-z-overlay" value="99998" desc="Modal, Drawer, Sheet, Spotlight, CommandMenu, ConfirmDialog" />
          <TokenRow token="--sm-ui-z-popover" value="99999" desc="Popover, DropdownMenu, Tooltip, dropdowny Select / Combobox / DatePicker / ColorPicker / PhoneInput" />
          <TokenRow token="--sm-ui-z-toast" value="100050" desc="Toasty, vždy nad kit overlayi" />
        </tbody>
      </table>
      <CodeBlock>{`/* Přenastavení v aplikaci */
:root {
  --sm-ui-z-overlay: 1000;
  --sm-ui-z-popover: 1100;
  --sm-ui-z-toast: 1200;
}

/* Vlastní vrstvy aplikace nad kitem (lightbox, průvodce, feedback) */
.app-lightbox { z-index: calc(var(--sm-ui-z-popover, 99999) + 20); }`}</CodeBlock>
      <InfoBox>
        Vlastní vrstvu zaregistrujte přes <Code>useOverlay()</Code> - Escape pak zavře jen ji a ne kit dialog pod ní.
        Stav stacku (je otevřený nějaký overlay?) vrací <Code>useOverlayState()</Code>.
      </InfoBox>
    </PageLayout>
  );
};
