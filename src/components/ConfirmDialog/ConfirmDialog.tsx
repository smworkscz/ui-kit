import React, { useState, useCallback, useRef, useEffect, createContext, useContext } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { Modal } from '../Modal';

// ─── Design tokens ──────────────────────────────────────────────────────────

const tokens = {
  dark: {
    titleText: '#ffffff',
    descriptionText: '#eaeaea',
    cancelBg: 'transparent',
    cancelHover: 'rgba(255,255,255,0.08)',
    cancelBorder: 'rgba(255,255,255,0.15)',
    cancelText: '#eaeaea',
    confirmBg: '#FC4F00',
    confirmHover: '#FF6D2A',
    confirmText: '#ffffff',
    dangerBg: '#EF3838',
    dangerHover: '#ff5252',
    dangerText: '#ffffff',
  },
  light: {
    titleText: '#1a1a1a',
    descriptionText: '#333333',
    cancelBg: 'transparent',
    cancelHover: 'rgba(0,0,0,0.05)',
    cancelBorder: 'rgba(0,0,0,0.12)',
    cancelText: '#333333',
    confirmBg: '#FC4F00',
    confirmHover: '#FF6D2A',
    confirmText: '#ffffff',
    dangerBg: '#EF3838',
    dangerHover: '#ff5252',
    dangerText: '#ffffff',
  },
} as const;

// ─── Types ──────────────────────────────────────────────────────────────────

/** Kontext předaný funkci `content` — umožňuje řídit dialog z vlastního obsahu. */
export interface ConfirmContentContext {
  /** Potvrdí dialog (stejné jako klik na potvrzovací tlačítko). */
  confirm: () => void;
  /** Zruší dialog. */
  cancel: () => void;
  /** Zapne / vypne potvrzovací tlačítko (např. type-to-confirm). */
  setConfirmDisabled: (disabled: boolean) => void;
}

export type ConfirmContent = React.ReactNode | ((ctx: ConfirmContentContext) => React.ReactNode);

export interface ConfirmDialogProps {
  /** Řídí zobrazení potvrzovacího dialogu. */
  open: boolean;
  /** Voláno při potvrzení akce. */
  onConfirm: () => void;
  /** Voláno při zrušení (zavření) dialogu. */
  onCancel: () => void;
  /** Titulek dialogu. */
  title: string;
  /** Volitelný popis akce. Text nebo ReactNode (seznam položek, zvýraznění…). */
  description?: React.ReactNode;
  /**
   * Vlastní obsah pod popisem (input pro type-to-confirm, checkbox…).
   * Funkce dostane `{ confirm, cancel, setConfirmDisabled }`.
   */
  content?: ConfirmContent;
  /** Zakáže potvrzovací tlačítko (např. dokud uživatel nepotvrdí vstup). @default false */
  confirmDisabled?: boolean;
  /** Text potvrzovacího tlačítka. @default 'Potvrdit' */
  confirmLabel?: string;
  /** Text zrušovacího tlačítka. @default 'Zrušit' */
  cancelLabel?: string;
  /** Varianta dialogu – 'danger' zvýrazní potvrzovací tlačítko červeně. @default 'default' */
  variant?: 'default' | 'danger';
  /** Stav načítání potvrzovacího tlačítka. @default false */
  loading?: boolean;
  /** z-index overlaye. Výchozí se počítá automaticky nad nadřazený overlay (Drawer, Modal). */
  zIndex?: number;
  /** Zavře dialog kliknutím na překryvnou vrstvu. @default true */
  closeOnOverlay?: boolean;
  /** Zavře dialog stisknutím klávesy Escape. @default true */
  closeOnEscape?: boolean;
  /** Umožní zavření dialogu jinak než tlačítky. @default true */
  dismissable?: boolean;
  /** Další inline styly. */
  style?: React.CSSProperties;
  /** Dodatečná CSS třída. */
  className?: string;
}

// ─── ConfirmDialog ──────────────────────────────────────────────────────────

