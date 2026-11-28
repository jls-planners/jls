import { useState } from 'react';
import {
  MapPin, NavigationArrow, Copy, Check, PhoneCall, WhatsappLogo, EnvelopeSimple, ArrowSquareOut,
} from '@phosphor-icons/react';
import { useLang } from '../../i18n/LanguageContext';

export default function Location() {
  const { t, c } = useLang();
  const { ADDRESS } = c;
  const [mapLoaded, setMapLoaded] = useState(false);
  const [copy, setCopy] = useState('idle'); // idle | done | failed

  const copyAddress = async () => {
    const text = `JLS Planners & Constructions, ${ADDRESS.line1}, ${ADDRESS.line2}, ${ADDRESS.state}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopy('done');
    } catch {
      setCopy('failed');
    }
    setTimeout(() => setCopy('idle'), 2400);
  };

  return (
    <section id="location" aria-labelledby="location-title" className="pt-0">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow caption-3">{t('location.eyebrow')}</span>
          <h2 className="heading-2" id="location-title">{t('location.titleA')}<span className="nw">{t('location.titlePlace')}</span>{t('location.titleB')}</h2>
          <p className="title-2 muted">{t('location.sub')}</p>
        </div>

        <div className="loc-grid">
          <div className="loc-card reveal">
            <div className="loc-address">
              <span className="loc-pin"><MapPin size={24} weight="fill" aria-hidden="true" /></span>
              <div>
                <p className="caption-3 muted">{t('location.addressLabel')}</p>
                <address className="title-2" lang="en">
                  JLS Planners &amp; Constructions<br />
                  {ADDRESS.line1}<br />
                  {ADDRESS.line2}, {ADDRESS.state}
                </address>
              </div>
            </div>

            <div className="loc-buttons">
              <a className="btn btn-primary button-md" href={c.MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer">
                <NavigationArrow size={20} weight="fill" aria-hidden="true" />{t('location.directions')}
              </a>
              <button className="btn btn-ghost button-md" type="button" onClick={copyAddress} aria-live="polite">
                {copy === 'done' ? <Check size={20} weight="bold" aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
                {copy === 'done' ? t('location.copied') : copy === 'failed' ? t('location.copyBlocked') : t('location.copy')}
              </button>
            </div>

            <ul className="loc-contacts">
              <li><a href={`tel:${c.PHONE_E164}`}><PhoneCall size={20} aria-hidden="true" /><span className="meta"><span className="caption-5 muted">{t('common.call')}</span><span className="body-4">{c.PHONE_DISPLAY}</span></span></a></li>
              <li><a href={c.waHref()} target="_blank" rel="noopener noreferrer"><WhatsappLogo size={20} weight="fill" className="wa-ic" aria-hidden="true" /><span className="meta"><span className="caption-5 muted">{t('common.whatsapp')}</span><span className="body-4">{c.PHONE_DISPLAY}</span></span></a></li>
              <li><a href={`mailto:${c.EMAIL}`}><EnvelopeSimple size={20} aria-hidden="true" /><span className="meta"><span className="caption-5 muted">{t('common.email')}</span><span className="body-4">{c.EMAIL}</span></span></a></li>
            </ul>

            <div className="loc-areas">
              <p className="caption-3 muted">{t('location.areas')}</p>
              <ul>
                {c.AREAS.map((a) => <li key={a} className="caption-1">{a}</li>)}
              </ul>
            </div>
          </div>

          <div className="map-frame reveal d1">
            {!mapLoaded && (
              <div className="map-skeleton" aria-hidden="true">
                <span className="sk-road a" /><span className="sk-road b" /><span className="sk-road c" />
                <span className="sk-pin"><MapPin size={32} weight="fill" /></span>
              </div>
            )}
            <iframe
              title={t('location.mapTitle')}
              src={c.MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              onLoad={() => setMapLoaded(true)}
              className={mapLoaded ? 'loaded' : ''}
            />
            <a className="map-open caption-1" href={c.MAP_LINK} target="_blank" rel="noopener noreferrer">
              {t('location.openMaps')} <ArrowSquareOut size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
