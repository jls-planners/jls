import { XCircle, CheckCircle } from '@phosphor-icons/react';
import { useLang } from '../../i18n/LanguageContext';

export default function Why() {
  const { t } = useLang();
  return (
    <section id="why" aria-labelledby="why-title">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow caption-3">{t('why.eyebrow')}</span>
          <h2 className="heading-2" id="why-title">{t('why.title')}</h2>
          <p className="title-2 muted">{t('why.sub')}</p>
        </div>
        <div className="ps-grid">
          <div className="ps-card problem reveal">
            <span className="ps-tag caption-3">{t('why.aloneTag')}</span>
            <h3 className="heading-5">{t('why.aloneTitle')}</h3>
            <ul className="ps-list">
              {t('why.alone').map((s) => <li key={s}><XCircle size={24} aria-hidden="true" /><span className="body-3">{s}</span></li>)}
            </ul>
          </div>
          <div className="ps-card solution reveal d1">
            <span className="ps-tag caption-3">{t('why.withTag')}</span>
            <h3 className="heading-5">{t('why.withTitle')}</h3>
            <ul className="ps-list">
              {t('why.with').map((s) => <li key={s}><CheckCircle size={24} weight="fill" aria-hidden="true" /><span className="body-3">{s}</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
