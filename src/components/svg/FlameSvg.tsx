/** Line-art jar candle with a CSS-flickering flame. Used as the 3D fallback and placeholder art. */
export function FlameSvg({ className = "", glow = true }: { className?: string; glow?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 280"
      className={className}
      fill="none"
      role="img"
      aria-label="Illustration of a lit candle"
    >
      <defs>
        <radialGradient id="fs-glow" cx="50%" cy="38%" r="50%">
          <stop offset="0%" stopColor="#DDBF77" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#DDBF77" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fs-flame" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#C6A04A" />
          <stop offset="100%" stopColor="#F5E7A8" />
        </linearGradient>
      </defs>
      {glow && (
        <circle cx="100" cy="86" r="92" fill="url(#fs-glow)" className="animate-glow origin-center" />
      )}
      {/* flame */}
      <g className="animate-flicker" style={{ transformOrigin: "100px 118px" }}>
        <path
          d="M100 44c14 22 22 36 22 52a22 22 0 0 1-44 0c0-16 8-30 22-52Z"
          fill="url(#fs-flame)"
          opacity="0.92"
        />
        <path d="M100 76c6 10 9 16 9 23a9 9 0 0 1-18 0c0-7 3-13 9-23Z" fill="#FFF8DC" />
      </g>
      {/* wick */}
      <path d="M100 118v18" stroke="#C6A04A" strokeWidth="2" strokeLinecap="round" />
      {/* jar */}
      <path
        d="M54 140h92v10a6 6 0 0 1-6 6v82a14 14 0 0 1-14 14H74a14 14 0 0 1-14-14v-82a6 6 0 0 1-6-6v-10Z"
        stroke="#C6A04A"
        strokeWidth="1.5"
      />
      <path d="M62 190h76" stroke="#C6A04A" strokeOpacity="0.45" strokeWidth="1" />
      <ellipse cx="100" cy="150" rx="40" ry="5" stroke="#C6A04A" strokeOpacity="0.6" strokeWidth="1" />
    </svg>
  );
}
