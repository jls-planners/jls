import { Bank, MapTrifold, UsersThree, Cube } from '@phosphor-icons/react';
import { useLang } from '../../i18n/LanguageContext';

const ICONS = [Bank, MapTrifold, UsersThree, Cube];

export default function CredStrip() {
  const { t } = useLang();
  const items = t('strip.items');
  return (
    <div className="strip" aria-label={t('strip.label')}>
      <div className="container strip-inner">
        <p className="caption-3 muted">{t('strip.heading')}</p>
        <ul className="strip-list body-5">
          {items.map((label, i) => {
            const I = ICONS[i];
            return <li key={label}><I size={20} aria-hidden="true" />{label}</li>;
          })}
        </ul>
      </div>
    </div>
  );
}
