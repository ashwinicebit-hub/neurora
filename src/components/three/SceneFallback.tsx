export function SceneFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-sm border border-[#E2DDD3] bg-[#EFECE5]/70"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div className="bg-editorial-grid absolute inset-0 opacity-70" />

      {/* Geometric Neural Composition (Warm Charcoal, Orange, Yellow — zero blue) */}
      <svg
        viewBox="0 0 400 400"
        className="relative z-10 h-[82%] w-[82%] max-w-[340px]"
        fill="none"
      >
        {/* Outer orbital ring */}
        <circle
          cx="200"
          cy="200"
          r="148"
          stroke="#191919"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        {/* Tilted orbital ellipse */}
        <ellipse
          cx="200"
          cy="200"
          rx="160"
          ry="68"
          transform="rotate(-24 200 200)"
          stroke="#F26A38"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <ellipse
          cx="200"
          cy="200"
          rx="145"
          ry="58"
          transform="rotate(32 200 200)"
          stroke="#E6B85C"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />

        {/* Interconnected neural edges */}
        <g stroke="#191919" strokeOpacity="0.25" strokeWidth="1.2">
          <line x1="200" y1="200" x2="115" y2="118" />
          <line x1="200" y1="200" x2="295" y2="128" />
          <line x1="200" y1="200" x2="286" y2="275" />
          <line x1="200" y1="200" x2="112" y2="268" />
          <line x1="115" y1="118" x2="295" y2="128" />
          <line x1="295" y1="128" x2="286" y2="275" />
          <line x1="286" y1="275" x2="112" y2="268" />
          <line x1="112" y1="268" x2="115" y2="118" />
        </g>

        {/* Central polyhedral core */}
        <polygon
          points="200,136 255,168 255,232 200,264 145,232 145,168"
          fill="#191919"
          fillOpacity="0.92"
          stroke="#E6B85C"
          strokeWidth="1.5"
        />
        <polygon
          points="200,158 236,179 236,221 200,242 164,221 164,179"
          fill="#F26A38"
          fillOpacity="0.9"
        />
        <circle cx="200" cy="200" r="14" fill="#F8F6F1" />

        {/* Orbital nodes */}
        <circle cx="115" cy="118" r="9" fill="#F26A38" />
        <circle cx="295" cy="128" r="11" fill="#E6B85C" />
        <circle cx="286" cy="275" r="8" fill="#191919" />
        <circle cx="112" cy="268" r="10" fill="#F26A38" />
      </svg>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#77736C]">
        <span>NEURORA // NEURAL CORE</span>
        <span>INTERACTIVE ARCHITECTURE</span>
      </div>
    </div>
  );
}
