// Line illustrations in the brand palette. Each one is self contained so it can be dropped into any card.
// Swap any of these for a real project photo by replacing the component with an <img>.

import { useLang } from '../../i18n/LanguageContext';

const NAVY = '#1b1f6b';
const NAVY_SOFT = '#eef0fa';
const ORANGE = '#e4560f';
const ORANGE_SOFT = '#fdeee6';
const MAROON = '#8a1c14';
const GREEN = '#0f7b45';
const GREEN_SOFT = '#e8f4ee';
const WATER = '#dfeaf6';
const WATER_LINE = '#4a78b5';
const GROUND = '#f1eee8';
const LINE = '#cfc8bc';
const FONT = 'Manrope, Mandali, system-ui, sans-serif';

function Frame({ id, w, h, label, children }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={label} fontFamily={FONT} className="illus-svg">
      <defs>
        <pattern id={`${id}-grid`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" stroke="#eceef6" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="#fbfbfe" />
      <rect width={w} height={h} fill={`url(#${id}-grid)`} />
      {children}
    </svg>
  );
}

/** Two storey house elevation with an approved, stamped plan beside it. */
export function ApprovalIllustration() {
  const { t } = useLang();
  return (
    <Frame id="ap" w={320} h={200} label={t('illus.approval')}>
      <rect x="0" y="170" width="320" height="30" fill={GROUND} />
      <line x1="0" y1="170" x2="320" y2="170" stroke={LINE} strokeWidth="2" />
      {/* tree */}
      <line x1="44" y1="170" x2="44" y2="140" stroke={MAROON} strokeWidth="3" />
      <circle cx="44" cy="128" r="18" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.5" />
      {/* house */}
      <rect x="80" y="70" width="128" height="100" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <rect x="72" y="62" width="144" height="10" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="2" />
      <line x1="80" y1="120" x2="208" y2="120" stroke={NAVY} strokeWidth="2" />
      <rect x="72" y="116" width="144" height="6" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1.5" />
      {[[92, 84], [132, 84], [172, 84], [92, 134], [172, 134]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="24" height="22" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1.5" />
          <line x1={x + 12} y1={y} x2={x + 12} y2={y + 22} stroke={NAVY} strokeWidth="1" />
        </g>
      ))}
      <rect x="132" y="132" width="24" height="38" fill={ORANGE_SOFT} stroke={NAVY} strokeWidth="1.5" />
      <circle cx="151" cy="152" r="1.5" fill={NAVY} />
      {/* approved plan */}
      <g transform="rotate(6 262 120)">
        <rect x="224" y="64" width="76" height="98" rx="4" fill="#fff" stroke={NAVY} strokeWidth="1.5" />
        <rect x="234" y="76" width="56" height="34" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1" />
        <line x1="262" y1="76" x2="262" y2="110" stroke={NAVY} strokeWidth="1" />
        <line x1="234" y1="93" x2="262" y2="93" stroke={NAVY} strokeWidth="1" />
        {[120, 128, 136].map((y) => <line key={y} x1="234" y1={y} x2="276" y2={y} stroke={LINE} strokeWidth="2" strokeLinecap="round" />)}
        <circle cx="280" cy="144" r="14" fill={ORANGE_SOFT} stroke={ORANGE} strokeWidth="2" />
        <path d="M273 144 l5 5 l9 -10" fill="none" stroke={ORANGE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

/** Total station on a tripod sighting a prism pole across a marked plot boundary. */
export function SurveyIllustration() {
  const { t } = useLang();
  const corners = [[36, 176], [150, 150], [298, 166], [196, 192]];
  return (
    <Frame id="sv" w={320} h={200} label={t('illus.survey')}>
      <rect x="0" y="140" width="320" height="60" fill={GROUND} />
      <polygon points={corners.map((c) => c.join(',')).join(' ')} fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.5" strokeDasharray="6 5" />
      {corners.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x - 4} y={y - 10} width="8" height="10" fill="#fff" stroke={NAVY} strokeWidth="1.5" />
          <rect x={x - 4} y={y - 10} width="8" height="3" fill={ORANGE} />
        </g>
      ))}
      {/* sight line */}
      <line x1="112" y1="88" x2="252" y2="64" stroke={ORANGE} strokeWidth="1.5" strokeDasharray="4 4" />
      {/* tripod and instrument */}
      <g stroke={NAVY} strokeWidth="2.5" strokeLinecap="round">
        <line x1="108" y1="110" x2="82" y2="172" />
        <line x1="108" y1="110" x2="108" y2="176" />
        <line x1="108" y1="110" x2="134" y2="172" />
      </g>
      <rect x="94" y="102" width="28" height="8" rx="2" fill={NAVY} />
      <rect x="96" y="76" width="24" height="26" rx="3" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <rect x="100" y="81" width="10" height="8" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1" />
      <circle cx="116" cy="88" r="5" fill={NAVY} />
      <circle cx="116" cy="88" r="2" fill={ORANGE} />
      {/* prism pole */}
      <line x1="252" y1="62" x2="252" y2="172" stroke={NAVY} strokeWidth="2.5" strokeLinecap="round" />
      {[80, 100, 120, 140].map((y) => <line key={y} x1="249" y1={y} x2="255" y2={y} stroke={ORANGE} strokeWidth="2" />)}
      <circle cx="252" cy="62" r="7" fill={ORANGE_SOFT} stroke={ORANGE} strokeWidth="2" />
      <circle cx="252" cy="62" r="2.5" fill={ORANGE} />
      {/* compass */}
      <g transform="translate(286 34)">
        <circle r="14" fill="#fff" stroke={NAVY} strokeWidth="1" />
        <path d="M0 -9 L5 6 L0 3 L-5 6 Z" fill={MAROON} />
      </g>
    </Frame>
  );
}

