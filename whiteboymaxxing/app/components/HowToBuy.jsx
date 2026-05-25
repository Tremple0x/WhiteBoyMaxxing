"use client";

import { useState } from "react";

export default function HowToBuy() {
  const [copied, setCopied] = useState(false);

  const CONTRACT = "WBMxxxYourContractAddressHerexxxxxxxxxxxxxxxxx";

  function copy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(CONTRACT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  const steps = [
    {
      n: "01",
      t: "GET A WALLET",
      d: "Phantom. Solflare. Backpack. Whichever one your homie set up for you on his Razer Blade in 11th grade. Fund it with SOL.",
      icon: "👛",
    },
    {
      n: "02",
      t: "GO TO A DEX",
      d: "Jupiter. Raydium. Birdeye. Anywhere the chart goes vertical. Paste in the contract address below. Verify it 4-7 times.",
      icon: "📟",
    },
    {
      n: "03",
      t: "SET SLIPPAGE TO HONOR",
      d: "5% if you're chill. 12% if you've got Monster in your blood. 50% if you don't even read the screen anymore.",
      icon: "🛹",
    },
    {
      n: "04",
      t: "SMASH BUY",
      d: "Confirm. Sign. Don't look at the gas fee. Welcome to the parking lot. Your first $WBM bag is on the way.",
      icon: "🔥",
    },
  ];

  return (
    <section
      id="buy"
      className="relative py-20 md:py-32 border-t-4 border-neon overflow-hidden"
      style={{ background: "linear-gradient(180deg, #050505 0%, #0a0a1a 50%, #050505 100%)" }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="font-mono text-xs text-rust mb-2">// SETUP.EXE — version 0.6.6</div>
          <h2 className="font-display text-5xl md:text-7xl text-3d-toxic glitch" data-text="HOW 2 BUY">
            HOW 2 BUY
          </h2>
          <p className="font-pixel text-sm md:text-base text-chrome mt-3 max-w-2xl mx-auto">
            &gt; 4 steps. roughly 3 minutes. less complicated than installing a Sega Genesis emulator in 2003.
          </p>
        </div>

        {/* Fake Windows XP installer */}
        <div className="bg-[#d4d0c8] border-2 border-black max-w-4xl mx-auto shadow-[8px_8px_0_#000]">
          {/* Title bar */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#0a246a] via-[#1c5dd1] to-[#3a85d9] text-white px-2 py-1">
            <div className="flex items-center gap-2 font-mono text-xs">
              <div className="w-4 h-4 bg-rust" />
              <span>WBM_SETUP_WIZARD.EXE</span>
            </div>
            <div className="flex gap-1">
              <button className="w-5 h-4 bg-[#d4d0c8] text-black text-[10px] border border-black leading-none">_</button>
              <button className="w-5 h-4 bg-[#d4d0c8] text-black text-[10px] border border-black leading-none">□</button>
              <button className="w-5 h-4 bg-blood text-white text-[10px] border border-black leading-none">×</button>
            </div>
          </div>

          {/* Menu bar */}
          <div className="bg-[#d4d0c8] border-b border-[#888] px-2 py-1 font-mono text-[10px] text-black flex gap-3">
            <span className="underline">F</span>ile
            <span><span className="underline">E</span>dit</span>
            <span><span className="underline">V</span>iew</span>
            <span><span className="underline">H</span>elp</span>
          </div>

          {/* Content area */}
          <div className="p-6 md:p-8 bg-[#ece9d8] text-black">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-neon flex items-center justify-center border-2 border-black">
                <span className="font-mono text-xs">WBM</span>
              </div>
              <div>
                <div className="font-display text-xl">Welcome to the WBM Setup Wizard</div>
                <div className="font-mono text-[11px] text-black/70">It is strongly recommended you close all other windows. There aren't any. We checked.</div>
              </div>
            </div>

            {/* Steps */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              {steps.map((s) => (
                <div key={s.n} className="bg-white border-2 border-[#888] p-4 hover:border-rust transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">{s.icon}</div>
                    <div className="flex-1">
                      <div className="font-mono text-[10px] text-rust">STEP_{s.n}</div>
                      <div className="font-display text-lg text-black mb-1">{s.t}</div>
                      <div className="font-pixel text-sm text-black/80 leading-tight">{s.d}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contract address copy */}
            <div className="bg-black p-4 border-2 border-neon">
              <div className="font-mono text-[10px] text-neon mb-2">
                $WBM CONTRACT ADDRESS // SOLANA
              </div>
              <div className="flex flex-col sm:flex-row items-stretch gap-2">
                <code className="flex-1 bg-[#001100] text-neon font-pixel text-sm p-3 border border-neon overflow-x-auto whitespace-nowrap">
                  {CONTRACT}
                </code>
                <button
                  onClick={copy}
                  className="xp-btn !text-xs flex-shrink-0"
                >
                  {copied ? "✓ COPIED" : "[ COPY ]"}
                </button>
              </div>
              <div className="font-pixel text-xs text-chrome mt-2 opacity-80">
                &gt; do NOT buy if the address doesn't match. always check the official channels below. we will never DM you first. we will never DM you ever. we don't know how DMs work.
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-6 mb-2">
              <div className="font-mono text-[11px] text-black mb-1">Status: ready to maxx</div>
              <div className="h-5 bg-white border border-black overflow-hidden">
                <div className="loadbar-fill" />
              </div>
            </div>

            {/* Wizard buttons */}
            <div className="flex justify-between items-center mt-6">
              <label className="flex items-center gap-2 font-pixel text-sm">
                <input type="checkbox" defaultChecked className="accent-black" readOnly />
                I am NOT a Patagonia vest enjoyer.
              </label>
              <div className="flex gap-2">
                <button className="xp-btn !text-xs" disabled>
                  &lt; BACK
                </button>
                <a href="#forum" className="xp-btn !text-xs">
                  NEXT &gt;
                </a>
                <button className="xp-btn !text-xs">
                  CANCEL
                </button>
              </div>
            </div>
          </div>

          {/* Status bar */}
          <div className="bg-[#d4d0c8] border-t-2 border-[#888] px-2 py-1 font-mono text-[10px] text-black/80 flex justify-between">
            <span>Connected: jupiter.exchange</span>
            <span>RPC OK · 02:14:88 AM</span>
          </div>
        </div>

        {/* Disclaimer card */}
        <div className="mt-10 max-w-4xl mx-auto danger-stripes p-1">
          <div className="bg-black p-6">
            <div className="font-mono text-xs text-rust mb-2">!! DISCLAIMER.TXT !!</div>
            <p className="font-pixel text-sm md:text-base text-dirty leading-relaxed">
              $WBM is a memecoin. It has no intrinsic value, no utility past the
              vibe, no roadmap past the next parking lot, and no team behind it
              past a guy named DEAN. Nothing on this site is financial advice.
              We are not licensed. We are not registered. We are not legally
              allowed to be near a Sonic Drive-Thru after 11 PM. Crypto is
              risky, memecoins are riskier, and 2 AM gas station memecoins are
              the riskiest thing ever invented. <span className="text-neon">DYOR. NFA. WAGMI. ALSO LMAO.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
