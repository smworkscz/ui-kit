import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useIsomorphicLayoutEffect } from '../../utils/isomorphicLayoutEffect';
import { CaretDownIcon } from '@phosphor-icons/react';
import { useTheme } from '../../hooks/useTheme';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// ─── Design tokens ───────────────────────────────────────────────────────────

const tokens = {
  dark: {
    background: 'rgba(3,3,3,0.75)',
    border: 'rgba(255,255,255,0.08)',
    text: '#ffffff',
    textSecondary: '#ACACAC',
    textDisabled: 'rgba(255,255,255,0.3)',
    chevron: '#ACACAC',
    chevronDisabled: 'rgba(255,255,255,0.2)',
    hoverBg: 'rgba(255,255,255,0.03)',
    icon: '#ACACAC',
  },
  light: {
    background: 'rgba(255,255,255,0.85)',
    border: 'rgba(0,0,0,0.06)',
    text: '#1a1a1a',
    textSecondary: '#888888',
    textDisabled: 'rgba(0,0,0,0.25)',
    chevron: '#888888',
    chevronDisabled: 'rgba(0,0,0,0.15)',
    hoverBg: 'rgba(0,0,0,0.02)',
    icon: '#888888',
  },
} as const;

const ANIM_DURATION = 250;

// ─── Types ───────────────────────────────────────────────────────────────────

export interface AccordionItemProps {
  /** Titulek položky (text nebo ReactNode, např. s Badge). */
  title: React.ReactNode;
  /** Obsah zobrazený po rozbalení. */
  children: React.ReactNode;
  /**
   * Identifikátor položky pro řízený `Accordion` (`value` / `onChange`).
   * Bez `id` se použije index položky jako string.
   */
  id?: string;
  /** Ikona vlevo před titulkem. */
  icon?: React.ReactNode;
  /** Obsah vpravo v hlavičce (badge, počet, akce) — mimo klikací plochu chevronu. */
  extra?: React.ReactNode;
  /** Při `true` bude položka výchozně rozbalena. @default false */
  defaultOpen?: boolean;
  /** Zakáže interakci s položkou. @default false */
  disabled?: boolean;
}

export interface AccordionProps {
  /**
   * Potomci — typicky komponenty `<AccordionItem>`.
   */
  children: React.ReactNode;
  /** Povolí více současně otevřených položek. @default false */
  multiple?: boolean;
  /** Řízený seznam otevřených položek (`id` položek). */
  value?: string[];
  /** Výchozí otevřené položky pro neřízený režim (doplňuje `defaultOpen` na položkách). */
  defaultValue?: string[];
  /** Voláno při změně otevřených položek. */
  onChange?: (open: string[]) => void;
  /**
   * Velikost hlaviček.
   * - `'md'` — 15px písmo, odsazení 14 x 16 px
   * - `'sm'` — kompaktní: 13px písmo, odsazení 8 x 12 px
   * @default 'md'
   */
  size?: 'sm' | 'md';
  /** Dodatečná CSS třída. */
  className?: string;
  /** Další inline styly. */
  style?: React.CSSProperties;
}

const sizeConfig = {
  md: { fontSize: 15, padding: '14px 16px', extraPad: 16, chevron: 16, bodyPad: '10px 16px 16px' },
  sm: { fontSize: 13, padding: '8px 12px', extraPad: 12, chevron: 14, bodyPad: '8px 12px 12px' },
} as const;

// ─── AccordionItem ───────────────────────────────────────────────────────────

/**
 * Položka akordéonu. Používejte uvnitř `<Accordion>`.
 *
 * @example
 * ```tsx
 * <AccordionItem title="Sekce 1" extra={<Badge label="8 kroků" size="sm" variant="neutral" />}>
 *   Obsah první sekce.
 * </AccordionItem>
 * ```
 */
export const AccordionItem: React.FC<
  AccordionItemProps & {
    /** @internal Řízeno rodičem Accordion. */
    _controlled?: boolean;
    /** @internal */
    _open?: boolean;
    /** @internal */
    _onToggle?: () => void;
    /** @internal */
    _size?: 'sm' | 'md';
  }
