import { navLinks } from '../data/navigation.js';
import Icon from './Icons.jsx';

export default function MobileNav({ view, onNavigate }) {
  const activeIndex = Math.max(0, navLinks.findIndex((link) => link.id === view));

  return (
    <nav
      aria-label="Mobile primary navigation"
      style={{ '--active-offset': `calc(${activeIndex} * (100% + 4px))` }}
      className="bottom-nav mobile-dock glass-chrome fixed left-1/2 z-50 grid w-[calc(100%-2rem)] max-w-md grid-cols-4 gap-1 rounded-pill p-2 select-none md:hidden"
    >
      <span aria-hidden="true" className="mobile-dock-pill" />

      {navLinks.map((link) => {
        const isActive = view === link.id;

        return (
          <button
            key={link.id}
            type="button"
            onClick={() => onNavigate(link.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`mobile-nav-item flex flex-col items-center gap-1 rounded-[18px] px-1 py-2.5 text-[10px] font-semibold ${
              isActive ? 'text-accent' : 'text-muted'
            }`}
          >
            <Icon name={link.icon} className="mobile-nav-icon h-5 w-5" />
            <span>{link.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
