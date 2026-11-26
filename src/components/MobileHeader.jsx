import { navLinks } from '../data/navigation.js';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export default function MobileHeader({ view, theme, onToggleTheme, onNavigate }) {
  const label = navLinks.find((link) => link.id === view)?.label ?? 'Home';

  return (
    <header className="relative z-30 shrink-0 px-4 pt-3 md:hidden">
      <div className="glass-chrome glass-edge flex h-[56px] items-center gap-3 rounded-[20px] px-3">
        <Logo onNavigate={onNavigate} compact />
        <div className="flex min-w-0 flex-col leading-tight">
          <span className="type-caption text-[10px]">Portfolio</span>
          <strong className="truncate text-[14px] font-semibold text-ink">{label}</strong>
        </div>
        <div className="ml-auto">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