/** Top down layout plan: plots, internal roads and an open space. */
export function LayoutIllustration() {
  const { t } = useLang();
  const plots = [];
  [[24, 20], [24, 120]].forEach(([x0, y0]) => {
    for (let i = 0; i < 5; i += 1) plots.push([x0 + i * 22, y0, 22, 58]);
  });
  [[172, 20], [172, 120]].forEach(([x0, y0]) => {
    for (let i = 0; i < 3; i += 1) plots.push([x0 + i * 22, y0, 22, 58]);
  });
  return (
    <Frame id="ly" w={320} h={200} label={t('illus.layout')}>
      <rect x="0" y="84" width="320" height="30" fill={GROUND} />
      <line x1="0" y1="99" x2="320" y2="99" stroke={LINE} strokeWidth="2" strokeDasharray="10 8" />
      <rect x="140" y="0" width="26" height="200" fill={GROUND} />
      <line x1="153" y1="0" x2="153" y2="84" stroke={LINE} strokeWidth="2" strokeDasharray="10 8" />
      <line x1="153" y1="114" x2="153" y2="200" stroke={LINE} strokeWidth="2" strokeDasharray="10 8" />
      {plots.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} fill={i === 7 ? ORANGE_SOFT : '#fff'} stroke={i === 7 ? ORANGE : NAVY} strokeWidth={i === 7 ? 2 : 1.5} />
      ))}
      {/* open space */}
      <rect x="240" y="20" width="64" height="58" rx="4" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.5" />
      {[[256, 40], [282, 52], [262, 64]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#fff" stroke={GREEN} strokeWidth="1.5" />)}
      <rect x="240" y="120" width="64" height="58" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1.5" />
      <text x="272" y="153" textAnchor="middle" fontSize="11" fontWeight="600" fill={NAVY}>{t('illus.utility')}</text>
      <text x="272" y="17" textAnchor="middle" fontSize="11" fontWeight="600" fill={GREEN}>{t('illus.openSpace')}</text>
    </Frame>
  );
}

