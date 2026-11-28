import Icon from '../ui/Icon';
import { useLang } from '../../i18n/LanguageContext';

export default function About() {
  const { t, c } = useLang();
  return (
    <section id="about" aria-labelledby="about-title" className="pt-0">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow caption-3">{t('about.eyebrow')}</span>
          <h2 className="heading-2" id="about-title">{t('about.title')}</h2>
          <p className="title-2 muted">{t('about.sub', { name: c.ENGINEER.name })}</p>
        </div>
        {[[c.LEAD_ROLES, true], [c.MEMBERSHIPS, false]].map(([list, lead]) => (
          <ul key={String(lead)} className={`cred-grid${lead ? '' : ' four'}`}>
            {list.map((item) => (
              <li key={item.icon} className={`cred reveal${lead ? ' lead' : ''}`}>
                <span className="ic"><Icon name={item.icon} size={24} /></span>
                <div><h3 className="title-3">{item.title}</h3><p className="body-6">{item.text}</p></div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
