import { useEffect, useState } from 'react';

/** True while the element with the given id is on screen. */
export function useInView(id, threshold = 0.05) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([en]) => setInView(en.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [id, threshold]);
  return inView;
}
