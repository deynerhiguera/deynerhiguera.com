/**
 * Night-time workspace behind the hero: a desk with code on two monitors, a window
 * over the Bucaramanga hills, a basketball hoop and an "ALL IN" neon sign.
 * Purely decorative and drawn in SVG, so it stays sharp at any size.
 */
export function HeroArt() {
  const stars = [
    [130, 160, 1.4],
    [180, 230, 1],
    [240, 150, 1.2],
    [300, 260, 0.9],
    [210, 300, 1.1],
    [330, 175, 1],
    [150, 330, 0.8],
    [270, 205, 0.8],
    [395, 260, 1],
    [120, 250, 0.9],
  ] as const;
  const cityLights = Array.from(
    { length: 26 },
    (_, i) =>
      [
        110 + ((i * 53) % 320),
        470 + ((i * 29) % 40),
        i % 3 === 0 ? "#ffd59e" : i % 3 === 1 ? "#c4a0ff" : "#ffffff",
      ] as const,
  );
  const codeLeft = [
    [40, "#c4a0ff"],
    [90, "#854ce6"],
    [60, "#6ee7f9"],
    [120, "#c4a0ff"],
    [70, "#f9a8d4"],
    [100, "#854ce6"],
    [50, "#6ee7f9"],
    [85, "#c4a0ff"],
  ] as const;
  const codeRight = [
    [70, "#854ce6"],
    [130, "#c4a0ff"],
    [90, "#6ee7f9"],
    [150, "#f9a8d4"],
    [60, "#c4a0ff"],
    [110, "#854ce6"],
    [140, "#6ee7f9"],
    [80, "#c4a0ff"],
    [120, "#854ce6"],
  ] as const;
  const books = [
    [0, 62, "#3b2470"],
    [16, 54, "#854ce6"],
    [30, 66, "#2a1f4a"],
    [46, 50, "#6714b4"],
    [62, 60, "#c4a0ff"],
    [78, 56, "#3b2470"],
    [94, 64, "#9d6af0"],
  ] as const;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="ha-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1036" />
          <stop offset="0.7" stopColor="#120b27" />
          <stop offset="1" stopColor="#0b0818" />
        </linearGradient>
        <linearGradient id="ha-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120c2e" />
          <stop offset="0.65" stopColor="#2c1858" />
          <stop offset="1" stopColor="#4a2482" />
        </linearGradient>
        <linearGradient id="ha-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#120c24" />
          <stop offset="1" stopColor="#07060f" />
        </linearGradient>
        <radialGradient id="ha-screen-glow">
          <stop offset="0" stopColor="#854ce6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#854ce6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ha-moon-glow">
          <stop offset="0" stopColor="#e9dcff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#e9dcff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ha-lamp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd59e" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffd59e" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ha-vignette" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.55" stopColor="#090917" stopOpacity="0" />
          <stop offset="1" stopColor="#090917" stopOpacity="0.85" />
        </radialGradient>
        <filter id="ha-neon" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <style>{`
          @media (prefers-reduced-motion: no-preference) {
            .ha-twinkle { animation: ha-twinkle 3.2s ease-in-out infinite; }
            .ha-twinkle:nth-child(2n) { animation-duration: 4.1s; animation-delay: -1.3s; }
            .ha-twinkle:nth-child(3n) { animation-duration: 2.7s; animation-delay: -0.6s; }
            .ha-neon { animation: ha-flicker 6s linear infinite; }
            .ha-cursor { animation: ha-blink 1.05s steps(1) infinite; }
            .ha-steam { animation: ha-steam 4s ease-in-out infinite; }
          }
          @keyframes ha-twinkle { 50% { opacity: 0.25; } }
          @keyframes ha-flicker { 0%, 18%, 22%, 62%, 64%, 100% { opacity: 1; } 20%, 63% { opacity: 0.55; } }
          @keyframes ha-blink { 50% { opacity: 0; } }
          @keyframes ha-steam { 0% { opacity: 0; transform: translateY(6px); } 40% { opacity: 0.6; } 100% { opacity: 0; transform: translateY(-14px); } }
        `}</style>
      </defs>

      {/* Room */}
      <rect width="1600" height="900" fill="url(#ha-wall)" />
      <rect y="730" width="1600" height="170" fill="url(#ha-floor)" />
      <rect y="728" width="1600" height="3" fill="#2a1f4a" />

      {/* Window over the hills */}
      <g>
        <rect
          x="90"
          y="120"
          width="360"
          height="410"
          rx="10"
          fill="url(#ha-sky)"
        />
        <circle cx="372" cy="196" r="70" fill="url(#ha-moon-glow)" />
        <circle cx="372" cy="196" r="26" fill="#e9dcff" />
        <circle cx="362" cy="190" r="26" fill="#2c1858" opacity="0.35" />
        <g fill="#ffffff">
          {stars.map(([x, y, r]) => (
            <circle
              key={`${x}-${y}`}
              className="ha-twinkle"
              cx={x}
              cy={y}
              r={r}
            />
          ))}
        </g>
        <path
          d="M90 440 L150 400 L205 425 L265 372 L330 418 L385 390 L450 430 V530 H90 Z"
          fill="#241544"
        />
        <path
          d="M90 470 L160 445 L225 465 L300 432 L370 462 L450 448 V530 H90 Z"
          fill="#170e30"
        />
        <g>
          {cityLights.map(([x, y, color], i) => (
            <circle
              key={i}
              className="ha-twinkle"
              cx={x}
              cy={y + 14}
              r="1.6"
              fill={color}
            />
          ))}
        </g>
        <rect
          x="90"
          y="120"
          width="360"
          height="410"
          rx="10"
          fill="none"
          stroke="#3a2a66"
          strokeWidth="14"
        />
        <rect x="266" y="120" width="8" height="410" fill="#3a2a66" />
        <rect x="90" y="318" width="360" height="8" fill="#3a2a66" />
        <rect x="70" y="528" width="400" height="16" rx="4" fill="#2a1f4a" />
      </g>

      {/* Poster with the brand braces */}
      <g transform="rotate(-3 590 260)">
        <rect
          x="520"
          y="175"
          width="140"
          height="185"
          rx="6"
          fill="#1d1338"
          stroke="#3a2a66"
          strokeWidth="3"
        />
        <text
          x="590"
          y="262"
          textAnchor="middle"
          fontSize="52"
          fontWeight="800"
          fill="#854ce6"
          fontFamily="monospace"
        >
          {"{ }"}
        </text>
        <rect x="548" y="292" width="84" height="6" rx="3" fill="#3a2a66" />
        <rect x="560" y="308" width="60" height="6" rx="3" fill="#3a2a66" />
      </g>

      {/* Neon sign */}
      <g className="ha-neon" filter="url(#ha-neon)">
        <text
          x="1230"
          y="170"
          textAnchor="middle"
          fontSize="46"
          fontWeight="800"
          fill="none"
          stroke="#c4a0ff"
          strokeWidth="3.5"
          fontFamily="var(--font-bricolage), sans-serif"
          letterSpacing="6"
        >
          ALL IN
        </text>
      </g>

      {/* Shelf with books and a plant */}
      <g transform="translate(0 40)">
        <rect x="1180" y="262" width="300" height="12" rx="3" fill="#3a2a66" />
        {books.map(([x, h, color]) => (
          <rect
            key={x}
            x={1200 + x}
            y={262 - h}
            width="13"
            height={h}
            rx="2"
            fill={color}
          />
        ))}
        <rect x="1340" y="232" width="34" height="30" rx="4" fill="#2a1f4a" />
        <path
          d="M1357 232 C1340 200 1330 196 1322 204 M1357 232 C1360 196 1372 188 1384 196 M1357 232 C1352 210 1356 200 1360 192"
          stroke="#5b8f6e"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="1440" cy="240" r="18" fill="#e8772e" opacity="0.9" />
      </g>

      {/* Basketball hoop */}
      <g transform="translate(-50 50)">
        <rect
          x="1270"
          y="330"
          width="190"
          height="130"
          rx="8"
          fill="#1d1338"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="4"
        />
        <rect
          x="1330"
          y="382"
          width="70"
          height="52"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="4"
        />
        <rect x="1360" y="458" width="10" height="16" fill="#3a2a66" />
        <ellipse
          cx="1365"
          cy="478"
          rx="48"
          ry="8"
          fill="none"
          stroke="#e8772e"
          strokeWidth="5"
        />
        <path
          d="M1319 480 L1332 530 L1345 482 L1356 532 L1365 484 L1374 532 L1385 482 L1398 530 L1411 480 M1332 530 H1398"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
      </g>

      {/* Desk glow */}
      <ellipse
        cx="800"
        cy="560"
        rx="420"
        ry="190"
        fill="url(#ha-screen-glow)"
      />

      {/* Lamp */}
      <g>
        <path
          d="M440 640 L455 530 L520 488"
          stroke="#3a2a66"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M500 470 L560 492 L536 520 Z" fill="#4a3480" />
        <path d="M536 516 L470 640 L640 640 Z" fill="url(#ha-lamp)" />
        <rect x="420" y="634" width="44" height="8" rx="3" fill="#3a2a66" />
      </g>

      {/* Monitors */}
      <g>
        <rect
          x="560"
          y="440"
          width="240"
          height="160"
          rx="10"
          fill="#0b0920"
          stroke="#3a2a66"
          strokeWidth="6"
        />
        {codeLeft.map(([w, color], i) => (
          <rect
            key={i}
            x={582 + (i % 3) * 14}
            y={462 + i * 16}
            width={w}
            height="6"
            rx="3"
            fill={color}
            opacity="0.85"
          />
        ))}
        <rect x="670" y="600" width="20" height="30" fill="#2a1f4a" />
        <rect x="640" y="628" width="80" height="8" rx="3" fill="#2a1f4a" />

        <rect
          x="820"
          y="420"
          width="290"
          height="185"
          rx="10"
          fill="#0b0920"
          stroke="#3a2a66"
          strokeWidth="6"
        />
        {codeRight.map(([w, color], i) => (
          <rect
            key={i}
            x={844 + (i % 4) * 14}
            y={442 + i * 16}
            width={w}
            height="6"
            rx="3"
            fill={color}
            opacity="0.85"
          />
        ))}
        <rect
          className="ha-cursor"
          x="1000"
          y="586"
          width="10"
          height="8"
          fill="#ffffff"
        />
        <rect x="955" y="605" width="22" height="25" fill="#2a1f4a" />
        <rect x="922" y="628" width="88" height="8" rx="3" fill="#2a1f4a" />
      </g>

      {/* Desk, keyboard and mug */}
      <g>
        <rect x="380" y="636" width="860" height="22" rx="5" fill="#2a1f4a" />
        <rect x="410" y="658" width="16" height="72" fill="#1d1338" />
        <rect x="1194" y="658" width="16" height="72" fill="#1d1338" />
        <rect
          x="730"
          y="618"
          width="220"
          height="16"
          rx="5"
          fill="#1d1338"
          stroke="#4a3480"
          strokeWidth="2"
        />
        <rect
          x="970"
          y="620"
          width="34"
          height="14"
          rx="7"
          fill="#1d1338"
          stroke="#4a3480"
          strokeWidth="2"
        />
        <rect x="1080" y="598" width="34" height="38" rx="5" fill="#854ce6" />
        <path
          d="M1114 606 q14 2 0 22"
          stroke="#854ce6"
          strokeWidth="5"
          fill="none"
        />
        <path
          className="ha-steam"
          d="M1092 590 q-8 -12 0 -24 q8 -12 0 -24"
          stroke="#ffffff"
          strokeOpacity="0.5"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* Plant and basketball on the floor */}
      <g>
        <path d="M300 730 L290 680 H350 L340 730 Z" fill="#2a1f4a" />
        <path
          d="M320 680 C300 620 270 600 250 610 M320 680 C318 610 330 580 350 570 M320 680 C340 630 370 620 392 630 M320 680 C305 650 290 640 276 646"
          stroke="#5b8f6e"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
      </g>
      <g transform="translate(1330 772)">
        <circle r="42" fill="#e8772e" />
        <path
          d="M-42 0 H42 M0 -42 V42 M-30 -30 C-12 -10 -12 10 -30 30 M30 -30 C12 -10 12 10 30 30"
          stroke="#7a3412"
          strokeWidth="3"
          fill="none"
        />
        <ellipse cx="0" cy="44" rx="40" ry="6" fill="#000000" opacity="0.35" />
      </g>

      <rect width="1600" height="900" fill="url(#ha-vignette)" />
    </svg>
  );
}
