import { useEffect } from 'react';
import Nav from './components/layout/Nav';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import NotFound from './pages/NotFound';
import WhatsAppComposer from './components/whatsapp/WhatsAppComposer';
import { useRevealAll } from './hooks/useRevealAll';
import { LanguageProvider, splitPath, useLang } from './i18n/LanguageContext';

// Path based routes, the same for both languages: English at /, Telugu at /te.
// The host must fall back to index.html for unknown paths (see README).
const ROUTES = {
  '/': { title: 'meta.title', render: () => <Home /> },
  '/privacy': { title: 'meta.privacy', render: () => <><Nav home={false} /><Privacy /><Footer home={false} /></> },
  '/terms': { title: 'meta.terms', render: () => <><Nav home={false} /><Terms /><Footer home={false} /></> },
};

function Routed() {
  const { lang, t } = useLang();
  const { path } = splitPath(window.location.pathname);
  const route = ROUTES[path];
  useRevealAll(`${lang}${path}`);

  useEffect(() => {
    document.title = t(route ? route.title : 'meta.notFound');
  }, [route, t]);

  return (
    <>
      <a className="skip-link button-sm" href="#main">{t('common.skip')}</a>
      {route ? route.render() : <NotFound />}
      <WhatsAppComposer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Routed />
    </LanguageProvider>
  );
}
