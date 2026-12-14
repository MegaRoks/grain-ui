import * as React from 'react';
import { Icon } from '../../core/Icon';

const TONE = {
  info: { icon: 'info', color: 'var(--text-muted)' },
  success: { icon: 'circle-check', color: 'var(--status-success-icon)' },
  warning: { icon: 'triangle-alert', color: 'var(--status-warning-icon)' },
  error: { icon: 'circle-x', color: 'var(--status-danger-icon)' },
  loading: { icon: 'loader-circle', color: 'var(--text-muted)' },
} as const;

export interface ToastProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: keyof typeof TONE;
  /** Контрол справа, обычно ghost sm Button. */
  action?: React.ReactNode;
  /** false проигрывает exit-переход (держите узел ~400ms). */
  open?: boolean;
  /** Индекс в столбце: 0 — нижний, самый новый. Задаётся Toaster. */
  depth?: number;
  /** Сдвиг вверх от нижнего края столбца, px. Задаётся Toaster. */
  offset?: number;
  onDismiss?: () => void;
  dismissLabel?: string;
  style?: React.CSSProperties;
}

/** Уведомление. CSS-переходы (не keyframes) — быстрые вставки перенаправляются плавно. */
export const Toast = React.forwardRef<HTMLDivElement, ToastProps>(function Toast(
  { title, description, tone = 'info', action, open = true, depth = 0, offset = 0, onDismiss, dismissLabel = 'Скрыть', style },
  ref,
) {
  const t = TONE[tone] ?? TONE.info;
  return (
    <div
      ref={ref}
      className="gr-toast"
      role={tone === 'error' ? 'alert' : 'status'}
      data-state={open ? 'open' : 'closed'}
      style={{
        transform: open ? 'translateY(' + -offset + 'px)' : undefined,
        zIndex: 10 - depth,
        ...style,
      }}
    >
      <span className="gr-toast__icon" style={{ color: t.color }}>
        <Icon name={t.icon} size={15} style={tone === 'loading' ? { animation: 'gr-spin 560ms linear infinite' } : undefined} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="gr-toast__title">{title}</div>
        {description ? <div className="gr-toast__desc">{description}</div> : null}
      </div>
      {action ? <div className="gr-toast__action">{action}</div> : null}
      {onDismiss ? (
        <button type="button" className="gr-iconbtn gr-iconbtn--sm" aria-label={dismissLabel} onClick={onDismiss}>
          <Icon name="x" size={13} />
        </button>
      ) : null}
    </div>
  );
});

export type ToastItem = ToastProps & { id: string | number };

export interface ToasterProps {
  /** Новые — первыми; у каждого нужен стабильный id. */
  toasts: ToastItem[];
  onDismiss?: (id: string | number) => void;
  /** Сколько тостов держать в DOM. */
  max?: number;
  style?: React.CSSProperties;
}

const GAP = 8;

/** Столбец уведомлений: новые — внизу, у угла; каждое целиком и со своим «Скрыть». */
export function Toaster({ toasts, onDismiss, max = 4, style }: ToasterProps) {
  const shown = toasts.slice(0, max);
  const nodes = React.useRef(new Map<string | number, HTMLDivElement>());
  const [heights, setHeights] = React.useState<Record<string, number>>({});

  React.useLayoutEffect(() => {
    const next: Record<string, number> = {};
    nodes.current.forEach((el, id) => {
      next[String(id)] = el.offsetHeight;
    });
    const same = Object.keys(next).length === Object.keys(heights).length && Object.entries(next).every(([k, v]) => heights[k] === v);
    if (!same) setHeights(next);
  });

  const offsets: number[] = [];
  let acc = 0;
  for (const t of shown) {
    offsets.push(acc);
    acc += (heights[String(t.id)] ?? 0) + GAP;
  }

  return (
    <div className="gr-toaster" aria-live="polite" style={{ ...(acc > 0 ? { height: acc - GAP } : null), ...style }}>
      {shown.map((t, i) => (
        <Toast
          key={t.id}
          {...t}
          ref={(el) => {
            if (el) nodes.current.set(t.id, el);
            else nodes.current.delete(t.id);
          }}
          depth={i}
          offset={offsets[i]}
          open={t.open !== false}
          onDismiss={onDismiss ? () => onDismiss(t.id) : undefined}
        />
      ))}
    </div>
  );
}
