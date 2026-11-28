import { Translate } from '@phosphor-icons/react';
import { useLang } from '../../i18n/LanguageContext';

/**
 * Language switch. "segmented" shows both choices (desktop nav and mobile menu),
 * "compact" is one button that names the other language (mobile top bar).
 */
export default function LangToggle({ variant = 'segmented', className = '' }) {
  const { lang, setLang, t } = useLang();

  if (variant === 'compact') {
    const next = lang === 'te' ? 'en' : 'te';
    return (
      <button
        type="button" className={`lang-compact button-sm ${className}`}
        onClick={() => setLang(next)} aria-label={t('lang.switchAria')} lang={next}
      >
        <Translate size={18} aria-hidden="true" />{t('lang.switchTo')}
      </button>
    );
  }

  return (
    <div className={`lang-seg ${className}`} role="group" aria-label={t('lang.label')}>
      {['en', 'te'].map((l) => (
        <button
          key={l} type="button" lang={l} className={`lang-opt button-sm${lang === l ? ' on' : ''}`}
          aria-pressed={lang === l} onClick={() => setLang(l)}
        >{t(`lang.${l}`)}</button>
      ))}
    </div>
  );
}