/**
 * Předpřipravený modální dialog pro potvrzení akce.
 *
 * Interně používá komponentu `Modal`. Podporuje standardní a danger variantu
 * s volitelným stavem načítání. Otevřený z Draweru / Modalu se vždy vykreslí nad ním.
 *
 * @example
 * ```tsx
 * <ConfirmDialog
 *   open={isOpen}
 *   onConfirm={handleDelete}
 *   onCancel={() => setOpen(false)}
 *   title="Smazat položku?"
 *   description="Tato akce je nevratná."
 *   variant="danger"
 * />
 *
 * // Type-to-confirm
 * <ConfirmDialog
 *   open={open}
 *   title="Smazat projekt?"
 *   confirmDisabled
 *   content={({ setConfirmDisabled }) => (
 *     <Input placeholder={slug} onChange={(e) => setConfirmDisabled(e.target.value !== slug)} />
 *   )}
 *   …
 * />
 * ```
 */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onConfirm,
  onCancel,
  title,
  description,
  content,
  confirmDisabled = false,
  confirmLabel = 'Potvrdit',
  cancelLabel = 'Zrušit',
  variant = 'default',
  loading = false,
  zIndex,
  closeOnOverlay = true,
  closeOnEscape = true,
  dismissable = true,
  style,
  className,
}) => {
  const theme = useTheme();
  const t = tokens[theme];

  const [cancelHovered, setCancelHovered] = useState(false);
  const [confirmHovered, setConfirmHovered] = useState(false);
  const [contentDisabled, setContentDisabled] = useState(false);

  // Reset stavu z obsahu při každém otevření
  useEffect(() => {
    if (open) setContentDisabled(false);
  }, [open]);

  const isDanger = variant === 'danger';
  const confirmBg = isDanger
    ? confirmHovered ? t.dangerHover : t.dangerBg
    : confirmHovered ? t.confirmHover : t.confirmBg;
  const confirmTextColor = isDanger ? t.dangerText : t.confirmText;
  const isConfirmDisabled = loading || confirmDisabled || contentDisabled;

  const ctx: ConfirmContentContext = {
    confirm: () => { if (!isConfirmDisabled) onConfirm(); },
    cancel: onCancel,
    setConfirmDisabled: setContentDisabled,
  };

  return (
    <Modal
      open={open}
      onClose={onCancel}
      title={title}
      size="sm"
      zIndex={zIndex}
      closeOnOverlay={closeOnOverlay}
      closeOnEscape={closeOnEscape}
      dismissable={dismissable}
      className={className}
      style={style}
      footer={
        <>
          {/* Tlačítko Zrušit */}
          <button
            type="button"
            onClick={onCancel}
            onMouseEnter={() => setCancelHovered(true)}
            onMouseLeave={() => setCancelHovered(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px 16px',
              background: cancelHovered ? t.cancelHover : t.cancelBg,
              border: `1px solid ${t.cancelBorder}`,
              borderRadius: '6px',
              cursor: 'pointer',
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: '14px',
              fontWeight: 500,
              color: t.cancelText,
              lineHeight: 'normal',
              transition: 'background-color 0.12s ease',
            }}
          >
            {cancelLabel}
          </button>

          {/* Tlačítko Potvrdit */}
          <button
            type="button"
            onClick={onConfirm}
            disabled={isConfirmDisabled}
            onMouseEnter={() => setConfirmHovered(true)}
            onMouseLeave={() => setConfirmHovered(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px 16px',
              background: confirmBg,
              border: 'none',
              borderRadius: '6px',
              cursor: isConfirmDisabled ? 'not-allowed' : 'pointer',
              fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
              fontSize: '14px',
              fontWeight: 500,
              color: confirmTextColor,
              lineHeight: 'normal',
              opacity: isConfirmDisabled ? 0.6 : 1,
              transition: 'background-color 0.12s ease, opacity 0.12s ease',
            }}
          >
            {loading ? 'Zpracovávám...' : confirmLabel}
          </button>
        </>
      }
    >
      {description && (
        <div
          style={{
            margin: 0,
            fontFamily: "var(--sm-ui-font, 'Zalando Sans', sans-serif)",
            fontSize: '14px',
            lineHeight: '1.6',
            color: t.descriptionText,
          }}
        >
          {description}
        </div>
      )}
      {content && (
        <div style={{ marginTop: description ? '16px' : 0 }}>
          {typeof content === 'function' ? content(ctx) : content}
        </div>
      )}
    </Modal>
  );
};

