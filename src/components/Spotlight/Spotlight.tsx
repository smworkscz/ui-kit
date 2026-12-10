import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { MagnifyingGlass as MagnifyingGlassIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { useOverlay, OverlayContext } from '../../hooks/useOverlayStack';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ensurePlaceholderStyle, PLACEHOLDER_CLASS, placeholderVar } from '../../utils/placeholderStyle';
import { Skeleton } from '../Skeleton/Skeleton';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    overlay: 'rgba(0,0,0,0.4)',
    cardBg: 'rgba(24,24,24,0.65)',
    cardBorder: 'rgba(255,255,255,0.1)',
    inputBg: 'rgba(255,255,255,0.06)',
    inputBorder: 'rgba(255,255,255,0.1)',
    inputText: '#ffffff',
    inputPlaceholder: '#888888',
    text: '#eaeaea',
    textSecondary: '#888888',
    categoryText: 'rgba(255,255,255,0.4)',
    hoverBg: 'rgba(255,255,255,0.06)',
    activeBg: 'rgba(255,255,255,0.1)',
    divider: 'rgba(255,255,255,0.08)',
    kbdBg: 'rgba(255,255,255,0.08)',
    kbdBorder: 'rgba(255,255,255,0.12)',
    kbdText: '#888888',
    shadow: '0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04) inset',
    emptyText: '#666666',
  },
  light: {
    overlay: 'rgba(0,0,0,0.18)',
    cardBg: 'rgba(255,255,255,0.65)',
    cardBorder: 'rgba(0,0,0,0.08)',
    inputBg: 'rgba(0,0,0,0.04)',
    inputBorder: 'rgba(0,0,0,0.08)',
    inputText: '#1a1a1a',
    inputPlaceholder: '#999999',
    text: '#1a1a1a',
    textSecondary: '#666666',
    categoryText: 'rgba(0,0,0,0.4)',
    hoverBg: 'rgba(0,0,0,0.04)',
    activeBg: 'rgba(0,0,0,0.07)',
    divider: 'rgba(0,0,0,0.06)',
    kbdBg: 'rgba(0,0,0,0.05)',
    kbdBorder: 'rgba(0,0,0,0.1)',
    kbdText: '#999999',
    shadow: '0 24px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.03) inset',
    emptyText: '#999999',
  },
} as const;

// ─── Animation duration ─────────────────────────────────────────────────────

const ANIM_DURATION = 180; // ms

// ─── Types ──────────────────────────────────────────────────────────────────

export interface SpotlightItem {
  /** Unikátní identifikátor položky. */
  id: string;
  /** Hlavní zobrazovaný text. */
  label: string;
  /** Volitelný sekundární popis. */
  description?: string;
  /** Kategorie pro vizuální seskupení (např. "Komponenty", "Hooky"). */
  category: string;
  /** Volitelná ikona vedle textu. */
  icon?: React.ReactNode;
  /** Voláno při výběru položky (klik nebo Enter). */
  onSelect: () => void;
}

export interface SpotlightProps {
  /** Řídí zobrazení spotlightu. */
  open: boolean;
  /** Voláno při zavření spotlightu. */
  onClose: () => void;
  /** Aktuální hodnota vyhledávacího vstupu (řízená komponenta). */
  value: string;
  /** Voláno při změně vyhledávacího vstupu. */
  onChange: (value: string) => void;
  /** Již filtrované výsledky k zobrazení, seskupené dle `category`. */
  results: SpotlightItem[];
  /** Zobrazí stav načítání místo výsledků. @default false */
  loading?: boolean;
  /** Placeholder text pro vyhledávací vstup. @default 'Hledat...' */
  placeholder?: string;
  /** Dodatečná CSS třída pro kartu spotlightu. */
  className?: string;
  /** Další inline styly pro kartu spotlightu. */
  style?: React.CSSProperties;
}

// ─── Spotlight ──────────────────────────────────────────────────────────────

/**
 * Command-palette / spotlight overlay dle SM-UI design systému.
 *
 * Řízená komponenta – přijímá `value`, `onChange` a předfiltrované `results`.
 * Logika filtrování zůstává na konzumentovi.
 *
 * @example
 * ```tsx
 * const [open, setOpen] = useState(false);
 * const [query, setQuery] = useState('');
 * const filtered = items.filter(i => i.label.toLowerCase().includes(query.toLowerCase()));
 *
 * <Spotlight
 *   open={open}
 *   onClose={() => setOpen(false)}
 *   value={query}
 *   onChange={setQuery}
 *   results={filtered}
 * />
 * ```
 */
