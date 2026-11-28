// Decorative site plan illustration used as the cover of the engineer card.
export default function PlanDrawing() {
  return (
    <svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fontFamily="Manrope, system-ui, sans-serif" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="pd-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#e7e9f3" strokeWidth="1" />
        </pattern>
        <pattern id="pd-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#e4560f" strokeWidth="1" opacity="0.25" />
        </pattern>
      </defs>
      <rect width="480" height="260" fill="#fbfbfe" />
      <rect width="480" height="260" fill="url(#pd-grid)" />
      <rect x="0" y="220" width="480" height="40" fill="#f1eee8" />
      <line x1="0" y1="240" x2="480" y2="240" stroke="#cfc8bc" strokeWidth="2" strokeDasharray="16 12" />
      <g stroke="#1b1f6b" strokeWidth="1" opacity="0.6">
        <line x1="96" y1="16" x2="384" y2="16" /><line x1="96" y1="10" x2="96" y2="22" /><line x1="384" y1="10" x2="384" y2="22" />
      </g>
      <rect x="218" y="8" width="44" height="16" fill="#fbfbfe" />
      <text x="240" y="20" textAnchor="middle" fontSize="12" fill="#1b1f6b" fontWeight="600">40 ft</text>
      <rect x="96" y="32" width="288" height="176" fill="#ffffff" stroke="#1b1f6b" strokeWidth="2" />
      <rect x="96" y="32" width="288" height="176" fill="url(#pd-hatch)" />
      <rect x="120" y="48" width="240" height="140" fill="#ffffff" stroke="#e4560f" strokeWidth="1.5" strokeDasharray="6 6" />
      <rect x="132" y="58" width="216" height="120" fill="#eef0fa" stroke="#1b1f6b" strokeWidth="2.5" />
      <g stroke="#1b1f6b" strokeWidth="2">
        <line x1="236" y1="58" x2="236" y2="178" />
        <line x1="132" y1="118" x2="236" y2="118" />
        <line x1="236" y1="126" x2="348" y2="126" />
        <line x1="296" y1="126" x2="296" y2="178" />
      </g>
      <g fontSize="12" fill="#1b1f6b" fontWeight="500" textAnchor="middle">
        <text x="184" y="92">Bedroom</text>
        <text x="184" y="152">Living</text>
        <text x="292" y="96">Bedroom</text>
        <text x="266" y="156">Kitchen</text>
        <text x="322" y="156">Bath</text>
      </g>
      <g transform="translate(412 52)">
        <circle r="14" fill="#ffffff" stroke="#1b1f6b" strokeWidth="1" />
        <path d="M0 -9 L5 6 L0 3 L-5 6 Z" fill="#8a1c14" />
      </g>
    </svg>
  );
}