> = ({
  title,
  children,
  icon,
  extra,
  defaultOpen = false,
  disabled = false,
  _controlled,
  _open,
  _onToggle,
  _size = 'md',
}) => {
  const sc = sizeConfig[_size];
  const theme = useTheme();
  const t = tokens[theme];
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : ANIM_DURATION;

  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = _controlled ? !!_open : internalOpen;

  const contentRef = useRef<HTMLDivElement>(null);
  // 'none' po doběhnutí animace = obsah se může měnit bez ořezu (dynamická data, vnořený accordion)
  const [maxHeight, setMaxHeight] = useState<string>(isOpen ? 'none' : '0px');
  const mountedRef = useRef(false);

  // Sbalený obsah nesmí jít vybrat Tabem. `inert` není v typech Reactu 18, proto přes ref.
  useIsomorphicLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    if (isOpen) el.removeAttribute('inert');
    else el.setAttribute('inert', '');
  }, [isOpen]);

  useIsomorphicLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    const h = el.scrollHeight;
    // Bez layoutu (jsdom) nebo bez animace rovnou cílový stav
    if (h === 0 || duration === 0) {
      setMaxHeight(isOpen ? 'none' : '0px');
      return;
    }
    if (isOpen) {
      setMaxHeight(`${h}px`);
      const timer = setTimeout(() => setMaxHeight('none'), duration);
      return () => clearTimeout(timer);
    }
    // Zavření: z 'none' nejdřív na px, v dalším snímku na 0, aby transition proběhla
    setMaxHeight(`${h}px`);
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setMaxHeight('0px'));
    });
    return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2); };
  }, [isOpen, duration]);

  const handleToggle = useCallback(() => {
    if (disabled) return;
    if (_controlled && _onToggle) {
      _onToggle();
    } else {
      setInternalOpen((v) => !v);
    }
  }, [disabled, _controlled, _onToggle]);

  return (
    <div
      style={{
        borderBottom: `1px solid ${t.border}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          type="button"
          disabled={disabled}
          aria-expanded={isOpen}
          onClick={handleToggle}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            flex: 1,
            minWidth: 0,
            padding: sc.padding,
            border: 'none',
            background: 'transparent',
            cursor: disabled ? 'not-allowed' : 'pointer',
            fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
            fontSize: `${sc.fontSize}px`,
            fontWeight: 500,
            color: disabled ? t.textDisabled : t.text,
            lineHeight: 'normal',
            textAlign: 'left',
            outline: 'none',
            transition: 'background-color 0.12s ease',
          }}
          onMouseEnter={(e) => {
            if (!disabled) e.currentTarget.style.backgroundColor = t.hoverBg;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
            {icon && <span style={{ display: 'flex', alignItems: 'center', flexShrink: 0, color: t.icon }}>{icon}</span>}
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1 }}>{title}</span>
          </span>
          <CaretDownIcon size={sc.chevron} color={disabled ? t.chevronDisabled : t.chevron} style={{ transition: 'transform 0.25s ease', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }} />
        </button>
        {extra && (
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, paddingRight: `${sc.extraPad}px` }}
            onClick={(e) => e.stopPropagation()}
          >
            {extra}
          </div>
        )}
      </div>

      <div
        ref={contentRef}
        style={{
          overflow: 'hidden',
          maxHeight,
          transition: duration ? `max-height ${duration}ms ease` : 'none',
        }}
        aria-hidden={!isOpen}
      >
        <div
          style={{
            padding: sc.bodyPad,
            fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
            fontSize: '14px',
            lineHeight: '1.5',
            color: t.textSecondary,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

AccordionItem.displayName = 'AccordionItem';

// ─── Accordion ───────────────────────────────────────────────────────────────

/**
 * Akordéon dle SM-UI design systému.
 *
 * Obalí skupinu `<AccordionItem>` a řídí jejich otevírání.
 * Ve výchozím stavu se otevře vždy pouze jedna položka najednou.
 * Pro více současně otevřených položek nastavte `multiple`.
 * Otevřené položky lze řídit přes `value` / `onChange` (podle `id` položek).
 *
 * @example
 * ```tsx
 * <Accordion>
 *   <AccordionItem title="Sekce 1">Obsah 1</AccordionItem>
 *   <AccordionItem title="Sekce 2" defaultOpen>Obsah 2</AccordionItem>
 * </Accordion>
 *
 * // Řízený
 * <Accordion multiple value={open} onChange={setOpen}>
 *   <AccordionItem id="a" title="A">…</AccordionItem>
 *   <AccordionItem id="b" title="B">…</AccordionItem>
 * </Accordion>
 * ```
 */
export const Accordion: React.FC<AccordionProps> = ({
  children,
  multiple = false,
  value,
  defaultValue,
  onChange,
  size = 'md',
  className,
  style,
}) => {
  const theme = useTheme();
  const t = tokens[theme];

  const items = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<AccordionItemProps> =>
      React.isValidElement(child)
  );

  const itemId = (item: React.ReactElement<AccordionItemProps>, idx: number) => item.props.id ?? String(idx);

  const isControlled = value !== undefined;
  const [internalOpen, setInternalOpen] = useState<string[]>(() => {
    if (defaultValue) return defaultValue;
    return items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => item.props.defaultOpen)
      .map(({ item, idx }) => itemId(item, idx));
  });
  const openIds = isControlled ? value : internalOpen;

  // Neřízený režim: změna `defaultOpen` u položky ji otevře / zavře
  const prevDefaults = useRef<Record<string, boolean>>({});
  useEffect(() => {
    const prev = prevDefaults.current;
    const next: Record<string, boolean> = {};
    let toOpen: string[] = [];
    let toClose: string[] = [];
    items.forEach((item, idx) => {
      const id = itemId(item, idx);
      const d = !!item.props.defaultOpen;
      next[id] = d;
      if (id in prev && prev[id] !== d) (d ? toOpen : toClose).push(id);
    });
    prevDefaults.current = next;
    if (isControlled || (!toOpen.length && !toClose.length)) return;
    setInternalOpen((cur) => {
      let res = cur.filter((x) => !toClose.includes(x));
      if (!multiple && toOpen.length) toOpen = [toOpen[toOpen.length - 1]];
      const add = toOpen.filter((x) => !res.includes(x));
      res = multiple ? [...res, ...add] : add.length ? add : res;
      return res;
    });
  });

  const handleToggle = useCallback(
    (id: string) => {
      const next = openIds.includes(id)
        ? openIds.filter((x) => x !== id)
        : multiple ? [...openIds, id] : [id];
      if (!isControlled) setInternalOpen(next);
      onChange?.(next);
    },
    [openIds, multiple, isControlled, onChange]
  );

  return (
    <div
      className={className}
      style={{
        backgroundColor: t.background,
        border: `1px solid ${t.border}`,
        borderRadius: '12px',
        overflow: 'hidden',
        ...style,
      }}
    >
      {items.map((item, idx) => {
        const id = itemId(item, idx);
        return React.cloneElement(item, {
          key: id,
          _controlled: true,
          _open: openIds.includes(id),
          _onToggle: () => handleToggle(id),
          _size: size,
        } as any);
      })}
    </div>
  );
};

Accordion.displayName = 'Accordion';
