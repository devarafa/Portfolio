import { useCallback, useEffect, useState } from 'react';

const VIEWS = ['home', 'resume', 'projects', 'contact'];

function readView() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VIEWS.includes(hash) ? hash : 'home';
}

export default function useHashView() {
  const [view, setView] = useState(readView);

  useEffect(() => {
    const handleHashChange = () => setView(readView());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextView) => {
    if (!VIEWS.includes(nextView)) return;

    if (window.location.hash !== `#${nextView}`) {
      window.location.hash = nextView;
    }

    setView(nextView);
  }, []);

  return [view, navigate];
}
