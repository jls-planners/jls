import { useCallback, useEffect, useRef, useState } from 'react';
import { WhatsappLogo, X, Copy, Check, WarningCircle } from '@phosphor-icons/react';
import Icon from '../ui/Icon';
import { useLang } from '../../i18n/LanguageContext';

/**
 * Message picker for WhatsApp.
 *
 * Mounted once in App. Any link to https://wa.me/ on the page opens this dialog instead of
 * WhatsApp directly. A link can preselect a template with data-wa-template="lrs".
 * Links still work as plain wa.me links without JavaScript, and ctrl or cmd click skips the dialog.
 */
export default function WhatsAppComposer() {
  const { t, c, lang: siteLang } = useLang();
  const { WA_TEMPLATES, WA_LANGUAGES, WA_PLACEHOLDER, PHONE_DISPLAY, whatsappLink, waTemplate } = c;
  const dialogRef = useRef(null);
  const textRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [lang, setLang] = useState('en');
  const [templateId, setTemplateId] = useState('consult');
  const [drafts, setDrafts] = useState({}); // edited text per "lang:template"
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(null); // null | 'done' | 'failed'

  const key = `${lang}:${templateId}`;
  const text = drafts[key] ?? waTemplate(templateId)[lang];

  const show = useCallback((id) => {
    setTemplateId(WA_TEMPLATES.some((tpl) => tpl.id === id) ? id : 'consult');
    setLang(siteLang);
    setError(null);
    setCopied(null);
    setOpen(true);
  }, [WA_TEMPLATES, siteLang]);

  const hide = useCallback(() => {
    setVisible(false);
    window.setTimeout(() => { dialogRef.current?.close(); setOpen(false); }, 300);
  }, []);

  // Intercept clicks on wa.me links anywhere on the page.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href^="https://wa.me/"]');
      if (!a || a.dataset.waDirect !== undefined) return;
      e.preventDefault();
      show(a.dataset.waTemplate);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [show]);

  // Open the native dialog, then fade it in on the next frame.
  useEffect(() => {
    const d = dialogRef.current;
    if (!open || !d) return undefined;
    if (!d.open) d.showModal();
    document.body.style.overflow = 'hidden';
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = ''; };
  }, [open]);

  const setText = (value) => {
    setDrafts((d) => ({ ...d, [key]: value }));
    if (error && !WA_PLACEHOLDER.test(value) && value.trim().length > 12) setError(null);
  };

  const validate = () => {
    if (WA_PLACEHOLDER.test(text)) return t('wa.errBrackets');
    if (text.trim().length <= 12) return t('wa.errShort');
    return null;
  };

  const send = () => {
    const err = validate();
    setError(err);
    if (err) {
      const el = textRef.current;
      const m = text.match(WA_PLACEHOLDER);
      if (el) { el.focus(); if (m) el.setSelectionRange(m.index, m.index + m[0].length); }
      return;
    }
    window.open(whatsappLink(text.trim()), '_blank', 'noopener');
    hide();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text.trim());
      setCopied('done');
    } catch {
      setCopied('failed');
    }
    window.setTimeout(() => setCopied(null), 2400);
  };

  const reset = () => setDrafts((d) => { const n = { ...d }; delete n[key]; return n; });
  const edited = drafts[key] !== undefined && drafts[key] !== waTemplate(templateId)[lang];

  return (
    <dialog
      ref={dialogRef}
      className={`wa-dialog${visible ? ' is-open' : ''}`}
      aria-labelledby="wa-title"
      onCancel={(e) => { e.preventDefault(); hide(); }}
      onClick={(e) => { if (e.target === dialogRef.current) hide(); }}
    >
      {open && (
        <div className="wa-panel">
          <header className="wa-head">
            <span className="wa-badge"><WhatsappLogo size={24} weight="fill" aria-hidden="true" /></span>
            <div>
              <h2 className="heading-6" id="wa-title">{t('wa.title')}</h2>
              <p className="body-6 muted">{t('wa.sub')}</p>
            </div>
            <button type="button" className="wa-close" onClick={hide} aria-label={t('wa.close')}><X size={20} aria-hidden="true" /></button>
          </header>

          <div className="wa-lang" role="radiogroup" aria-label={t('wa.langGroup')}>
            {WA_LANGUAGES.map((l) => (
              <button
                key={l.id} type="button" role="radio" aria-checked={lang === l.id}
                className={`wa-seg title-4${lang === l.id ? ' on' : ''}`} onClick={() => { setLang(l.id); setError(null); }}
                lang={l.id}
              >{l.label}</button>
            ))}
          </div>

          <div className="wa-templates" role="radiogroup" aria-label={t('wa.templateGroup')}>
            {WA_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id} type="button" role="radio" aria-checked={templateId === tpl.id}
                className={`wa-chip caption-1${templateId === tpl.id ? ' on' : ''}`}
                onClick={() => { setTemplateId(tpl.id); setError(null); }}
              >
                <Icon name={tpl.icon} size={16} />{tpl.label}
              </button>
            ))}
          </div>

          <div className={`field wa-field${error ? ' invalid' : ''}`}>
            <div className="wa-label-row">
              <label className="title-4" htmlFor="wa-text">{t('wa.yourMessage')}</label>
              {edited && <button type="button" className="wa-reset caption-1" onClick={reset}>{t('wa.reset')}</button>}
            </div>
            <textarea
              id="wa-text" ref={textRef} className="input" rows={6} value={text} lang={lang}
              onChange={(e) => setText(e.target.value)}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? 'wa-err' : 'wa-help'}
            />
            {error
              ? <span className="err caption-4" id="wa-err"><WarningCircle size={16} aria-hidden="true" />{error}</span>
              : <span className="caption-5 muted" id="wa-help">{t('wa.help')}</span>}
          </div>

          <footer className="wa-foot">
            <button type="button" className="btn btn-ghost button-md" onClick={copy} aria-live="polite">
              {copied === 'done' ? <Check size={20} weight="bold" aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
              {copied === 'done' ? t('wa.copied') : copied === 'failed' ? t('wa.copyBlocked') : t('wa.copy')}
            </button>
            <button type="button" className="btn btn-wa button-md" onClick={send}>
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />{t('wa.open')}
            </button>
          </footer>
          <p className="caption-5 muted wa-note">{t('wa.note', { phone: PHONE_DISPLAY })}</p>
        </div>
      )}
    </dialog>
  );
}
