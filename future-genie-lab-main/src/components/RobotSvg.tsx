const RobotSvg = () => (
  <svg viewBox="0 0 300 400" width="300" height="400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0a2a3a" />
        <stop offset="100%" stopColor="#041525" />
      </linearGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {/* Antenna */}
    <line x1="150" y1="40" x2="150" y2="70" stroke="#00ffe7" strokeWidth="2" />
    <circle cx="150" cy="35" r="6" fill="#00ffe7" filter="url(#glow)" opacity="0.9" />
    {/* Head */}
    <rect x="100" y="70" width="100" height="80" rx="16" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1.5" opacity="0.9" />
    {/* Eyes */}
    <circle cx="130" cy="110" r="12" fill="#041525" stroke="#00ffe7" strokeWidth="1.5" />
    <circle cx="170" cy="110" r="12" fill="#041525" stroke="#00ffe7" strokeWidth="1.5" />
    <circle cx="130" cy="110" r="5" fill="#00ffe7" filter="url(#glow)">
      <animate attributeName="r" values="5;3;5" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx="170" cy="110" r="5" fill="#00ffe7" filter="url(#glow)">
      <animate attributeName="r" values="5;3;5" dur="2s" repeatCount="indefinite" />
    </circle>
    {/* Mouth */}
    <rect x="125" y="130" width="50" height="6" rx="3" fill="#00ffe7" opacity="0.5" />
    {/* Neck */}
    <rect x="140" y="150" width="20" height="15" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    {/* Body */}
    <rect x="80" y="165" width="140" height="120" rx="14" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1.5" opacity="0.85" />
    {/* Chest light */}
    <circle cx="150" cy="210" r="18" fill="#041525" stroke="#00ffe7" strokeWidth="1" />
    <circle cx="150" cy="210" r="10" fill="#00ffe7" opacity="0.3" filter="url(#glow)">
      <animate attributeName="opacity" values="0.3;0.8;0.3" dur="1.5s" repeatCount="indefinite" />
    </circle>
    {/* AI text */}
    <text x="150" y="214" textAnchor="middle" fill="#00ffe7" fontSize="8" fontFamily="Orbitron, sans-serif" fontWeight="bold">
      AI
    </text>
    {/* Body lines */}
    <line x1="100" y1="240" x2="200" y2="240" stroke="#00ffe7" strokeWidth="0.5" opacity="0.3" />
    <line x1="100" y1="255" x2="200" y2="255" stroke="#00ffe7" strokeWidth="0.5" opacity="0.3" />
    {/* Arms */}
    <rect x="45" y="175" width="30" height="80" rx="10" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    <rect x="225" y="175" width="30" height="80" rx="10" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    {/* Hands */}
    <circle cx="60" cy="265" r="10" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    <circle cx="240" cy="265" r="10" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    {/* Legs */}
    <rect x="105" y="285" width="30" height="70" rx="10" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    <rect x="165" y="285" width="30" height="70" rx="10" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    {/* Feet */}
    <rect x="95" y="350" width="50" height="16" rx="8" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
    <rect x="155" y="350" width="50" height="16" rx="8" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.7" />
  </svg>
);

export default RobotSvg;
