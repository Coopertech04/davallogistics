interface IllustrationProps {
  className?: string;
  preserveAspectRatio?: string;
}

/**
 * Abstract route / journey illustration — a winding road over rolling terrain
 * with route markers. Used as supporting travel imagery (no vehicles).
 */
export default function RouteIllustration({
  className = '',
  preserveAspectRatio = 'xMidYMid meet',
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 600 400"
      width="600"
      height="400"
      preserveAspectRatio={preserveAspectRatio}
      className={`block ${className}`}
      role="img"
      aria-label="Winding road route illustration"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="terrainGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef3f9" />
          <stop offset="100%" stopColor="#dce6f1" />
        </linearGradient>
        <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b3a72" />
          <stop offset="100%" stopColor="#08428C" />
        </linearGradient>
      </defs>

      <rect width="600" height="400" fill="url(#terrainGrad)" />

      {/* Rolling hills */}
      <path d="M0 260 Q150 220 300 250 T600 240 V400 H0 Z" fill="#c9d8ea" opacity="0.7" />
      <path d="M0 300 Q200 270 400 295 T600 290 V400 H0 Z" fill="#b4c7df" opacity="0.6" />

      {/* Winding road */}
      <path
        d="M-20 380 C120 320 160 360 300 280 S480 200 620 240"
        stroke="url(#roadGrad)"
        strokeWidth="34"
        fill="none"
        strokeLinecap="round"
      />
      {/* Road centre line */}
      <path
        d="M-20 380 C120 320 160 360 300 280 S480 200 620 240"
        stroke="#ffffff"
        strokeWidth="2.5"
        fill="none"
        strokeDasharray="14 14"
        opacity="0.8"
      />

      {/* Route markers */}
      <g>
        <circle cx="80" cy="352" r="10" fill="#08428C" />
        <circle cx="80" cy="352" r="4" fill="#ffffff" />
        <circle cx="300" cy="280" r="10" fill="#08428C" />
        <circle cx="300" cy="280" r="4" fill="#ffffff" />
        <circle cx="520" cy="226" r="10" fill="#08428C" />
        <circle cx="520" cy="226" r="4" fill="#ffffff" />
      </g>

      {/* Decorative pin at destination */}
      <g transform="translate(520 206)">
        <path d="M0 0 C-10 -14 -6 -26 0 -26 C6 -26 10 -14 0 0 Z" fill="#0B56AA" />
        <circle cx="0" cy="-20" r="4" fill="#ffffff" />
      </g>

      {/* Sun / soft light */}
      <circle cx="520" cy="80" r="36" fill="#f4d35e" opacity="0.15" />
      <circle cx="520" cy="80" r="20" fill="#f4d35e" opacity="0.25" />
    </svg>
  );
}
