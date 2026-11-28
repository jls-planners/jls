import { WhatsappLogo, Info } from '@phosphor-icons/react';
import { PlotCheckMap } from '../illustrations/Illustrations';
import Icon from '../ui/Icon';
import { useLang } from '../../i18n/LanguageContext';

/** Building permission plot check: what to send and the seven checks done before you apply. Charges are not shown. */
export default function PlotCheck() {
  const { t, c } = useLang();
  const { PRECHECK, ENGINEER } = c;
  return (
    <section id="plot-check" aria-labelledby="plot-check-title" className="pt-0">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow caption-3">{t('plotCheck.eyebrow')}</span>
          <h2 className="heading-2" id="plot-check-title">{t('plotCheck.title')}</h2>
          <p className="title-2 muted">{t('plotCheck.sub', { name: ENGINEER.name })}</p>
        </div>

        <figure className="illus pc-map reveal">
          <div className="illus-scroll" tabIndex={0} aria-label={t('plotCheck.mapLabel')}>
            <PlotCheckMap />
          </div>
          <figcaption className="caption-2 muted">
            {t('plotCheck.caption')}
            <span className="swipe-hint">{t('plotCheck.swipe')}</span>
          </figcaption>
        </figure>

        <div className="pc-grid">
          <div className="pc-send reveal">
            <span className="ps-tag caption-3">{t('plotCheck.step1')}</span>
            <ol className="pc-steps">
              {PRECHECK.send.map((s, i) => (
                <li key={s.icon}>
                  <span className="pc-num body-4">{i + 1}</span>
                  <div>
                    <h3 className="title-3"><Icon name={s.icon} size={20} />{s.title}</h3>
                    <p className="body-6 muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a className="btn btn-wa btn-lg button-md pc-cta" href={c.waHref()} data-wa-template="precheck" target="_blank" rel="noopener noreferrer">
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />{t('plotCheck.send')}
            </a>
            <p className="pc-cutoff body-6">
              <Info size={20} weight="fill" aria-hidden="true" />
              <span>{PRECHECK.cutoff}</span>
            </p>
          </div>

          <div className="pc-checks reveal d1">
            <div className="pc-price">
              <span className="ps-tag caption-3">{t('plotCheck.step2')}</span>
              <p className="pc-fee heading-4">{t('plotCheck.checksTitle', { n: PRECHECK.checks.length })}</p>
              <p className="body-6 muted">{PRECHECK.chargesNote}</p>
            </div>
            <ul className="pc-list">
              {PRECHECK.checks.map((ch, i) => (
                <li key={i}>
                  <span className="pc-check-num caption-3" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="body-4">{ch.title}</h3>
                    <p className="body-6 muted">{ch.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
