"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [time, setTime] = useState("02:14:88 AM");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const t = setInterval(() => {
      const d = new Date();
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      const ss = String(d.getSeconds()).padStart(2, "0");
      setTime(`${hh}:${mm}:${ss}`);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const links = [
    { href: "#manifesto", label: "MANIFESTO" },
    { href: "#tokenomics", label: "TOKENOMICS" },
    { href: "#roadmap", label: "ROADMAP" },
    { href: "#buy", label: "HOW_2_BUY" },
    { href: "#forum", label: "/FORUM/" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-[9000]">
      {/* Top alert strip */}
      <div className="toxic-stripes h-2 w-full" />

      <nav className="bg-black/95 border-b-4 border-neon/60 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto px-4 py-2 flex items-center justify-between gap-4">
          {/* Logo block */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-neon flex items-center justify-center rotate-3 group-hover:rotate-[-3deg] transition-transform">
              <span className="font-mono text-black text-[10px] leading-none">WBM</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg neon-green tracking-tight">WHITEBOYMAXXING</span>
              <span className="font-pixel text-xs text-chrome">C:\&gt; v0.6.6 // unstable build</span>
            </div>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="font-mono text-[10px] text-dirty px-3 py-2 border border-transparent hover:border-neon hover:text-neon hover:bg-neon/10 transition-colors hover-glitch block"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <div className="font-pixel text-xs text-neon flicker-sign">
              REC ● {time}
            </div>
            <a
              href="#buy"
              className="xp-btn !text-[10px]"
            >
              [ BUY $WBM ]
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden xp-btn !text-[10px]"
            aria-label="menu"
          >
            {open ? "[X]" : "[≡]"}
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="md:hidden border-t-2 border-neon bg-black">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block font-mono text-xs text-dirty px-4 py-3 border-b border-neon/30 hover:bg-neon/10 hover:text-neon"
              >
                &gt; {l.label}
              </a>
            ))}
            <a
              href="#buy"
              onClick={() => setOpen(false)}
              className="block bg-neon text-black font-mono text-xs px-4 py-3 text-center"
            >
              [ BUY $WBM NOW ]
            </a>
          </div>
        )}
      </nav>

      {/* Ticker strip */}
      <div className="bg-black border-b-2 border-rust overflow-hidden h-7">
        <div className="marquee-track marquee-track-fast text-[11px] font-mono whitespace-nowrap py-1.5">
          {Array(2).fill(0).map((_, i) => (
            <span key={i} className="flex items-center gap-6 pr-6">
              <span className="text-neon">$WBM ▲ 4,206.9%</span>
              <span className="text-chrome">●</span>
              <span className="text-rust">MONSTER REFRIGERATOR LOCKED ✓</span>
              <span className="text-chrome">●</span>
              <span className="text-blood">CART ON FIRE @ PUMP 4</span>
              <span className="text-chrome">●</span>
              <span className="text-neon">100% COMMUNITY OWNED</span>
              <span className="text-chrome">●</span>
              <span className="text-dirty">NO KYC // NO TEAM TOKENS // NO MERCY</span>
              <span className="text-chrome">●</span>
              <span className="text-rust">SLOW MO GUITAR SMASH IN 14M</span>
              <span className="text-chrome">●</span>
              <span className="text-neon">DEX SCREENER CHART // GREEN PHOSPHOR EDITION</span>
              <span className="text-chrome">●</span>
              <span className="text-dirty">ALL HOLDERS ARE BMX KIDS</span>
              <span className="text-chrome">●</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
