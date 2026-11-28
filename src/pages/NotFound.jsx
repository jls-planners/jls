import { ArrowLeft } from '@phosphor-icons/react';
import { useLang } from '../i18n/LanguageContext';
import { PAGES } from '../i18n/pages';

export default function NotFound() {
  const { lang, to } = useLang();
  const p = PAGES[lang].notFound;
  return (
    <main id="main" className="notfound">
      <div>
        <img src="/images/jls-mark.png" alt={p.logoAlt} width="200" height="94" />
        <p className="caption-3 muted mb-200">{p.code}</p>
        <h1 className="heading-2 gradient-text">{p.title}</h1>
        <p className="title-2 muted">{p.text}</p>
        <a className="btn btn-primary button-md" href={to('/')}><ArrowLeft size={20} aria-hidden="true" />{p.home}</a>
      </div>
    </main>
  );
}
