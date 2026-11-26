import Icon from './Icons.jsx';

export default function ThemeToggle({ theme, onToggle, variant = 'round' }) {
  const isDark = theme === 'dark';
  const label = `Current theme: ${isDark ? 'Dark' : 'Light'}. Switch to ${
    isDark ? 'light' : 'dark'
  } mode`;

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={label}
        className="pressable inline-flex min-h-10 items-center gap-2 rounded-pill bg-[var(--fill)] px-3.5 text-[13px] font-semibold text-ink hover:bg-[var(--fill-strong)]"
      >
        <Icon name={isDark ? 'moon' : 'sun'} className="h-4 w-4 text-accent" />
        <span>{isDark ? 'Dark' : 'Light'}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="pressable grid h-10 w-10 place-items-center rounded-pill bg-[var(--fill)] text-ink hover:bg-[var(--fill-strong)]"
    >
      <Icon name={isDark ? 'moon' : 'sun'} className="h-[18px] w-[18px] text-accent" />
    </button>
  );
}
