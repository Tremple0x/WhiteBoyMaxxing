"use client";

import { useEffect, useState } from "react";

export default function Tokenomics() {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  const allocations = [
    { label: "LIQUIDITY POOL",   pct: 80, color: "#39ff14", note: "locked til the canopy collapses" },
    { label: "COMMUNITY AIRDROP", pct: 10, color: "#ff6b1a", note: "for the certified BMX boys" },
    { label: "BURN WALLET",       pct: 6,  color: "#ff2a2a", note: "lit on fire on stream" },
    { label: "DEV / OPS",         pct: 4,  color: "#c8c8d0", note: "monster cans + ramen" },
  ];

  // Build pie chart paths
  let cumulative = 0;
  const slices = allocations.map((a) => {
    const start = cumulative;
    cumulative += a.pct;
    const end = cumulative;
    const startAngle = (start / 100) * 2 * Math.PI - Math.PI / 2;
    const endAngle = (end / 100) * 2 * Math.PI - Math.PI / 2;
    const large = a.pct > 50 ? 1 : 0;
    const r = 80;
    const cx = 100, cy = 100;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    return {
      ...a,
      path: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`,
    };
  });

  return (
    <section id="tokenomics" className="relative py-20 md:py-32 border-t-4 border-rust overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at top, #0a1f0a 0%, #050505 80%)",
      }}
    >
      {/* Header */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative">
        <div className="mb-12 flex flex-wrap items-end gap-4">
          <div>
            <div className="font-mono text-xs text-neon mb-2">// boot &gt; reading tokenomics.sys</div>
            <h2 className="font-display text-5xl md:text-7xl text-3d-rust glitch" data-text="TOKENOMICS">
              TOKENOMICS
            </h2>
            <p className="font-pixel text-base text-chrome mt-3 max-w-2xl">
              Displayed on a broken CRT monitor we found behind the dumpster.
              The numbers might be wrong. They're not.
            </p>
          </div>
          <div className="sticker bg-blood px-3 py-1 font-mono text-[10px] text-dirty rotate-3">
            !! FULLY DOXXED COIN !!
          </div>
        </div>

        {/* Main CRT Monitor */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Big monitor */}
          <div className="lg:col-span-3 relative">
            <div className="bg-[#2a2a2a] p-6 rounded-2xl border-4 border-[#555] shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
              {/* monitor logo */}
              <div className="flex items-center justify-between mb-3 px-2">
                <div className="font-mono text-[10px] text-chrome">SUNBLEACHED ™ MONITOR // 1998</div>
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-rust rounded-full" />
                  <span className="w-2 h-2 bg-neon rounded-full animate-pulse" />
                </div>
              </div>

              <div className="crt-screen screen-flicker p-6 md:p-10 min-h-[420px] relative">
                <div className="relative z-10">
                  <div className="font-pixel text-neon text-xs mb-2">
                    C:\WBM\TOKENOMICS\&gt; cat allocations.dat
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 items-center">
                    {/* SVG pie chart */}
                    <div className="relative">
                      <svg viewBox="0 0 200 200" className="w-full max-w-[280px] mx-auto">
                        <defs>
                          <filter id="crtglow">
                            <feGaussianBlur stdDeviation="2" />
                          </filter>
                        </defs>
                        {slices.map((s) => (
                          <path
                            key={s.label}
                            d={s.path}
                            fill={s.color}
                            opacity={hoveredSlice === null || hoveredSlice === s.label ? 0.85 : 0.3}
                            stroke="#000"
                            strokeWidth="2"
                            onMouseEnter={() => setHoveredSlice(s.label)}
                            onMouseLeave={() => setHoveredSlice(null)}
                            style={{ cursor: "pointer", transition: "opacity 0.2s", filter: "url(#crtglow)" }}
                          />
                        ))}
                        <circle cx="100" cy="100" r="30" fill="#000" stroke="#39ff14" strokeWidth="2" />
                        <text x="100" y="98" textAnchor="middle" fill="#39ff14" fontFamily="VT323" fontSize="14">
                          $WBM
                        </text>
                        <text x="100" y="112" textAnchor="middle" fill="#39ff14" fontFamily="VT323" fontSize="10">
                          1B SUPPLY
                        </text>
                      </svg>
                    </div>

                    {/* legend */}
                    <ul className="space-y-2 font-pixel text-neon">
                      {allocations.map((a) => (
                        <li
                          key={a.label}
                          className="flex items-start gap-2 hover:bg-neon/10 px-2 py-1 -mx-2 transition-colors cursor-pointer"
                          onMouseEnter={() => setHoveredSlice(a.label)}
                          onMouseLeave={() => setHoveredSlice(null)}
                        >
                          <span
                            className="w-3 h-3 mt-1.5 flex-shrink-0"
                            style={{ background: a.color, boxShadow: `0 0 6px ${a.color}` }}
                          />
                          <div className="text-sm">
                            <div className="flex justify-between gap-3">
                              <span>{a.label}</span>
                              <span className="text-rust">{a.pct}%</span>
                            </div>
                            <div className="text-xs text-chrome opacity-70 leading-tight">
                              &gt; {a.note}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="font-pixel text-[11px] text-neon/70 mt-6 leading-tight">
                    &gt; total_supply: 1,000,000,000<br/>
                    &gt; ticker: WBM<br/>
                    &gt; network: SOLANA (mainnet)<br/>
                    &gt; tax: 0% buy / 0% sell — we are not your enemy<br/>
                    &gt; lp_locked: 24 months via streamflow<br/>
                    &gt; mint_authority: renounced (rip)<br/>
                    &gt; freeze_authority: renounced (also rip)<span className="cursor-blink"></span>
                  </div>
                </div>
              </div>

              {/* Monitor controls */}
              <div className="flex items-center justify-between mt-3 px-2">
                <div className="flex gap-2">
                  {["PWR", "BRT", "CTR", "V/H"].map((b) => (
                    <button
                      key={b}
                      className="bg-[#555] hover:bg-[#777] text-[#222] font-mono text-[9px] w-10 h-5 rounded-sm border border-[#222]"
                    >
                      {b}
                    </button>
                  ))}
                </div>
                <div className="font-mono text-[10px] text-chrome">VGA OK · 800×600</div>
              </div>
            </div>

            {/* Sticker on monitor */}
            <div className="absolute -top-3 -left-3 sticker bg-dirty text-black px-3 py-1 font-mono text-[10px]">
              ⚠ PROPERTY OF DEAN ⚠
            </div>
          </div>

          {/* Side stack of small CRTs */}
          <div className="lg:col-span-2 space-y-4">
            <SmallCRT title="SUPPLY" lines={[
              "1,000,000,000",
              "ONE BILLION TOKENS",
              "no more. no less.",
              "no inflation. no rebase.",
            ]} accent="#39ff14" />

            <SmallCRT title="TAX // 0 / 0" lines={[
              "no buy tax.",
              "no sell tax.",
              "no developer salary.",
              "no exit liquidity hat.",
              "no.",
            ]} accent="#ff6b1a" />

            <SmallCRT title="LP STATUS" lines={[
              "[████████████░░] 92%",
              "LOCKED // STREAMFLOW",
              "BURN ADDR VERIFIED",
              "honestly trust nobody",
            ]} accent="#ff2a2a" />
          </div>
        </div>

        {/* Long ticker tape */}
        <div className="mt-10 bg-black border-2 border-neon overflow-hidden">
          <div className="marquee-track marquee-track text-neon font-mono text-xs whitespace-nowrap py-2">
            {Array(2).fill(0).map((_, i) => (
              <span key={i} className="flex gap-6 pr-6">
                <span>$WBM BUY: $0.00069</span><span>·</span>
                <span>SELL: $0.00069</span><span>·</span>
                <span className="text-rust">VOL 24H: $4,206,900</span><span>·</span>
                <span>HOLDERS: 13,420</span><span>·</span>
                <span className="text-rust">LP: $1.2M LOCKED</span><span>·</span>
                <span>MCAP: $6.9M</span><span>·</span>
                <span className="text-blood">MIDS REKT THIS HOUR: 88</span><span>·</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SmallCRT({ title, lines, accent }) {
  return (
    <div className="bg-[#2a2a2a] p-3 rounded-xl border-4 border-[#555]">
      <div className="font-mono text-[9px] text-chrome flex justify-between mb-2 px-1">
        <span>{title}.exe</span>
        <span className="text-rust">●</span>
      </div>
      <div className="crt-screen screen-flicker p-4 min-h-[140px] relative">
        <div className="relative z-10 font-pixel text-sm" style={{ color: accent, textShadow: `0 0 6px ${accent}` }}>
          {lines.map((l, i) => (
            <div key={i} className="leading-tight">&gt; {l}</div>
          ))}
          <span className="cursor-blink" style={{ color: accent }}></span>
        </div>
      </div>
    </div>
  );
}
