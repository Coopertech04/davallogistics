interface SuvIllustrationProps {
  className?: string;
  preserveAspectRatio?: string;
}

/**
 * Tasteful vector illustration of a black executive SUV.
 * Used only in the homepage hero section (per project image policy).
 */
export default function SuvIllustration({
  className = '',
  preserveAspectRatio = 'xMidYMid meet',
}: SuvIllustrationProps) {
  return (
    <svg
      viewBox="0 0 720 460"
      width="720"
      height="460"
      preserveAspectRatio={preserveAspectRatio}
      className={`block ${className}`}
      role="img"
      aria-label="Black executive SUV illustration"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c242f" />
          <stop offset="55%" stopColor="#0c1116" />
          <stop offset="100%" stopColor="#05080b" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a4a5a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#10161d" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id="wheelGrad" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#2a2f35" />
          <stop offset="70%" stopColor="#0d0f12" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7ecf2" />
          <stop offset="100%" stopColor="#c9d3df" />
        </linearGradient>
      </defs>

      {/* Floor / ground shadow */}
      <ellipse cx="360" cy="395" rx="290" ry="22" fill="#000000" opacity="0.12" />
      <rect x="0" y="378" width="720" height="82" fill="url(#floorGrad)" />

      {/* Car body */}
      <path
        d="M70 320 L110 250 Q130 220 175 212 L300 198 Q360 188 420 198 L520 212 Q580 220 610 250 L650 320 Q655 345 630 355 L600 360 L110 360 Q70 355 70 320 Z"
        fill="url(#bodyGrad)"
      />

      {/* Roof / greenhouse */}
      <path
        d="M205 215 L260 175 Q290 158 330 158 L430 158 Q470 158 500 175 L555 215 L500 232 Q470 220 430 218 L330 218 Q290 220 260 232 Z"
        fill="url(#bodyGrad)"
      />

      {/* Windows */}
      <path
        d="M240 213 L290 180 Q308 170 326 170 L414 170 Q432 170 450 180 L500 213 L470 224 Q450 214 430 213 L340 213 Q320 214 300 224 Z"
        fill="url(#glassGrad)"
      />

      {/* B-pillar */}
      <rect x="372" y="172" width="6" height="52" fill="#05080b" opacity="0.7" />

      {/* Side highlight */}
      <path
        d="M120 295 Q360 280 600 295"
        stroke="#3a4a5a"
        strokeWidth="2"
        fill="none"
        opacity="0.5"
      />

      {/* Door line */}
      <path d="M372 222 L372 345" stroke="#000000" strokeWidth="2" opacity="0.5" />
      <path d="M250 250 L250 345" stroke="#000000" strokeWidth="1.5" opacity="0.35" />
      <path d="M490 250 L490 345" stroke="#000000" strokeWidth="1.5" opacity="0.35" />

      {/* Door handles */}
      <rect x="270" y="270" width="26" height="5" rx="2.5" fill="#5a6573" opacity="0.85" />
      <rect x="400" y="270" width="26" height="5" rx="2.5" fill="#5a6573" opacity="0.85" />

      {/* Front headlight */}
      <path
        d="M600 252 Q624 254 640 270 L638 286 Q620 278 600 278 Z"
        fill="#f4f7fa"
        opacity="0.9"
      />
      <path
        d="M600 252 Q624 254 640 270"
        stroke="#aeb8c4"
        strokeWidth="1.5"
        fill="none"
      />

      {/* Tail light */}
      <path
        d="M82 258 L120 256 L122 280 L84 282 Z"
        fill="#b3342c"
        opacity="0.85"
      />

      {/* Wheel arches */}
      <circle cx="200" cy="360" r="62" fill="#05080b" opacity="0.25" />
      <circle cx="530" cy="360" r="62" fill="#05080b" opacity="0.25" />

      {/* Wheels */}
      <circle cx="200" cy="360" r="48" fill="url(#wheelGrad)" />
      <circle cx="530" cy="360" r="48" fill="url(#wheelGrad)" />

      {/* Rims */}
      <circle cx="200" cy="360" r="26" fill="#2a3038" />
      <circle cx="530" cy="360" r="26" fill="#2a3038" />
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a}>
          <rect
            x="197" y="336" width="6" height="48" rx="2"
            fill="#5a6573"
            transform={`rotate(${a} 200 360)`}
          />
          <rect
            x="527" y="336" width="6" height="48" rx="2"
            fill="#5a6573"
            transform={`rotate(${a} 530 360)`}
          />
        </g>
      ))}
      <circle cx="200" cy="360" r="6" fill="#aab4c0" />
      <circle cx="530" cy="360" r="6" fill="#aab4c0" />

      {/* Subtle brand badge */}
      <rect x="345" y="262" width="30" height="10" rx="2" fill="#aab4c0" opacity="0.18" />
    </svg>
  );
}