/** Site analysis map showing what the plot check looks at. Numbered markers match the legend in PlotCheck. */
export function PlotCheckMap() {
  const { t } = useLang();
  const Marker = ({ x, y, n }) => (
    <g transform={`translate(${x} ${y})`}>
      <circle r="11" fill={NAVY} stroke="#fff" strokeWidth="2" />
      <text y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{n}</text>
    </g>
  );
  return (
    <Frame id="pc" w={640} h={260} label={t('illus.map')}>
      {/* zoning tint */}
      <rect x="0" y="0" width="420" height="260" fill="#f7f5ff" opacity="0.6" />
      <rect x="420" y="0" width="220" height="260" fill={GREEN_SOFT} opacity="0.7" />
      <line x1="420" y1="0" x2="420" y2="200" stroke={GREEN} strokeWidth="1" strokeDasharray="4 4" />
      <text x="436" y="22" fontSize="12" fontWeight="600" fill={GREEN}>{t('illus.agricultural')}</text>
      <text x="24" y="22" fontSize="12" fontWeight="600" fill={NAVY}>{t('illus.residential')}</text>

      {/* lake with FTL line */}
      <path d="M470 60 C520 40 600 50 612 92 C624 134 580 168 528 160 C480 152 446 108 470 60 Z" fill={WATER} stroke={WATER_LINE} strokeWidth="1.5" />
      <path d="M458 54 C514 26 612 38 626 92 C640 146 586 184 526 174 C470 164 430 112 458 54 Z" fill="none" stroke={WATER_LINE} strokeWidth="1.5" strokeDasharray="6 5" />
      <text x="540" y="110" textAnchor="middle" fontSize="12" fontWeight="600" fill={WATER_LINE}>{t('illus.waterBody')}</text>
      <text x="628" y="22" textAnchor="end" fontSize="11" fontWeight="600" fill={WATER_LINE}>{t('illus.ftl')}</text>

      {/* nala with buffer */}
      <path d="M0 96 C80 110 140 70 220 86 C300 102 360 70 452 92" fill="none" stroke={ORANGE} strokeOpacity="0.16" strokeWidth="34" strokeLinecap="round" />
      <path d="M0 96 C80 110 140 70 220 86 C300 102 360 70 452 92" fill="none" stroke={WATER_LINE} strokeWidth="3" />
      <text x="40" y="74" fontSize="11" fontWeight="600" fill={MAROON}>{t('illus.nala')}</text>

      {/* existing road and master plan widening */}
      <rect x="0" y="200" width="640" height="34" fill={GROUND} />
      <line x1="0" y1="217" x2="640" y2="217" stroke={LINE} strokeWidth="2" strokeDasharray="12 10" />
      <line x1="0" y1="186" x2="640" y2="186" stroke={MAROON} strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="24" y="252" fontSize="11" fontWeight="600" fill={MAROON}>{t('illus.road')}</text>

      {/* the plot */}
      <polygon points="230,126 340,120 348,196 226,198" fill="#fff" stroke={NAVY} strokeWidth="2.5" />
      <polygon points="230,186 348,186 348,196 226,198" fill={ORANGE_SOFT} stroke="none" />
      <text x="287" y="160" textAnchor="middle" fontSize="13" fontWeight="700" fill={NAVY}>{t('illus.plot')}</text>
      <g transform="translate(366 140)">
        {[0, 1, 2].map((i) => <rect key={i} x="0" y={-i * 12} width="26" height="10" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1" />)}
      </g>
      <text x="379" y="160" textAnchor="middle" fontSize="10" fontWeight="600" fill={NAVY}>{t('illus.floors')}</text>

      {/* GPS pin */}
      <g transform="translate(300 112)">
        <path d="M0 0 C-9 -12 -9 -22 0 -26 C9 -22 9 -12 0 0 Z" fill={MAROON} />
        <circle cy="-17" r="3.5" fill="#fff" />
      </g>

      <Marker x={92} y={36} n={1} />
      <Marker x={446} y={136} n={2} />
      <Marker x={176} y={110} n={3} />
      <Marker x={200} y={186} n={4} />
      <Marker x={402} y={118} n={5} />
      <Marker x={322} y={78} n={6} />
    </Frame>
  );
}

/** Step 1: documents shared on a phone. */
export function StepSendIllustration() {
  const { t } = useLang();
  return (
    <Frame id="s1" w={280} h={150} label={t('illus.step1')}>
      <rect x="92" y="10" width="96" height="150" rx="14" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <rect x="120" y="16" width="40" height="5" rx="2.5" fill={NAVY_SOFT} />
      {/* bubbles */}
      <g>
        <rect x="112" y="30" width="66" height="28" rx="8" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1" />
        <path d="M126 50 C121 43 121 37 126 35 C131 37 131 43 126 50 Z" fill={MAROON} />
        <line x1="136" y1="40" x2="170" y2="40" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
        <line x1="136" y1="48" x2="160" y2="48" stroke={GREEN} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </g>
      <g>
        <rect x="112" y="64" width="66" height="28" rx="8" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1" />
        <rect x="119" y="69" width="15" height="18" rx="2" fill="#fff" stroke={MAROON} strokeWidth="1.2" />
        <text x="126.5" y="81" textAnchor="middle" fontSize="6" fontWeight="700" fill={MAROON}>PDF</text>
        <line x1="140" y1="74" x2="170" y2="74" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
        <line x1="140" y1="82" x2="158" y2="82" stroke={GREEN} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </g>
      <g>
        <rect x="112" y="98" width="66" height="28" rx="8" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1" />
        <rect x="119" y="103" width="15" height="18" rx="2" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1.2" />
        <line x1="119" y1="112" x2="134" y2="112" stroke={NAVY} strokeWidth="1" />
        <line x1="140" y1="108" x2="170" y2="108" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
        <line x1="140" y1="116" x2="162" y2="116" stroke={GREEN} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      </g>
      {/* paper stack */}
      <g transform="rotate(-8 50 90)">
        <rect x="24" y="58" width="52" height="66" rx="3" fill="#fff" stroke={NAVY} strokeWidth="1.5" />
        {[72, 80, 88, 96].map((y) => <line key={y} x1="32" y1={y} x2="68" y2={y} stroke={LINE} strokeWidth="2" strokeLinecap="round" />)}
      </g>
      <path d="M206 90 l20 0 m-6 -6 l6 6 l-6 6" stroke={ORANGE} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform="translate(244 86)">
        <circle r="20" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.5" />
        <path d="M-7 0 l5 5 l10 -11" fill="none" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

/** Step 2: plot measured on site with flags and dimension lines. */
export function StepSiteIllustration() {
  const { t } = useLang();
  return (
    <Frame id="s2" w={280} h={150} label={t('illus.step2')}>
      <rect x="0" y="126" width="280" height="24" fill={GROUND} />
      <rect x="60" y="30" width="160" height="90" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <rect x="76" y="44" width="128" height="62" fill={NAVY_SOFT} stroke={ORANGE} strokeWidth="1.5" strokeDasharray="5 4" />
      {[[60, 30], [220, 30], [60, 120], [220, 120]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <line x1={x} y1={y} x2={x} y2={y - 22} stroke={NAVY} strokeWidth="1.5" />
          <path d={`M${x} ${y - 22} l12 4 l-12 4 Z`} fill={ORANGE} />
        </g>
      ))}
      <g stroke={NAVY} strokeWidth="1" opacity="0.7">
        <line x1="60" y1="140" x2="220" y2="140" /><line x1="60" y1="135" x2="60" y2="145" /><line x1="220" y1="135" x2="220" y2="145" />
        <line x1="240" y1="30" x2="240" y2="120" /><line x1="235" y1="30" x2="245" y2="30" /><line x1="235" y1="120" x2="245" y2="120" />
      </g>
      <rect x="122" y="133" width="36" height="14" fill={GROUND} />
      <text x="140" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill={NAVY}>{t('illus.front')}</text>
      <text x="140" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill={NAVY}>{t('illus.setback')}</text>
      {/* measuring wheel */}
      <g transform="translate(30 104)">
        <circle r="12" fill="#fff" stroke={MAROON} strokeWidth="2" />
        <circle r="2" fill={MAROON} />
        <line x1="0" y1="0" x2="16" y2="-34" stroke={MAROON} strokeWidth="2" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/** Step 3: signed plan filed with the authority. */
export function StepFileIllustration() {
  const { t } = useLang();
  return (
    <Frame id="s3" w={280} h={150} label={t('illus.step3')}>
      {/* plan */}
      <rect x="28" y="22" width="92" height="112" rx="4" fill="#fff" stroke={NAVY} strokeWidth="1.5" />
      <rect x="38" y="32" width="72" height="44" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1" />
      <line x1="74" y1="32" x2="74" y2="76" stroke={NAVY} strokeWidth="1" />
      <line x1="38" y1="54" x2="74" y2="54" stroke={NAVY} strokeWidth="1" />
      <path d="M40 112 c8 -10 14 6 22 -4 c6 -8 10 4 18 -2" fill="none" stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="38" y1="120" x2="90" y2="120" stroke={LINE} strokeWidth="1.5" />
      <circle cx="100" cy="100" r="12" fill={ORANGE_SOFT} stroke={ORANGE} strokeWidth="1.8" />
      <text x="100" y="104" textAnchor="middle" fontSize="8" fontWeight="700" fill={ORANGE}>LTP</text>
      {/* arrow */}
      <path d="M134 78 h40" stroke={ORANGE} strokeWidth="2" strokeDasharray="4 4" />
      <path d="M168 72 l8 6 l-8 6" stroke={ORANGE} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* authority building */}
      <g transform="translate(186 34)">
        <path d="M0 26 L40 4 L80 26 Z" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1.5" strokeLinejoin="round" />
        {[10, 26, 46, 62].map((x) => <rect key={x} x={x} y="30" width="8" height="52" fill="#fff" stroke={NAVY} strokeWidth="1.5" />)}
        <rect x="-4" y="82" width="88" height="8" fill={NAVY} />
        <rect x="-8" y="90" width="96" height="6" fill={NAVY_SOFT} stroke={NAVY} strokeWidth="1" />
        <circle cx="40" cy="18" r="4" fill={ORANGE} />
      </g>
      <g transform="translate(250 26)">
        <circle r="12" fill={GREEN_SOFT} stroke={GREEN} strokeWidth="1.5" />
        <path d="M-5 0 l4 4 l7 -8" fill="none" stroke={GREEN} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
}

export const SERVICE_ILLUSTRATIONS = {
  approvals: ApprovalIllustration,
  survey: SurveyIllustration,
  planning: LayoutIllustration,
};

export const STEP_ILLUSTRATIONS = [StepSendIllustration, StepSiteIllustration, StepFileIllustration];
