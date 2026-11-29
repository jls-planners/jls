import { ArrowRight, Check, PhoneCall, WhatsappLogo, HandWaving, ClipboardText } from '@phosphor-icons/react';
import PlanDrawing from '../ui/PlanDrawing';
import { useLang } from '../../i18n/LanguageContext';

function EngineerCard() {
  const { t, c } = useLang();
  const { ENGINEER } = c;
  return (
    <aside className="eng-card reveal d2" aria-label={t('hero.cardLabel', { name: ENGINEER.name })}>
      <div className={`eng-cover${ENGINEER.cover ? ' photo' : ''}`}>
        {ENGINEER.cover ? (
          <picture>
            {ENGINEER.coverWebp && <source srcSet={ENGINEER.coverWebp} type="image/webp" />}
            <img src={ENGINEER.cover} alt={t('hero.portrait', { name: ENGINEER.name })} width="1200" height="1200" fetchpriority="high" />
          </picture>
        ) : (
          <PlanDrawing />
        )}
        <span className="status-pill caption-4 eng-status"><Check weight="bold" size={14} aria-hidden="true" />{t('hero.licensedPill')}</span>
        {ENGINEER.cover && (
          <span className="eng-logo-chip"><img src="/images/jls-logo.png" alt={t('common.logoAlt')} width="80" height="64" /></span>
        )}
      </div>
      <div className="eng-body">
        {!ENGINEER.cover && (
          <div className="eng-id">
            {ENGINEER.photo ? (
              <img className="eng-avatar" src={ENGINEER.photo} alt={t('hero.portrait', { name: ENGINEER.name })} width="88" height="88" />
            ) : (
              <span className="eng-avatar eng-initials heading-5" aria-hidden="true">{ENGINEER.initials}</span>
            )}
            <img className="eng-logo" src="/images/jls-logo.png" alt={t('common.logoAlt')} width="80" height="64" />
          </div>
        )}
        <div className="eng-name-row">
          <h2 className="heading-5 eng-name"><span className="nw">{t('hero.nameLine1')}</span> <span className="nw">{t('hero.nameLine2')}</span></h2>
          <p className="body-5 eng-role">{ENGINEER.role}</p>
        </div>
        <ul className="eng-roles">
          {c.LEAD_ROLES.map((r) => (
            <li key={r.icon} className="body-6">
              <Check weight="bold" size={16} aria-hidden="true" />
              <span><strong className="body-4">{r.title}</strong>, {r.text}</span>
            </li>
          ))}
        </ul>
        <div className="eng-actions">
          <a className="btn btn-ghost button-sm" href={`tel:${c.PHONE_E164}`}><PhoneCall size={20} aria-hidden="true" />{t('common.call')}</a>
          <a className="btn btn-wa button-sm" href={c.waHref()} target="_blank" rel="noopener noreferrer">
            <WhatsappLogo size={20} weight="fill" aria-hidden="true" />{t('common.whatsapp')}
          </a>
        </div>
      </div>
    </aside>
  );
}

export default function Hero() {
  const { t, c } = useLang();
  const { PRECHECK } = c;
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="badge caption-1 reveal">
            <span className="dot"><HandWaving weight="bold" size={16} aria-hidden="true" /></span>
            {t('hero.greeting')}
          </span>
          <h1 id="hero-title" className="heading-1 gradient-text reveal d1">
            <span className="nw">{t('hero.nameLine1')}</span><br />{t('hero.nameLine2')}
          </h1>
          <p className="hero-role title-1 reveal d1">{t('hero.role')}</p>
          <p className="sub title-2 reveal d2">{t('hero.sub')}</p>
          <p className="telugu body-5 reveal d2" lang={t('hero.altLang')}>{t('hero.altLine')}</p>
          <div className="hero-actions reveal d3">
            <a className="btn btn-primary btn-lg button-lg" href="#contact">{t('hero.book')} <ArrowRight size={20} aria-hidden="true" /></a>
            <a className="call body-2" href={`tel:${c.PHONE_E164}`}><PhoneCall size={20} aria-hidden="true" /><span>{t('hero.orCall', { phone: c.PHONE_DISPLAY })}</span></a>
          </div>
          <div className="hero-check reveal d3">
            <span className="hero-check-ic"><ClipboardText size={24} aria-hidden="true" /></span>
            <div className="hero-check-body">
              <p className="title-3">{t('hero.checkTitle')}</p>
              <p className="body-6 muted">{t('hero.checkText', { more: PRECHECK.checks.length - 4, docs: PRECHECK.send.length })}</p>
              <div className="hero-check-actions">
                <a className="btn btn-wa button-sm" href={c.waHref()} data-wa-template="precheck" target="_blank" rel="noopener noreferrer">
                  <WhatsappLogo size={20} weight="fill" aria-hidden="true" />{t('hero.sendDocs')}
                </a>
                <a className="hero-check-link button-sm" href="#plot-check">{t('hero.seeAll', { n: PRECHECK.checks.length })} <ArrowRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="proof reveal d3">
            <p className="caption-2 muted">{t('hero.proof')}</p>
          </div>
        </div>
        <EngineerCard />
      </div>
    </section>
  );
}
