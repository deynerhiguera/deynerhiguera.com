/** Falling particles, the pointer circle and the opening scribble. All decorative. */
export function Ambient({ logo }: { logo: string }) {
  const particles = Array.from({ length: 16 }, (_, i) => ({
    left: (1.5 + i * 41.3) % 100,
    top: (10.5 + i * 34.7) % 100,
    size: 1.3 + (i % 3) * 0.65,
    duration: 12 + (i % 8) * 1.2,
    delay: -1.4 * i,
  }));

  return (
    <>
      <div aria-hidden="true" className="site-particles">
        {particles.map((p, i) => (
          <span
            key={i}
            style={{
              insetInlineStart: `${p.left.toFixed(1)}%`,
              top: `${p.top.toFixed(1)}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDuration: `${p.duration.toFixed(1)}s`,
              animationDelay: `${p.delay.toFixed(1)}s`,
            }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="site-cursor">
        <span />
      </div>
      <svg aria-hidden="true" className="site-intro" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">
        <rect width="1000" height="600" fill="#090917" />
        <path
          pathLength={1}
          d="M-40 420C90 250 190 120 300 170s-60 250 60 260 170-300 300-280 30 260 150 240 120-210 260-160"
          fill="none"
          stroke="#854ce6"
          strokeWidth="70"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="500"
          y="318"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="64"
          fontWeight="800"
          style={{ fontFamily: "var(--font-bricolage)" }}
        >
          {logo}
        </text>
      </svg>
    </>
  );
}
