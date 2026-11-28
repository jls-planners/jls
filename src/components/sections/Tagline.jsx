import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion';
import { useLang } from '../../i18n/LanguageContext';

/** Strips trailing punctuation only, so Telugu letters survive the comparison. */
const bare = (w) => w.replace(/[.,!?]+$/, '').toLowerCase();

/** B11 tagline: each word moves from muted to full colour in reading order as the block scrolls through. */
export default function Tagline() {
  const { t, c, lang } = useLang();
  const lines = t('tagline.lines');
  const accent = t('tagline.accent').map(bare);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const words = el.querySelectorAll('.w');
    if (prefersReducedMotion()) { words.forEach((w) => w.classList.add('on')); return undefined; }
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.45;
      const p = Math.max(0, Math.min(1, (start - r.top) / (start - end + r.height)));
      const count = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < count));
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [lang]);

  return (
    <section className="tagline" aria-label={t('tagline.label')}>
      <div className="container">
        <p className="heading-1" ref={ref} key={lang}>
          {lines.map((line, li) => (
            <span key={li}>
              {/* each entry is a group kept on one line so short words never sit alone */}
              {line.map((group, gi) => (
                <span key={gi} className="nw">
                  {group.split(' ').map((w, wi, arr) => (
                    <span key={wi}>
                      <span className={`w${accent.includes(bare(w)) ? ' accent' : ''}`}>{w}</span>
                      {wi < arr.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </span>
              )).reduce((acc, el, i) => (i ? [...acc, ' ', el] : [el]), [])}
              {li < lines.length - 1 && <br />}
            </span>
          ))}
        </p>
        <div className="sig reveal">
          {c.ENGINEER.photo
            ? <img className="sig-avatar" src={c.ENGINEER.photo} alt="" width="40" height="40" loading="lazy" />
            : <img src="/images/jls-mark.png" alt="" width="68" height="32" />}
          <span className="caption-1">{t('tagline.sig', { name: c.ENGINEER.name })}</span>
        </div>
      </div>
    </section>
  );
}
