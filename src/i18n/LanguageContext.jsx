import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STRINGS } from './strings';
import * as EN from '../content/site';
import { TE } from '../content/site.te';

/**
 * Two languages: English at /, Telugu at /te (and /te/privacy, /te/terms).
 * The URL is the source of truth so each language can be shared and indexed.
 * The last choice is remembered per browser and applied when someone lands on / again.
 */

export const LANGS = ['en', 'te'];
const STORE_KEY = 'jls-lang';

export function splitPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/te' || clean.startsWith('/te/')) {
    return { lang: 'te', path: clean.slice(3) || '/' };
  }
  return { lang: 'en', path: clean === '/index.html' ? '/' : clean };
}

export const pathFor = (lang, path) => {
  const base = path === '/' ? '' : path;
  return lang === 'te' ? `/te${base}` : base || '/';
};

/** Arrays merge by index, objects by key, so Telugu files only carry text and never repeat icons or ids. */
function localize(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) return base.map((item, i) => localize(item, over[i]));
  if (typeof base === 'object' && typeof over === 'object' && base !== null) {
    const out = { ...base };
    Object.keys(over).forEach((k) => { out[k] = k in base ? localize(base[k], over[k]) : over[k]; });
    return out;
  }
  return over;
}

const CONTENT = { en: EN, te: localize(EN, TE) };

const LangContext = createContext(null);

function readStored() {
  try { return window.localStorage.getItem(STORE_KEY); } catch { return null; }
}
function writeStored(lang) {
  try { window.localStorage.setItem(STORE_KEY, lang); } catch { /* storage blocked, fine */ }
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    const fromUrl = splitPath(window.location.pathname);
    if (fromUrl.lang === 'en' && fromUrl.path === '/' && readStored() === 'te') {
      window.history.replaceState(null, '', pathFor('te', '/') + window.location.search + window.location.hash);
      return 'te';
    }
    return fromUrl.lang;
  });

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return;
    const { path } = splitPath(window.location.pathname);
    window.history.replaceState(null, '', pathFor(next, path) + window.location.search + window.location.hash);
    writeStored(next);
    setLangState(next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', STRINGS[lang].meta.description);
  }, [lang]);

  const value = useMemo(() => {
    const dict = STRINGS[lang];
    const t = (key, vars) => {
      const raw = key.split('.').reduce((o, k) => (o == null ? o : o[k]), dict);
      const str = raw ?? key.split('.').reduce((o, k) => (o == null ? o : o[k]), STRINGS.en) ?? key;
      if (typeof str !== 'string' || !vars) return str;
      return str.replace(/\{(\w+)\}/g, (_, v) => (v in vars ? vars[v] : `{${v}}`));
    };
    return { lang, setLang, t, c: CONTENT[lang], to: (path) => pathFor(lang, path) };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
