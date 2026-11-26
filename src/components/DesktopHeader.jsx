import { headerCta, navLinks } from '../data/navigation.js';
import Icon from './Icons.jsx';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function DesktopHeader({ view, theme, onToggleTheme, onNavigate }) {
  return (
    <header className="sticky top-3 z-40 hidden justify-center px-6 pt-3 md:flex">
      <div className="glass-chrome glass-edge flex h-[58px] w-full max-w-[1120px] items-center gap-3 rounded-pill px-3.5">
        <Logo onNavigate={onNavigate} compact />

        <span aria-hidden="true" className="mx-1 h-5 w-px bg-line/70" />

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-0.5 rounded-pill bg-[var(--fill)] p-1"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              aria-current={view === link.id ? 'page' : undefined}
              className={`pressable rounded-pill px-4 py-2 text-[13px] font-semibold ${
                view === link.id
                  ? 'bg-surface text-ink shadow-card'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="pill" />
          <button
            type="button"
            onClick={() => onNavigate(headerCta.view)}
            className="pressable press-glow arrow-btn inline-flex min-h-10 items-center gap-2 rounded-pill bg-accent px-4 text-[13px] font-semibold text-on-accent hover:brightness-110"
          >
            {headerCta.label}
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
