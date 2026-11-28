interface IllustrationProps {
  className?: string;
  preserveAspectRatio?: string;
}

/**
 * Tasteful vector illustration of a modern airport terminal façade
 * with control tower. Used as supporting travel imagery (no vehicles).
 */
export default function AirportIllustration({
  className = '',
  preserveAspectRatio = 'xMidYMid meet',
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 800 520"
      width="800"
      height="520"
      preserveAspectRatio={preserveAspectRatio}
      className={`block ${className}`}
      role="img"
      aria-label="Airport terminal and control tower illustration"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a2347" />
          <stop offset="55%" stopColor="#0b3a72" />
          <stop offset="100%" stopColor="#08428C" />
        </linearGradient>
        <linearGradient id="termGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e2a4d" />
          <stop offset="100%" stopColor="#06142b" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b6ea5" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#1a3a63" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="towerGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16365e" />
          <stop offset="100%" stopColor="#0a1f3d" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="800" height="520" fill="url(#skyGrad)" />

      {/* Distant horizon glow */}
      <ellipse cx="400" cy="430" rx="380" ry="60" fill="#1c5fa8" opacity="0.35" />

      {/* Stars / lights */}
      {[
        [80, 70], [160, 110], [640, 90], [720, 130], [120, 200],
        [700, 210], [60, 260], [740, 280],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="#cfe0f5" opacity="0.7" />
      ))}

      {/* Runway */}
      <rect x="0" y="440" width="800" height="80" fill="#0a1830" />
      <g stroke="#aab8c8" strokeWidth="3" opacity="0.5">
        {[60, 200, 340, 480, 620].map((x) => (
          <line key={x} x1={x} y1="450" x2={x + 40} y2="450" />
        ))}
      </g>

      {/* Control tower */}
      <g>
        <rect x="610" y="200" width="44" height="240" fill="url(#towerGrad)" />
        <rect x="600" y="160" width="64" height="48" rx="6" fill="url(#glassGrad)" />
        <rect x="595" y="150" width="74" height="14" rx="3" fill="#06142b" />
        <circle cx="632" cy="140" r="4" fill="#f4d35e" opacity="0.9">
          <animate attributeName="opacity" values="0.9;0.3;0.9" dur="3s" repeatCount="indefinite" />
        </circle>
        <rect x="628" y="408" width="8" height="32" fill="#06142b" />
      </g>

      {/* Terminal building */}
      <rect x="80" y="260" width="480" height="180" rx="8" fill="url(#termGrad)" />
      {/* Curved canopy */}
      <path
        d="M60 270 Q320 220 580 270 L580 292 Q320 244 60 292 Z"
        fill="#0a2244"
      />
      {/* Glass curtain wall */}
      <rect x="100" y="300" width="440" height="120" rx="4" fill="url(#glassGrad)" />
      {/* Window mullions */}
      <g stroke="#06142b" strokeWidth="3" opacity="0.6">
        {[160, 220, 280, 340, 400, 460, 520].map((x) => (
          <line key={x} x1={x} y1="300" x2={x} y2="420" />
        ))}
      </g>
      <line x1="100" y1="360" x2="540" y2="360" stroke="#06142b" strokeWidth="3" opacity="0.6" />

      {/* Entrance glow */}
      <rect x="290" y="380" width="60" height="60" rx="4" fill="#f4d35e" opacity="0.18" />

      {/* Entrance signage */}
      <rect x="240" y="248" width="160" height="22" rx="4" fill="#06142b" />
      <text
        x="320" y="264" textAnchor="middle"
        fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700"
        fill="#cfe0f5" letterSpacing="2"
      >
        BENIN AIRPORT
      </text>

      {/* Departure / arrival lights along apron */}
      {[100, 180, 260, 340, 420, 500].map((x, i) => (
        <circle key={x} cx={x} cy="455" r="3" fill={i % 2 ? "#f4d35e" : "#cfe0f5"} opacity="0.85" />
      ))}
    </svg>
  );
}
