import { useState } from 'react';
import { WhatsappLogo, CaretDown } from '@phosphor-icons/react';
import Icon from '../ui/Icon';
import { SERVICE_ILLUSTRATIONS } from '../illustrations/Illustrations';
import { useLang } from '../../i18n/LanguageContext';

/**
 * One service group. On phones the cards start collapsed behind a "Show services" button,
 * with the service names listed as chips so visitors still see what is inside.
 * On tablet and desktop the cards are always visible and the button is hidden (see global.css).
 */
function ServiceGroup({ group, index }) {
  const { t, c } = useLang();
  const [open, setOpen] = useState(false);
  const Illus = SERVICE_ILLUSTRATIONS[group.illus];
  const listId = `svc-list-${index}`;

  return (
    <div className={`svc-group reveal${open ? ' is-open' : ''}`}>
      <div className="svc-group-head">
        <div className="icon-tile"><Icon name={group.icon} size={24} /></div>
        <h3 className="heading-6">{group.title}</h3>
        <p className="body-6 muted">{group.text}</p>
        {Illus && <div className="illus svc-illus"><Illus /></div>}
      </div>

      <ul className="svc-summary" aria-hidden="true">
        {group.items.map((s) => (
          <li key={s.icon + s.wa} className="caption-1"><Icon name={s.icon} size={16} />{s.title}</li>
        ))}
      </ul>

      <button
        type="button"
        className="svc-toggle btn btn-ghost button-md"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? t('services.hide') : t('services.show', { n: group.items.length })}
        <CaretDown size={20} weight="bold" aria-hidden="true" className="svc-toggle-caret" />
      </button>

      <div className={`svc-list${group.four ? ' four' : ''}`} id={listId}>
        {group.items.map((s) => (
          <article className="svc" key={s.icon + s.wa}>
            <h4 className="title-3"><Icon name={s.icon} size={20} />{s.title}</h4>
            <p className="body-6 muted">{s.text}</p>
            <a className="svc-ask caption-1" href={c.waHref()} data-wa-template={s.wa} target="_blank" rel="noopener noreferrer">
              <WhatsappLogo size={16} weight="fill" aria-hidden="true" />{t('services.ask')}<span className="sr-only"> {t('services.askAbout', { service: s.title })}</span>
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  const { t, c } = useLang();
  return (
    <section id="services" aria-labelledby="services-title" className="pt-0">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow caption-3">{t('services.eyebrow')}</span>
          <h2 className="heading-2" id="services-title">{t('services.title')}</h2>
          <p className="title-2 muted">{t('services.sub')}</p>
        </div>
        <div className="svc-groups">
          {c.SERVICE_GROUPS.map((g, i) => <ServiceGroup key={g.icon} group={g} index={i} />)}
        </div>
      </div>
    </section>
  );
}
