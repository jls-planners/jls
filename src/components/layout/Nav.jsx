import { useEffect, useState } from 'react';
import { ArrowLeft } from '@phosphor-icons/react';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLang } from '../../i18n/LanguageContext';
import LangToggle from './LangToggle';

const LINK_IDS = [
  ['services', 'services'],
  ['plot-check', 'plotCheck'],
  ['process', 'process'],
  ['about', 'about'],
  ['location', 'location'],
  ['faq', 'faq'],
];

export default function Nav({ home = true }) {
  const { t, c, to } = useLang();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(home ? LINK_IDS.map(([id]) => id) : []);
  const step = Math.min(60, 400 / (LINK_IDS.length + 2));

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = (m) => { if (m.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  return (
    <>
      <div className="nav-wrap">
        <nav className="nav" aria-label={t('nav.main')}>
          <a className="nav-brand" href={home ? '#top' : to('/')} aria-label={t('common.homeLabel')}>
            <img src="/images/jls-mark.png" alt="" width="68" height="32" />
            <span>
              <span className="title-4">{t('common.brandSub')}</span>
              <span className="caption-5">{t('common.licensedShort')}</span>
            </span>
          </a>
          {home ? (
            <>
              <div className="nav-links">
                {LINK_IDS.map(([id, key]) => (
                  <a key={id} className="title-4" href={`#${id}`} aria-current={active === id ? 'true' : undefined}>{t(`nav.${key}`)}</a>
                ))}
              </div>
              <div className="nav-cta">
                <LangToggle className="nav-lang-desktop" />
                <LangToggle variant="compact" className="nav-lang-mobile" />
                <a className="btn btn-primary button-sm" href="#contact">{t('nav.book')}</a>
                <button
                  className="menu-toggle" type="button" aria-label={open ? t('nav.close') : t('nav.open')}
                  aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}
                >
                  <span /><span /><span />
                </button>
              </div>
            </>
          ) : (
            <div className="nav-cta">
              <LangToggle variant="compact" />
              <a className="btn btn-ghost button-sm" href={to('/')}><ArrowLeft size={20} aria-hidden="true" />{t('nav.back')}</a>
            </div>
          )}
        </nav>
      </div>

      {home && (
        <div className="mobile-menu" id="mobile-menu" aria-hidden={!open} onClick={(e) => { if (e.target.closest('a')) setOpen(false); }}>
          {LINK_IDS.map(([id, key], i) => (
            <a key={id} className="m-link heading-5" href={`#${id}`} tabIndex={open ? 0 : -1}
              style={{ transitionDelay: open ? `${i * step}ms` : '0ms' }}>{t(`nav.${key}`)}</a>
          ))}
          <a className="btn btn-primary button-md" href="#contact" tabIndex={open ? 0 : -1}
            style={{ transitionDelay: open ? `${LINK_IDS.length * step}ms` : '0ms' }}>{t('nav.bookLong')}</a>
          <div className="m-lang" style={{ transitionDelay: open ? `${(LINK_IDS.length + 1) * step}ms` : '0ms' }}>
            <LangToggle />
          </div>
          <p className="m-contact caption-2">{t('nav.office', { address: c.ADDRESS.oneLine })}</p>
        </div>
      )}
    </>
  );
}