ConfirmDialog.displayName = 'ConfirmDialog';

// ─── Imperativní API (useConfirm) ─────────────────────────────────────────────

/** Nastavení předaná do imperativního `confirm()`. */
export interface ConfirmOptions {
  /** Titulek dialogu. */
  title: string;
  /** Volitelný popis akce. Text nebo ReactNode. */
  description?: React.ReactNode;
  /**
   * Vlastní obsah pod popisem. Funkce dostane `{ confirm, cancel, setConfirmDisabled }`,
   * takže lze potvrzení podmínit vstupem (type-to-confirm).
   */
  content?: ConfirmContent;
  /** Počáteční stav potvrzovacího tlačítka. @default false */
  confirmDisabled?: boolean;
  /** Text potvrzovacího tlačítka. @default 'Potvrdit' */
  confirmLabel?: string;
  /** Text zrušovacího tlačítka. @default 'Zrušit' */
  cancelLabel?: string;
  /** Varianta dialogu – 'danger' zvýrazní potvrzovací tlačítko červeně. @default 'default' */
  variant?: 'default' | 'danger';
  /** Umožní zavření dialogu overlay klikem / Escape (= zrušení). @default true */
  dismissable?: boolean;
}

interface ConfirmContextValue {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
}

const ConfirmContext = createContext<ConfirmContextValue | null>(null);

/**
 * Poskytuje imperativní `confirm()` přes hook `useConfirm()`.
 * Vykresluje jeden sdílený `ConfirmDialog`. Umístěte **jednou** blízko kořene
 * aplikace (typicky vedle `ToasterProvider`).
 *
 * @example
 * ```tsx
 * <ConfirmProvider>
 *   <App />
 * </ConfirmProvider>
 * ```
 */
export const ConfirmProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const [open, setOpen] = useState(false);
  const resolveRef = useRef<((value: boolean) => void) | null>(null);

  const confirm = useCallback((opts: ConfirmOptions): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      // If a confirm is already pending, settle it as cancelled before
      // replacing it, so its awaiter never hangs.
      resolveRef.current?.(false);
      resolveRef.current = resolve;
      setOptions(opts);
      setOpen(true);
    });
  }, []);

  // Resolve and start the close animation. `options` is intentionally kept so
  // the dialog content does not flash empty while it animates out.
  const finish = useCallback((result: boolean) => {
    setOpen(false);
    resolveRef.current?.(result);
    resolveRef.current = null;
  }, []);

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
      <ConfirmDialog
        open={open}
        onConfirm={() => finish(true)}
        onCancel={() => finish(false)}
        title={options?.title ?? ''}
        description={options?.description}
        content={options?.content}
        confirmDisabled={options?.confirmDisabled}
        confirmLabel={options?.confirmLabel}
        cancelLabel={options?.cancelLabel}
        variant={options?.variant}
        dismissable={options?.dismissable}
      />
    </ConfirmContext.Provider>
  );
};

/**
 * Vrací funkci `confirm(options): Promise<boolean>` pro imperativní potvrzení.
 * Musí být volán uvnitř stromu `<ConfirmProvider>`.
 *
 * @throws Při volání mimo `<ConfirmProvider>`.
 *
 * @example
 * ```tsx
 * const confirm = useConfirm();
 * const ok = await confirm({ title: 'Smazat položku?', variant: 'danger' });
 * if (ok) await deleteItem();
 * ```
 */
export const useConfirm = (): ((options: ConfirmOptions) => Promise<boolean>) => {
  const ctx = useContext(ConfirmContext);
  if (!ctx) {
    throw new Error(
      '[sm-ui] useConfirm() musí být volán uvnitř <ConfirmProvider>. ' +
        'Obalte kořen vaší aplikace pomocí <ConfirmProvider>.',
    );
  }
  return ctx.confirm;
};
