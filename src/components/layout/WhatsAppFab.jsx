import { WhatsappLogo } from '@phosphor-icons/react';
import { useInView } from '../../hooks/useInView';
import { useLang } from '../../i18n/LanguageContext';

/** Floating WhatsApp button for tablet and desktop. */
export default function WhatsAppFab() {
  const { t, c } = useLang();
  const heroVisible = useInView('top');
  const contactVisible = useInView('contact');
  const show = !heroVisible && !contactVisible;
  return (
    <a
      className={`wa-fab${show ? ' show' : ''}`} href={c.waHref()}
      target="_blank" rel="noopener noreferrer" aria-label={t('fab.label', { phone: c.PHONE_DISPLAY })}
      tabIndex={show ? 0 : -1}
    >
      <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
      <span className="button-sm">{t('fab.text')}</span>
    </a>
  );
}
