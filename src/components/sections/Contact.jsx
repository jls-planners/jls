import { useState } from 'react';
import {
  WhatsappLogo, EnvelopeSimple, PhoneCall, MapPin, CheckCircle, Receipt, Eye, Signature,
} from '@phosphor-icons/react';
import FormField from '../ui/FormField';
import { RULES, validateField } from '../../lib/validation';
import { useLang } from '../../i18n/LanguageContext';

const EMPTY = { name: '', phone: '', email: '', service: '', area: '', message: '' };
const ASSURE_ICONS = [Receipt, Eye, Signature];

export default function Contact() {
  const { t, c, lang } = useLang();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const validate = (name, value) => validateField(name, value, lang);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: validate(name, value) }));
  };
  const onBlur = (e) => {
    const { name, value } = e.target;
    if (value) setErrors((er) => ({ ...er, [name]: validate(name, value) }));
  };

  const compose = () => [
    t('contact.msgIntro'),
    '',
    `${t('contact.msgName')}: ${values.name.trim()}`,
    `${t('contact.msgMobile')}: ${values.phone.trim()}`,
    values.email.trim() ? `${t('contact.msgEmail')}: ${values.email.trim()}` : null,
    `${t('contact.msgService')}: ${values.service}`,
    `${t('contact.msgArea')}: ${values.area.trim()}`,
    values.message.trim() ? `\n${values.message.trim()}` : null,
  ].filter((l) => l !== null).join('\n');

  const submit = (channel) => {
    const next = {};
    Object.keys(RULES).forEach((k) => { const err = validate(k, values[k]); if (err) next[k] = err; });
    setErrors(next);
    const firstBad = Object.keys(RULES).find((k) => next[k]);
    if (firstBad) { document.getElementById(`f-${firstBad}`)?.focus(); setStatus(null); return; }

    const vars = { first: values.name.trim().split(' ')[0], phone: values.phone.trim() };
    if (channel === 'whatsapp') {
      window.open(c.whatsappLink(compose()), '_blank', 'noopener');
      setStatus(t('contact.sentWa', vars));
    } else {
      const subject = t('contact.subject', { service: values.service, area: values.area.trim() });
      window.location.href = `mailto:${c.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose())}`;
      setStatus(t('contact.sentEmail', vars));
    }
  };

  const inputProps = (name) => ({
    id: `f-${name}`, name, value: values[name], onChange, onBlur,
    className: 'input',
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `f-${name}-err` : undefined,
  });

  return (
    <section className="cta-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="cta-card reveal">
          <div>
            <span className="eyebrow caption-3">{t('contact.eyebrow')}</span>
            <h2 className="heading-2 mt-200" id="contact-title">{t('contact.title')}</h2>
            <p className="lead title-2 muted">{t('contact.lead')}</p>
            <div className="cta-direct">
              <a href={c.waHref()} target="_blank" rel="noopener noreferrer"><WhatsappLogo size={20} weight="fill" aria-hidden="true" /><span className="meta"><span className="caption-5 muted">{t('contact.chat')}</span><span className="body-4">{c.PHONE_DISPLAY}</span></span></a>
              <a href={`tel:${c.PHONE_E164}`}><PhoneCall size={20} aria-hidden="true" /><span className="meta"><span className="caption-5 muted">{t('contact.callDirect')}</span><span className="body-4">{c.PHONE_DISPLAY}</span></span></a>
              <a href={`mailto:${c.EMAIL}`}><EnvelopeSimple size={20} aria-hidden="true" /><span className="meta"><span className="caption-5 muted">{t('common.email')}</span><span className="body-4">{c.EMAIL}</span></span></a>
              <a href={c.MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer"><MapPin size={20} aria-hidden="true" /><span className="meta"><span className="caption-5 muted">{t('contact.officeDirections')}</span><span className="body-4" lang="en">{c.ADDRESS.oneLine}</span></span></a>
            </div>
          </div>

          <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); submit('whatsapp'); }}>
            <div className="row">
              <FormField id="f-name" label={t('contact.name')} error={errors.name}>
                <input {...inputProps('name')} type="text" autoComplete="name" required />
              </FormField>
              <FormField id="f-phone" label={t('contact.phone')} error={errors.phone}>
                <input {...inputProps('phone')} type="tel" inputMode="numeric" autoComplete="tel" placeholder={t('contact.phonePh')} required />
              </FormField>
            </div>
            <FormField id="f-email" label={t('contact.emailLabel')} optional={t('contact.optional')} error={errors.email}>
              <input {...inputProps('email')} type="email" autoComplete="email" />
            </FormField>
            <div className="row">
              <FormField id="f-service" label={t('contact.service')} error={errors.service}>
                <select {...inputProps('service')} onChange={(e) => { onChange(e); setErrors((er) => ({ ...er, service: validate('service', e.target.value) })); }} required>
                  <option value="">{t('contact.choose')}</option>
                  {c.SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                </select>
              </FormField>
              <FormField id="f-area" label={t('contact.area')} error={errors.area}>
                <input {...inputProps('area')} type="text" placeholder={t('contact.areaPh')} required />
              </FormField>
            </div>
            <FormField id="f-message" label={t('contact.message')} optional={t('contact.optional')}>
              <textarea {...inputProps('message')} rows={3} placeholder={t('contact.messagePh')} />
            </FormField>
            <div className="form-actions">
              <button className="btn btn-wa btn-lg button-md" type="submit">
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />{t('contact.sendWa')}
              </button>
              <button className="btn btn-ghost btn-lg button-md" type="button" onClick={() => submit('email')}>
                <EnvelopeSimple size={20} aria-hidden="true" />{t('contact.sendEmail')}
              </button>
            </div>
            <div className={`form-status body-6${status ? ' show' : ''}`} role="status" aria-live="polite">
              {status && <><CheckCircle size={20} weight="fill" aria-hidden="true" /><span>{status}</span></>}
            </div>
            <p className="fine caption-5">{t('contact.fine')}</p>
          </form>
        </div>

        <div className="assure-grid mt-600">
          {t('contact.assure').map((a, i) => {
            const I = ASSURE_ICONS[i];
            return (
              <div className={`assure reveal${i ? ` d${i}` : ''}`} key={i}>
                <span className="ic"><I size={20} aria-hidden="true" /></span>
                <div><h3 className="title-3">{a.title}</h3><p className="body-6 muted">{a.text}</p></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
