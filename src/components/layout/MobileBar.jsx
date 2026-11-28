import { PhoneCall, WhatsappLogo } from '@phosphor-icons/react';
import { useInView } from '../../hooks/useInView';
import { useLang } from '../../i18n/LanguageContext';

/** Phone only quick contact bar, hidden while the hero or contact section is on screen. */
export default function MobileBar() {
  const { t, c } = useLang();
  const heroVisible = useInView('top');
  const contactVisible = useInView('contact');
  const show = !heroVisible && !contactVisible;
  return (
    <div className={`mobile-bar${show ? ' show' : ''}`} aria-label={t('bar.label')} aria-hidden={!show}>
      <a className="btn btn-ghost button-sm" href={`tel:${c.PHONE_E164}`} tabIndex={show ? 0 : -1}><PhoneCall size={20} aria-hidden="true" />{t('common.call')}</a>
      <a className="btn btn-wa button-sm" href={c.waHref()} target="_blank" rel="noopener noreferrer" tabIndex={show ? 0 : -1}>
        <WhatsappLogo size={20} weight="fill" aria-hidden="true" />{t('common.whatsapp')}
      </a>
    </div>
  );
}
