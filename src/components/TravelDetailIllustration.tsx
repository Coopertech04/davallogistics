interface IllustrationProps {
  className?: string;
  preserveAspectRatio?: string;
}

/**
 * Abstract travel-detail illustration — a stylized boarding-pass / luggage
 * composition. Used as supporting travel imagery (no vehicles).
 */
export default function TravelDetailIllustration({
  className = '',
  preserveAspectRatio = 'xMidYMid meet',
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 600 420"
      width="600"
      height="420"
      preserveAspectRatio={preserveAspectRatio}
      className={`block ${className}`}
      role="img"
      aria-label="Travel details and luggage illustration"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="passGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b3a72" />
          <stop offset="100%" stopColor="#06142b" />
        </linearGradient>
        <linearGradient id="caseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16365e" />
          <stop offset="100%" stopColor="#0a1f3d" />
        </linearGradient>
      </defs>

      <rect width="600" height="420" fill="#f1f4f8" />

      {/* Soft backdrop shapes */}
      <circle cx="470" cy="90" r="80" fill="#dbe6f3" opacity="0.7" />
      <circle cx="120" cy="340" r="70" fill="#dbe6f3" opacity="0.6" />

      {/* Boarding pass */}
      <g transform="translate(70 70) rotate(-6)">
        <rect width="360" height="150" rx="14" fill="url(#passGrad)" />
        <path d="M0 60 H360" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />
        <path d="M0 90 H360" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />

        {/* Boarding pass perforation */}
        <line x1="250" y1="14" x2="250" y2="136" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 5" opacity="0.4" />

        <text x="24" y="40" fontFamily="Manrope, sans-serif" fontSize="15" fontWeight="700" fill="#cfe0f5" letterSpacing="2">
          BOARDING PASS
        </text>
        <text x="24" y="78" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" fill="#ffffff">BNI</text>
        <text x="70" y="78" fontFamily="Inter, sans-serif" fontSize="13" fill="#aab8c8">Benin City</text>

        <text x="150" y="72" fontFamily="Inter, sans-serif" fontSize="18" fill="#aab8c8">✈</text>

        <text x="190" y="78" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="700" fill="#ffffff">LOS</text>
        <text x="232" y="78" fontFamily="Inter, sans-serif" fontSize="13" fill="#aab8c8">Lagos</text>

        <text x="24" y="120" fontFamily="Inter, sans-serif" fontSize="12" fill="#aab8c8">DAVAL LOGISTICS</text>
        <text x="24" y="138" fontFamily="Inter, sans-serif" fontSize="11" fill="#5a7ba6">EXECUTIVE TRANSPORT</text>

        <rect x="270" y="100" width="70" height="34" rx="6" fill="#f4d35e" opacity="0.9" />
        <text x="305" y="122" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill="#06142b">SEAT 02A</text>
      </g>

      {/* Suitcase */}
      <g transform="translate(330 220)">
        <rect x="0" y="20" width="170" height="150" rx="14" fill="url(#caseGrad)" />
        <rect x="0" y="60" width="170" height="10" fill="#06142b" opacity="0.5" />
        {/* Handle */}
        <path d="M62 20 V8 Q62 0 72 0 H98 Q108 0 108 8 V20" stroke="#16365e" strokeWidth="8" fill="none" />
        {/* Stripe */}
        <rect x="0" y="100" width="170" height="10" fill="#08428C" opacity="0.6" />
        {/* Wheels */}
        <circle cx="20" cy="178" r="8" fill="#06142b" />
        <circle cx="150" cy="178" r="8" fill="#06142b" />
        {/* Tag */}
        <rect x="120" y="0" width="40" height="26" rx="4" fill="#f4d35e" opacity="0.9" transform="rotate(12 140 13)" />
      </g>
    </svg>
  );
}
