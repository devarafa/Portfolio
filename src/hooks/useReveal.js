import { useEffect } from 'react';

export default function useReveal(selector = '[data-reveal]') {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(selector));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -24px 0px' },
    );

    // Drop the observer if the page is being discarded on mobile Safari.
    const handlePageHide = () => observer.disconnect();
    window.addEventListener('pagehide', handlePageHide, { once: true });

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [selector]);
}
