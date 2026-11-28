import { useEffect } from 'react';

/** Reveal every `.reveal` element once as it enters the viewport (sets data-in). Re-runs when `key` changes. */
export function useRevealAll(key) {
  useEffect(() => {
    // The revealed state lives in a data attribute, not a class, so React re-rendering className
    // (for example when a service group opens) never hides an element again.
    const els = document.querySelectorAll('.reveal:not([data-in])');
    const show = (el) => { el.dataset.in = ''; };
    if (!('IntersectionObserver' in window)) {
      els.forEach(show);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { show(en.target); io.unobserve(en.target); }
      }),
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}
