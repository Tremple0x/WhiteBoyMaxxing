"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [glitchKey, setGlitchKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchKey((k) => k + 1);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen wet-pavement overflow-hidden pt-28 md:pt-32"
    >
      {/* Animated SVG gas station scene as background */}
      <div className="absolute inset-0 z-0 opacity-90">
        <GasStationScene />
      </div>

      {/* Smoke / fog blobs */}
      <div className="smoke w-96 h-96 bg-rust top-10 left-10 animate-pulse" />
      <div className="smoke w-[500px] h-[500px] bg-neon bottom-0 right-0" style={{ animationDelay: "1s" }} />
      <div className="smoke w-72 h-72 bg-blood top-1/3 left-1/2" />

      {/* Spotlight beams */}
      <div className="absolute top-0 left-1/4 w-32 h-screen beam opacity-40 rotate-3" />
      <div className="absolute top-0 right-1/3 w-24 h-screen beam opacity-30 -rotate-2" />

      {/* Main content */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 py-8 md:py-16">
        {/* Loading bar */}
        <div className="max-w-md mb-6">
          <div className="font-pixel text-[11px] text-neon flex justify-between mb-1">
            <span>LOADING_DIMENSION.exe</span>
            <span className="cursor-blink">97%</span>
          </div>
          <div className="h-2 bg-black border border-neon overflow-hidden">
            <div className="loadbar-fill" />
          </div>
          <div className="font-pixel text-[10px] text-chrome mt-1 opacity-70">
            &gt; loading suburban.dat ... &gt; injecting monster_energy.dll ... OK
          </div>
        </div>

        {/* Massive title */}
        <div className="relative">
          <div
            className="font-display text-[14vw] md:text-[12vw] leading-[0.85] tracking-tighter"
            key={glitchKey}
          >
            <span className="block text-3d-toxic glitch" data-text="WHITEBOY">
              WHITEBOY
            </span>
            <span className="block text-3d-rust glitch -ml-2 md:-ml-4" data-text="MAXXING">
              MAXXING
            </span>
          </div>

          {/* Stickers on top of title */}
          <div className="absolute top-0 right-0 sticker bg-neon text-black px-3 py-1 font-mono text-xs rotate-12 hidden md:block">
            CERTIFIED 100% DEGEN ★
          </div>
          <div className="absolute bottom-1/3 -right-2 md:right-10 sticker bg-blood text-dirty px-3 py-1 font-mono text-[10px] -rotate-6 hidden sm:block">
            ⚠ NOT FINANCIAL ADVICE ⚠
          </div>
          <div className="absolute top-1/4 left-1/2 sticker bg-rust text-black px-2 py-1 font-mono text-[10px] rotate-3 hidden lg:block">
            AS SEEN ON BROKEN CRT
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-8 max-w-2xl">
          <p className="font-graf text-2xl md:text-4xl text-dirty leading-tight">
            <span className="neon-green">$WBM</span> — the official memecoin of
            the <span className="text-rust">2 AM gas station</span> dimension.
            For everyone who ever lit a shopping cart on fire and felt{" "}
            <span className="line-through opacity-70">spiritually fulfilled</span>{" "}
            <span className="neon-orange">free</span>.
          </p>

          <div className="mt-6 font-pixel text-sm text-chrome leading-relaxed">
            &gt; Born in a Texaco parking lot. Powered by Dorito dust, vape
            smoke, and a flickering Monster Energy refrigerator. <br />
            &gt; This is not a project. This is not a coin. This is a{" "}
            <span className="text-neon">movement</span>.
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap gap-4 items-center">
          <a
            href="#buy"
            className="relative inline-block bg-neon text-black font-display text-lg md:text-2xl px-8 py-4 border-4 border-black hover-glitch shake-on-hover"
            style={{ boxShadow: "8px 8px 0 #000, 8px 8px 0 4px #ff6b1a" }}
          >
            <span className="absolute -top-3 -right-3 bg-blood text-dirty font-mono text-[10px] px-2 py-1 rotate-12 animate-bleep">
              !!! NEW !!!
            </span>
            ► BUY $WBM NOW
          </a>

          <a
            href="#manifesto"
            className="font-mono text-xs text-dirty border-2 border-dirty/40 px-6 py-4 hover:border-neon hover:text-neon transition-colors"
          >
            [ READ_THE_MANIFESTO.TXT ]
          </a>

          <div className="flex items-center gap-2 font-pixel text-xs text-chrome opacity-80">
            <span className="w-2 h-2 bg-blood animate-pulse rounded-full" />
            <span>LIVE FROM PUMP 7</span>
          </div>
        </div>

        {/* Bottom stats row */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-4xl">
          {[
            { l: "HOLDERS", v: "13,420", c: "neon" },
            { l: "MARKET CAP", v: "$6.9M", c: "rust" },
            { l: "MONSTER CANS LOST", v: "∞", c: "chrome" },
            { l: "CARTS ON FIRE", v: "404", c: "blood" },
          ].map((s, i) => (
            <div
              key={s.l}
              className="bg-black/80 border-2 border-chrome/30 p-3 backdrop-blur-sm"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="font-pixel text-[10px] text-chrome opacity-70">
                ## {s.l}
              </div>
              <div
                className={`font-display text-2xl md:text-3xl ${
                  s.c === "neon"
                    ? "neon-green"
                    : s.c === "rust"
                    ? "neon-orange"
                    : s.c === "blood"
                    ? "neon-blood"
                    : "neon-chrome"
                }`}
              >
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 right-0 danger-stripes h-6 z-20" />
      <div className="absolute bottom-6 left-0 right-0 bg-black border-y-2 border-neon overflow-hidden z-20 h-10">
        <div className="marquee-track text-2xl font-graf text-neon whitespace-nowrap pt-1">
          {Array(2).fill(0).map((_, i) => (
            <span key={i} className="flex items-center gap-8 pr-8">
              <span>★ WHITEBOYMAXXING ★</span>
              <span className="text-rust">// 2AM TILL DAWN //</span>
              <span>★ NO MIDS ALLOWED ★</span>
              <span className="text-chrome">// MONSTER GANG //</span>
              <span>★ DOWN BAD UP ONLY ★</span>
              <span className="text-rust">// PUMP IT TIL IT POPS //</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* SVG scene — stylized 2AM gas station overhead */
function GasStationScene() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8e0" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff8e0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0820" />
          <stop offset="60%" stopColor="#1a0d2e" />
          <stop offset="100%" stopColor="#2a1545" />
        </linearGradient>
        <linearGradient id="canopy" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="50%" stopColor="#ccc" />
          <stop offset="100%" stopColor="#666" />
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#222" />
          <stop offset="50%" stopColor="#111" />
          <stop offset="100%" stopColor="#050505" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        <filter id="strongGlow">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Sky */}
      <rect width="1600" height="600" fill="url(#sky)" />

      {/* Stars */}
      {Array.from({ length: 60 }).map((_, i) => (
        <circle
          key={i}
          cx={Math.random() * 1600}
          cy={Math.random() * 400}
          r={Math.random() * 1.5}
          fill="#fff"
          opacity={Math.random() * 0.6 + 0.2}
        />
      ))}

      {/* Moon */}
      <circle cx="200" cy="120" r="60" fill="url(#moon)" />
      <circle cx="200" cy="120" r="35" fill="#fffceb" opacity="0.9" />

      {/* Distant suburban skyline */}
      <g opacity="0.7">
        {Array.from({ length: 18 }).map((_, i) => {
          const x = i * 90;
          const h = 60 + Math.random() * 80;
          return (
            <g key={i}>
              <rect x={x} y={500 - h} width="70" height={h} fill="#0a0a14" />
              <rect x={x + 10} y={510 - h} width="8" height="8" fill="#ff8c1a" opacity="0.6" />
              <rect x={x + 30} y={530 - h} width="8" height="8" fill="#39ff14" opacity="0.4" />
              <rect x={x + 50} y={520 - h} width="6" height="6" fill="#ff6b1a" opacity="0.5" />
            </g>
          );
        })}
      </g>

      {/* Power lines */}
      <g stroke="#000" strokeWidth="2" opacity="0.8">
        <line x1="0" y1="380" x2="1600" y2="420" />
        <line x1="0" y1="395" x2="1600" y2="435" />
      </g>
      {[150, 450, 750, 1050, 1350].map((x) => (
        <g key={x}>
          <line x1={x} y1="380" x2={x} y2="500" stroke="#000" strokeWidth="3" />
          <line x1={x - 30} y1="400" x2={x + 30} y2="400" stroke="#000" strokeWidth="2" />
        </g>
      ))}

      {/* Ground */}
      <rect y="500" width="1600" height="400" fill="url(#ground)" />

      {/* Wet pavement reflections */}
      <g opacity="0.4" filter="url(#strongGlow)">
        <ellipse cx="800" cy="700" rx="600" ry="20" fill="#39ff14" />
        <ellipse cx="400" cy="750" rx="200" ry="10" fill="#ff6b1a" />
        <ellipse cx="1200" cy="780" rx="300" ry="12" fill="#39ff14" />
      </g>

      {/* Gas station canopy */}
      <g>
        <rect x="500" y="280" width="600" height="80" fill="url(#canopy)" />
        <rect x="500" y="280" width="600" height="20" fill="#ff6b1a" />
        <text x="800" y="335" textAnchor="middle" fill="#000" fontFamily="Bungee" fontSize="40" fontWeight="bold">
          WBM MART
        </text>
        {/* Support pillars */}
        <rect x="510" y="360" width="30" height="280" fill="#444" />
        <rect x="1060" y="360" width="30" height="280" fill="#444" />
        {/* Underneath glow */}
        <rect x="500" y="356" width="600" height="6" fill="#fff" opacity="0.6" filter="url(#glow)" />
      </g>

      {/* Pumps */}
      {[600, 720, 850, 970].map((x, i) => (
        <g key={x}>
          <rect x={x - 20} y="450" width="40" height="190" fill="#1a1a1a" stroke="#333" />
          <rect x={x - 15} y="460" width="30" height="40" fill="#000" />
          <rect x={x - 12} y="465" width="24" height="6" fill={i % 2 ? "#39ff14" : "#ff6b1a"} filter="url(#glow)" />
          <rect x={x - 12} y="475" width="24" height="4" fill="#39ff14" opacity="0.6" />
          <line x1={x + 15} y1="500" x2={x + 35} y2="540" stroke="#222" strokeWidth="3" />
        </g>
      ))}

      {/* Big neon sign */}
      <g transform="translate(50, 80)">
        <rect width="220" height="180" fill="#0a0a0a" stroke="#39ff14" strokeWidth="3" />
        <rect x="-4" y="-4" width="228" height="6" fill="#39ff14" filter="url(#glow)" />
        <text x="110" y="60" textAnchor="middle" fill="#39ff14" fontFamily="Monoton" fontSize="38" filter="url(#glow)">
          OPEN
        </text>
        <text x="110" y="100" textAnchor="middle" fill="#ff6b1a" fontFamily="Bungee" fontSize="20" filter="url(#glow)">
          24 / 7 / 365
        </text>
        <text x="110" y="130" textAnchor="middle" fill="#39ff14" fontFamily="VT323" fontSize="22">
          MONSTER 2 / $5
        </text>
        <text x="110" y="155" textAnchor="middle" fill="#fff" fontFamily="VT323" fontSize="18">
          NO LOITERING*
        </text>
      </g>

      {/* Flaming shopping cart */}
      <g transform="translate(280, 580)">
        <rect width="80" height="50" fill="none" stroke="#888" strokeWidth="3" />
        <line x1="0" y1="0" x2="80" y2="0" stroke="#888" strokeWidth="3" />
        {[10, 25, 40, 55, 70].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="50" stroke="#888" strokeWidth="2" />
        ))}
        <circle cx="15" cy="55" r="5" fill="#222" />
        <circle cx="65" cy="55" r="5" fill="#222" />
        {/* Fire */}
        <g filter="url(#glow)">
          <path d="M 10 -10 Q 20 -40 30 -10 Q 40 -50 50 -10 Q 60 -40 70 -10 Z" fill="#ff6b1a" />
          <path d="M 20 -10 Q 30 -30 40 -10 Q 50 -30 60 -10 Z" fill="#ffcc00" />
          <path d="M 30 -10 Q 40 -20 50 -10 Z" fill="#fff8e0" />
        </g>
      </g>

      {/* Skateboard mid-air */}
      <g transform="translate(1280, 320) rotate(25)" filter="url(#glow)">
        <ellipse cx="0" cy="0" rx="60" ry="8" fill="#39ff14" />
        <circle cx="-40" cy="8" r="6" fill="#222" stroke="#666" strokeWidth="1" />
        <circle cx="40" cy="8" r="6" fill="#222" stroke="#666" strokeWidth="1" />
        <text x="0" y="3" textAnchor="middle" fill="#000" fontFamily="Bungee" fontSize="10">
          WBM
        </text>
      </g>

      {/* Monster cans pyramid */}
      <g transform="translate(1180, 540)">
        {[
          [0, 60, 1],
          [25, 60, 1],
          [50, 60, 1],
          [75, 60, 1],
          [12, 30, 1],
          [37, 30, 1],
          [62, 30, 1],
          [25, 0, 1],
          [50, 0, 1],
          [37, -30, 1],
        ].map(([x, y], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <rect x="0" y="0" width="20" height="30" fill="#0a0a0a" />
            <path d="M 4 4 L 10 8 L 16 4 L 14 12 L 6 12 Z" fill="#39ff14" />
            <line x1="2" y1="22" x2="18" y2="22" stroke="#39ff14" strokeWidth="0.5" />
          </g>
        ))}
      </g>

      {/* CRT monitors */}
      <g transform="translate(60, 520)">
        <rect width="120" height="100" fill="#222" stroke="#666" strokeWidth="2" rx="4" />
        <rect x="8" y="8" width="104" height="80" fill="#001100" />
        <text x="60" y="35" textAnchor="middle" fill="#39ff14" fontFamily="VT323" fontSize="14" filter="url(#glow)">
          $WBM
        </text>
        <text x="60" y="55" textAnchor="middle" fill="#39ff14" fontFamily="VT323" fontSize="11">
          +4206.9%
        </text>
        <polyline
          points="14,80 30,70 45,75 60,55 75,60 90,40 105,45"
          stroke="#39ff14"
          strokeWidth="2"
          fill="none"
          filter="url(#glow)"
        />
      </g>

      {/* Graffiti */}
      <g transform="translate(1340, 510)">
        <text fill="#39ff14" fontFamily="Permanent Marker" fontSize="32" filter="url(#glow)" transform="rotate(-6)">
          WBM 4 LIFE
        </text>
      </g>

      {/* Fireworks */}
      <g filter="url(#glow)">
        <g transform="translate(400, 150)">
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <line
                key={i}
                x1="0"
                y1="0"
                x2={Math.cos(a) * 30}
                y2={Math.sin(a) * 30}
                stroke="#ff6b1a"
                strokeWidth="2"
              />
            );
          })}
        </g>
        <g transform="translate(1200, 110)">
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return (
              <line
                key={i}
                x1="0"
                y1="0"
                x2={Math.cos(a) * 25}
                y2={Math.sin(a) * 25}
                stroke="#39ff14"
                strokeWidth="2"
              />
            );
          })}
        </g>
      </g>

      {/* Lane markings on pavement */}
      {[100, 300, 500, 700, 900, 1100, 1300, 1500].map((x) => (
        <rect key={x} x={x} y="820" width="60" height="6" fill="#fff8e0" opacity="0.3" />
      ))}

      {/* Distant headlights */}
      <g filter="url(#strongGlow)">
        <circle cx="1500" cy="490" r="6" fill="#fff" />
        <circle cx="1520" cy="492" r="6" fill="#fff" />
        <circle cx="80" cy="495" r="4" fill="#ff6b1a" />
      </g>
    </svg>
  );
}