export const Spotlight: React.FC<SpotlightProps> = ({
  open,
  onClose,
  value,
  onChange,
  results,
  loading = false,
  placeholder = 'Hledat...',
  className,
  style,
}) => {
  const theme = useTheme();
  const t = tokens[theme];
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : ANIM_DURATION;

  const [visible, setVisible] = useState(false);
  const [animState, setAnimState] = useState<'idle' | 'opening' | 'open' | 'closing'>('idle');
  const [highlightIndex, setHighlightIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  ensurePlaceholderStyle();

  const { zIndex, contextValue } = useOverlay({
    open: visible,
    kind: 'modal',
    onEscape: onClose,
    getNodes: () => [cardRef.current],
  });

  // ── Hide scrollbar (webkit) ──────────────────────────────────────────

  useEffect(() => {
    const id = 'sm-spotlight-scrollbar-hide';
    if (document.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = `.spotlight-results::-webkit-scrollbar { display: none; }`;
    document.head.appendChild(style);
  }, []);

  // ── Flatten results for keyboard navigation ─────────────────────────────

  const flatItems = results;

  // ── Open / close animation ──────────────────────────────────────────────

  useEffect(() => {
    if (open) {
      setVisible(true);
      setAnimState('opening');
      setHighlightIndex(-1);
      const timer = setTimeout(() => {
        setAnimState('open');
      }, 10);
      return () => clearTimeout(timer);
    } else if (visible) {
      setAnimState('closing');
      const timer = setTimeout(() => {
        setVisible(false);
        setAnimState('idle');
      }, duration);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // ── Auto-focus input ────────────────────────────────────────────────────

  useEffect(() => {
    if (visible && animState === 'open') {
      inputRef.current?.focus();
    }
  }, [visible, animState]);

  // ── Reset highlight when results change ─────────────────────────────────
  // První výsledek je zvýrazněný rovnou, takže Enter bez šipky otevře první položku.

  useEffect(() => {
    setHighlightIndex(results.length > 0 ? 0 : -1);
  }, [results]);

  // ── Scroll highlighted item into view ───────────────────────────────────

  useEffect(() => {
    if (highlightIndex < 0 || !listRef.current) return;
    const el = listRef.current.querySelector(`[data-spotlight-index="${highlightIndex}"]`);
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightIndex]);

  // ── Keyboard ────────────────────────────────────────────────────────────

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
        case 'ArrowDown': {
          e.preventDefault();
          setHighlightIndex((prev) => {
            const next = prev + 1;
            return next >= flatItems.length ? 0 : next;
          });
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          setHighlightIndex((prev) => {
            const next = prev - 1;
            return next < 0 ? flatItems.length - 1 : next;
          });
          break;
        }
        case 'Enter': {
          e.preventDefault();
          if (highlightIndex >= 0 && highlightIndex < flatItems.length) {
            flatItems[highlightIndex].onSelect();
            onClose();
          }
          break;
        }
      }
    },
    [flatItems, highlightIndex, onClose],
  );

  // ── Group results by category ───────────────────────────────────────────

  const grouped: { category: string; items: (SpotlightItem & { flatIndex: number })[] }[] = [];
  const categoryMap = new Map<string, (SpotlightItem & { flatIndex: number })[]>();

  flatItems.forEach((item, idx) => {
    let arr = categoryMap.get(item.category);
    if (!arr) {
      arr = [];
      categoryMap.set(item.category, arr);
      grouped.push({ category: item.category, items: arr });
    }
    arr.push({ ...item, flatIndex: idx });
  });

  // ── Animation styles ────────────────────────────────────────────────────

  const getOverlayStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      transition: duration ? `opacity ${duration}ms ease` : 'none',
    };
    if (animState === 'opening' || animState === 'idle') return { ...base, opacity: 0 };
    if (animState === 'open') return { ...base, opacity: 1 };
    return { ...base, opacity: 0, pointerEvents: 'none' };
  };

  const getCardAnimStyle = (): React.CSSProperties => {
    const base: React.CSSProperties = {
      transition: duration
        ? `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1), transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`
        : 'none',
    };
    if (animState === 'opening' || animState === 'idle') {
      return { ...base, opacity: 0, transform: 'scale(0.95) translateY(-10px)' };
    }
    if (animState === 'open') {
      return { ...base, opacity: 1, transform: 'scale(1) translateY(0)' };
    }
    return { ...base, opacity: 0, transform: 'scale(0.97) translateY(-6px)', pointerEvents: 'none' };
  };

  if (!visible) return null;

  return createPortal(
    <OverlayContext.Provider value={contextValue}>
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '18vh',
        ...getOverlayStyle(),
      }}
      onKeyDown={handleKeyDown}
    >
      {/* Překryvná vrstva */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: t.overlay,
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
        }}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Karta spotlightu */}
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={placeholder}
        className={className}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          width: '560px',
          maxWidth: 'calc(100vw - 32px)',
          maxHeight: '60vh',
          backgroundColor: t.cardBg,
          border: `1px solid ${t.cardBorder}`,
          borderRadius: '16px',
          boxShadow: t.shadow,
          backdropFilter: 'blur(32px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.4)',
          overflow: 'hidden',
          boxSizing: 'border-box',
          ...getCardAnimStyle(),
          ...style,
        }}
      >
        {/* Vyhledávací vstup */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '14px 18px',
            borderBottom: `1px solid ${t.divider}`,
          }}
        >
          <MagnifyingGlassIcon size={18} color={t.textSecondary} />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-autocomplete="list"
            className={PLACEHOLDER_CLASS}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck={false}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: '16px',
              fontWeight: 400,
              color: t.inputText,
              caretColor: '#FC4F00',
              ...placeholderVar(t.inputPlaceholder),
            }}
          />
          <kbd
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2px 8px',
              borderRadius: '6px',
              backgroundColor: t.kbdBg,
              border: `1px solid ${t.kbdBorder}`,
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: '11px',
              fontWeight: 500,
              color: t.kbdText,
              lineHeight: 'normal',
              flexShrink: 0,
            }}
          >
            Esc
          </kbd>
        </div>

        {/* Výsledky */}
        <div
          ref={listRef}
          role="listbox"
          className="spotlight-results"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '8px',
            scrollbarWidth: 'none',            /* Firefox */
            msOverflowStyle: 'none' as any,    /* IE/Edge */
          }}
        >
          {loading ? (
            <div style={{ padding: '8px 2px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 10px', borderRadius: '8px' }}>
                  <Skeleton variant="rect" width={28} height={28} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <Skeleton variant="text" width={`${50 + (i % 3) * 15}%`} height={14} />
                    <Skeleton variant="text" width={`${30 + (i % 2) * 20}%`} height={11} />
                  </div>
                </div>
              ))}
            </div>
          ) : grouped.length === 0 ? (
            <div
              style={{
                padding: '24px 10px',
                textAlign: 'center',
                fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                fontSize: '14px',
                color: t.emptyText,
              }}
            >
              Žádné výsledky
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.category} role="group" aria-label={group.category}>
                {/* Záhlaví kategorie */}
                <div
                  style={{
                    padding: '8px 10px 4px',
                    fontFamily: "var(--sm-ui-font-display, 'Zalando Sans Expanded', sans-serif)",
                    fontSize: '10px',
                    fontWeight: 400,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: t.categoryText,
                    userSelect: 'none',
                  }}
                >
                  {group.category}
                </div>

                {/* Položky */}
                {group.items.map((item) => {
                  const isHighlighted = item.flatIndex === highlightIndex;

                  return (
                    <div
                      key={item.id}
                      role="option"
                      aria-selected={isHighlighted}
                      data-spotlight-index={item.flatIndex}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '10px 10px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        backgroundColor: isHighlighted ? t.hoverBg : 'transparent',
                        transition: 'background-color 0.1s ease',
                        userSelect: 'none',
                      }}
                      onClick={() => {
                        item.onSelect();
                        onClose();
                      }}
                      onMouseEnter={() => setHighlightIndex(item.flatIndex)}
                      onMouseLeave={() => setHighlightIndex(-1)}
                    >
                      {/* Ikona */}
                      {item.icon && (
                        <span
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 28,
                            height: 28,
                            flexShrink: 0,
                            borderRadius: '8px',
                            backgroundColor: isHighlighted ? t.activeBg : t.hoverBg,
                            color: t.text,
                            transition: 'background-color 0.1s ease',
                          }}
                        >
                          {item.icon}
                        </span>
                      )}

                      {/* Text */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                            fontSize: '14px',
                            fontWeight: 500,
                            color: t.text,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.label}
                        </div>
                        {item.description && (
                          <div
                            style={{
                              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
                              fontSize: '12px',
                              fontWeight: 400,
                              color: t.textSecondary,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              marginTop: '1px',
                            }}
                          >
                            {item.description}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
    </OverlayContext.Provider>,
    document.body,
  );
};

Spotlight.displayName = 'Spotlight';
