import Icon from './Icons.jsx';

export function Eyebrow({ children, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[13px] font-semibold text-muted ${className}`}>
      <span aria-hidden="true" className="h-px w-6 bg-accent" />
      {children}
    </span>
  );
}

export function SectionLabel({ icon, children }) {
  return (
    <h2 className="flex items-center gap-2.5 type-label text-muted">
      <Icon name={icon} className="h-4 w-4 shrink-0 text-accent" />
      <span>{children}</span>
      <span aria-hidden="true" className="ml-2 h-px flex-1 bg-line/70" />
    </h2>
  );
}

export const tagTones = ['blue', 'red', 'green', 'amber'];

export function Tag({ children, tone, compact = false }) {
  const style = tone ? { '--tag-tone': `rgb(var(--tone-${tone}))` } : undefined;

  return (
    <span
      className={`skill-tag inline-flex items-center gap-1.5 rounded-pill bg-[var(--fill)] text-[13px] font-medium text-muted ${
        compact ? 'px-2.5 py-1' : 'px-3 py-1.5'
      }`}
      style={style}
    >
      {tone ? (
        <span
          aria-hidden="true"
          className={`skill-dot${compact ? ' skill-dot--compact' : ''}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function AvatarFrame({ image, alt, chip, size = 'desktop' }) {
  return (
    <div className={`portrait-canvas${size === 'mobile' ? ' portrait-canvas--mobile' : ''}`}>
      {image ? (
        <img
          src={image}
          alt={alt}
          decoding="async"
          fetchPriority="high"
        />
      ) : (
        <span className="portrait-mark" aria-hidden="true">
          M
        </span>
      )}
      {chip ? <span className="portrait-chip">{chip}</span> : null}
    </div>
  );
}

export function PrimaryButton({ children, full = false, className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`pressable press-glow arrow-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-pill bg-accent px-7 text-[15px] font-semibold text-on-accent hover:brightness-110 ${
        full ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function GhostButton({ children, full = false, className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`pressable arrow-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-pill text-[15px] font-semibold text-accent hover:opacity-70 ${
        full ? 'w-full border border-line bg-surface' : 'px-2'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Field({ label, name, type = 'text', placeholder, rows, required = false }) {
  const controlClass =
    'w-full rounded-md border border-line bg-surface px-4 py-3.5 text-[15px] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/15';

  return (
    <label className="block">
      <span className="mb-2.5 block text-[13px] font-semibold text-ink">{label}</span>
      {rows ? (
        <textarea
          name={name}
          rows={rows}
          placeholder={placeholder}
          required={required}
          className={`${controlClass} resize-y`}
        />
      ) : (
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          autoComplete={type === 'email' ? 'email' : 'name'}
          className={controlClass}
        />
      )}
    </label>
  );
}
