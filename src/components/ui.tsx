import { useRef, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { useApp } from '../lib/context';
import { delay, type Route } from '../lib/site';

/* ---------- ikona strzałki ---------- */
const ARROWS = {
  r: 'M3 8h10M9 4l4 4-4 4',
  ur: 'M5 11l6-6M6 5h5v5',
  d: 'M8 3v10M4 9l4 4 4-4',
  l: 'M13 8H3M7 4L3 8l4 4',
};
export const Arrow = ({ to }: { to: keyof typeof ARROWS }) => (
  <svg
    className={`ar ${to}`}
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={ARROWS[to]} />
  </svg>
);

/* ---------- przyciski i linki ---------- */
type ButtonStyle = { variant?: 'primary' | 'secondary' | 'plain'; small?: boolean; magnetic?: boolean };
const btn = ({ variant = 'primary', small }: ButtonStyle, extra = '') =>
  ['btn', { primary: 'p', secondary: 's', plain: '' }[variant], small && 'sm', extra].filter(Boolean).join(' ');
const mag = (on?: boolean) => (on ? { 'data-mag': '' } : {});

/** Link do podstrony serwisu */
export function RouteLink({ to, onClick, ...rest }: { to: Route } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { navigate } = useApp();
  return (
    <a
      {...rest}
      href={`#${to}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        onClick?.(e);
        navigate(to);
      }}
    />
  );
}

export const ButtonRoute = ({
  to,
  className,
  children,
  variant,
  small,
  magnetic,
}: ButtonStyle & { to: Route; className?: string; children: ReactNode }) => (
  <RouteLink to={to} className={btn({ variant, small }, className)} {...mag(magnetic)}>
    {children}
  </RouteLink>
);

export const ButtonLink = ({
  href,
  children,
  variant,
  small,
  magnetic,
}: ButtonStyle & { href: string; children: ReactNode }) => (
  <a className={btn({ variant, small })} href={href} target="_blank" rel="noopener" {...mag(magnetic)}>
    {children}
  </a>
);

/** Przycisk, którego strona docelowa jeszcze nie istnieje */
export const ButtonSoon = ({ children, variant, small }: ButtonStyle & { children: ReactNode }) => (
  <span className={btn({ variant, small })} data-soon="" aria-disabled="true">
    {children}
  </span>
);

/** Pobranie CV. Gdy PDF będzie w public/, wystarczy zmienić ten jeden komponent. */
export function CvButton({
  children,
  className,
  ...style
}: ButtonStyle & { children?: ReactNode; className?: string }) {
  const { T, toast } = useApp();
  return (
    <button
      type="button"
      className={className ?? btn({ variant: 'secondary', ...style })}
      {...mag(style.magnetic)}
      onClick={() => toast(T('CV w PDF pojawi się tu wkrótce', 'The PDF CV will be available here soon'))}
    >
      {children ?? (
        <>
          {T('Pobierz CV', 'Download CV')}
          <Arrow to="d" />
        </>
      )}
    </button>
  );
}

/** Przycisk „Zobacz case study”: aktywny tylko, gdy case study jest gotowe */
export function CaseButton({ ready }: { ready?: boolean }) {
  const { T, openCase } = useApp();
  const ref = useRef<HTMLAnchorElement>(null);
  const label = (
    <>
      {T('Zobacz case study', 'View case study')}
      <Arrow to="r" />
    </>
  );
  if (!ready)
    return (
      <span className={btn({ small: true })} aria-disabled="true">
        {label}
      </span>
    );
  return (
    <a
      ref={ref}
      className={btn({ small: true })}
      href="#balanse"
      onClick={(e) => {
        e.preventDefault();
        openCase(ref.current!.closest<HTMLElement>('.fc,.gc') ?? ref.current!);
      }}
    >
      {label}
    </a>
  );
}

/* ---------- drobne elementy ---------- */
export const Tag = ({
  children,
  tone = '',
  style,
}: {
  children: ReactNode;
  tone?: '' | 'a' | 'pe' | 'li';
  style?: CSSProperties;
}) => (
  <span className={`tag ${tone}`.trim()} style={style}>
    {children}
  </span>
);
export const LiveDot = () => <i className="dot" />;

export const Tags = ({ items, tone }: { items: ReactNode[]; tone?: '' | 'a' | 'pe' | 'li' }) => (
  <>
    {items.map((item, i) => (
      <Tag key={i} tone={tone}>
        {item}
      </Tag>
    ))}
  </>
);

/* ---------- dekoracje ---------- */
export const Sparkle = ({
  size,
  color = 'accent-violet',
  style,
}: {
  size: number;
  /** Końcówka tokenu koloru, np. accent-coral */
  color?: string;
  style: CSSProperties;
}) => (
  <span
    className="spk"
    aria-hidden="true"
    style={{ width: size, height: size, background: `var(--color-${color})`, ...style }}
  />
);
export const Wave = ({ color, className, style }: { color: string; className?: string; style?: CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 164 34" fill="none" aria-hidden="true">
    <path
      d="M2 17C13.4-3 24.9-3 42 17 53.4 37 70.6 37 82 17 93.4-3 110.6-3 122 17 133.4 37 150.6 37 162 17"
      stroke={`var(--color-${color})`}
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);
export const Blob = ({
  color,
  w,
  h,
  opacity = 1,
  style,
}: {
  color: string;
  w: number;
  h: number;
  opacity?: number;
  style: CSSProperties;
}) => <div className="blob" style={{ background: `var(--color-${color})`, width: w, height: h, opacity, ...style }} />;
export const Dots = ({ style }: { style: CSSProperties }) => <div className="dots" style={style} />;

/* ---------- nagłówki ---------- */
export const Lines = ({ items, base = 0 }: { items: ReactNode[]; base?: number }) => (
  <>
    {items.map((line, i) => (
      <span className="ln" key={i}>
        <span style={delay(base + i * 0.12)}>{line}</span>
      </span>
    ))}
  </>
);

export const SectionHeader = ({
  eyebrow,
  title,
  lead,
  className = 'sh rv',
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
}) => (
  <div className={className}>
    {eyebrow && <div className="eye">{eyebrow}</div>}
    <h2 className="h2">{title}</h2>
    {lead && <p className="lead">{lead}</p>}
  </div>
);
