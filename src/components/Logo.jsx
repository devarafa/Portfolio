import { useEffect, useState } from 'react';

const VIEWS = ['home', 'resume', 'projects', 'contact'];

// Primary colors inside the mark only. Home stays mono (dark).
// Light theme uses a dark tile (bg-ink), so marks are lighter; dark theme flips it.
const COLORS = {
  light: {
    home: '#F5F5F7',
    resume: '#FF8A80',
    projects: '#81C995',
    contact: '#8AB4F8',
  },
  dark: {
    home: '#1D1D1F',
    resume: '#C5221F',
    projects: '#188038',
    contact: '#1A73E8',
  },
};

const BASE_A = 'M12 14 28 14 28 50 19 50Z';
const BASE_B = 'M52 14 36 14 36 50 45 50Z';

// Each section shifts the wedges slightly; home is the baseline.
// resume = wedges draw closer, projects = wedges open, contact = vertical offset.
const SHAPES = {
  home: { a: 'none', b: 'none' },
  resume: { a: 'translate(3px, 0)', b: 'translate(-3px, 0)' },
  projects: { a: 'translate(-4px, 0)', b: 'translate(4px, 0)' },
  contact: { a: 'translate(0, -4px)', b: 'translate(0, 4px)' },
};

const readTheme = () =>
  typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light'
    ? 'light'
    : 'dark';

export default function Logo({ onNavigate, compact = false }) {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (event) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate('home');
  };

  const hash =
    typeof window === 'undefined' ? '' : window.location.hash.replace('#', '').toLowerCase();
  const view = VIEWS.includes(hash) ? hash : 'home';

  const color = COLORS[theme][view];
  const shape = SHAPES[view] ?? SHAPES.home;

  const reduceMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <a
      href="#home"
      onClick={handleClick}
      aria-label="Mohamed — home"
      style={{
        color,
        transition: reduceMotion ? 'none' : 'color var(--dur-fast) var(--ease-standard)',
      }}
      className={`pressable grid shrink-0 place-items-center rounded-md bg-ink font-semibold tracking-[-0.08em] ${
        compact ? 'h-9 w-9' : 'h-10 w-10'
      }`}
    >
      <svg viewBox="0 0 64 64" width={compact ? 20 : 24} height={compact ? 20 : 24} aria-hidden="true">
        <g fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
          <path
            d={BASE_A}
            style={{
              transform: shape.a,
              transition: reduceMotion ? 'none' : 'transform var(--dur-fast) var(--ease-standard)',
            }}
          />
          <path
            d={BASE_B}
            style={{
              transform: shape.b,
              transition: reduceMotion ? 'none' : 'transform var(--dur-fast) var(--ease-standard)',
            }}
          />
        </g>
      </svg>
    </a>
  );
}
