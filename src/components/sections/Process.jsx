import Icon from '../ui/Icon';
import { STEP_ILLUSTRATIONS } from '../illustrations/Illustrations';
import { useLang } from '../../i18n/LanguageContext';

export default function Process() {
  const { t, c } = useLang();
  return (
    <section id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow caption-3">{t('process.eyebrow')}</span>
          <h2 className="heading-2" id="process-title">{t('process.title')}</h2>
        </div>
        <ol className="steps">
          {c.STEPS.map((s, i) => {
            const Illus = STEP_ILLUSTRATIONS[i];
            return (
              <li className={`step reveal${i ? ` d${i}` : ''}`} key={s.icon}>
                {Illus && <div className="illus step-illus"><Illus /></div>}
                <span className="num body-1">{i + 1}</span>
                <h3 className="heading-6">{s.title}</h3>
                <p className="body-6 muted">{s.text}</p>
                <div className="detail caption-2 muted"><Icon name={s.icon} size={20} />{s.detail}</div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
