import { useLang } from '../i18n/LanguageContext';
import { PAGES } from '../i18n/pages';

/** Shared layout for the privacy and terms pages; text comes from i18n/pages.js. */
export default function LegalPage({ page }) {
  const { lang, c } = useLang();
  const data = PAGES[lang][page];
  const fill = (s) => s.replace('{phone}', c.PHONE_DISPLAY).replace('{email}', c.EMAIL);
  return (
    <main id="main" className="page"><div className="container"><article className="prose">
      <h1 className="heading-2 gradient-text">{data.title}</h1>
      <p className="body-3">{data.intro}</p>
      {data.sections.map((sec) => (
        <section key={sec.h} className="prose-section">
          <h2 className="heading-6">{sec.h}</h2>
          {sec.list && <ul className="body-3">{sec.list.map((li) => <li key={li}>{li}</li>)}</ul>}
          {sec.p && sec.p.map((p) => <p key={p} className="body-3">{fill(p)}</p>)}
        </section>
      ))}
    </article></div></main>
  );
}
