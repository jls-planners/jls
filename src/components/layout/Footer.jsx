import { useLang } from '../../i18n/LanguageContext';

export default function Footer({ home = true }) {
  const { t, c, to } = useLang();
  const year = new Date().getFullYear();
  const links = t('footer.links');
  return (
    <footer className="footer">
      <div className="container">
        {home && (
          <div className="footer-top">
            <div className="footer-brand">
              <img src="/images/jls-logo.png" alt={t('common.logoAlt')} width="80" height="64" />
              <p className="body-6 muted">{t('footer.blurb')}</p>
            </div>
            <div className="footer-cols">
              <div className="footer-col">
                <h4 className="title-4">{t('footer.services')}</h4>
                <ul className="body-6">
                  {links.map((l) => <li key={l}><a href="#services">{l}</a></li>)}
                </ul>
              </div>
              <div className="footer-col">
                <h4 className="title-4">{t('footer.contact')}</h4>
                <ul className="body-6">
                  <li><a href={`tel:${c.PHONE_E164}`}>{c.PHONE_DISPLAY}</a></li>
                  <li><a href={c.waHref()} target="_blank" rel="noopener noreferrer">{t('common.whatsapp')}</a></li>
                  <li><a href={`mailto:${c.EMAIL}`}>{c.EMAIL}</a></li>
                  <li><a href={c.MAP_LINK} target="_blank" rel="noopener noreferrer">{t('footer.place')}</a></li>
                </ul>
              </div>
            </div>
          </div>
        )}
        <div className="footer-bottom caption-2">
          <p>© {year} JLS Planners &amp; Constructions</p>
          <nav aria-label={t('footer.legal')}><a href={to('/privacy')}>{t('footer.privacy')}</a><a href={to('/terms')}>{t('footer.terms')}</a></nav>
        </div>
      </div>
    </footer>
  );
}
