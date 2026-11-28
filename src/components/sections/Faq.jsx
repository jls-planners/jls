import { Plus, PhoneCall, WhatsappLogo } from '@phosphor-icons/react';
import { useLang } from '../../i18n/LanguageContext';

export default function Faq() {
  const { t, c } = useLang();
  return (
    <section id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-aside reveal">
          <span className="eyebrow caption-3">{t('faq.eyebrow')}</span>
          <h2 className="heading-2 mt-200" id="faq-title">{t('faq.title')}</h2>
          <div className="help">
            <h3 className="title-3">{t('faq.helpTitle')}</h3>
            <p className="body-6 muted">{t('faq.helpText')}</p>
            <div className="help-actions">
              <a className="btn btn-wa button-sm" href={c.waHref()} target="_blank" rel="noopener noreferrer"><WhatsappLogo size={20} weight="fill" aria-hidden="true" />{t('common.whatsapp')}</a>
              <a className="btn btn-ghost button-sm" href={`tel:${c.PHONE_E164}`}><PhoneCall size={20} aria-hidden="true" />{c.PHONE_DISPLAY}</a>
            </div>
          </div>
        </div>
        <div className="faq-list">
          {c.FAQS.map((f, i) => (
            <details className="faq-item reveal" key={i}>
              <summary className="title-2">{f.q}<Plus size={20} aria-hidden="true" /></summary>
              <p className="answer body-3">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
