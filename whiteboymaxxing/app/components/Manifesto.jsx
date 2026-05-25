export default function Manifesto() {
  const tenets = [
    { n: "01", t: "NO MIDS", d: "If the chart's mid, sell. If the vibes are mid, leave. If the Monster is warm, drink it anyway." },
    { n: "02", t: "PARKING LOT > BOARDROOM", d: "Every decision gets made under the canopy fluorescents. If you can't pitch it in front of pump 4, it doesn't exist." },
    { n: "03", t: "THE CART MUST BURN", d: "Symbolic, mostly. Sometimes literal. Always televised." },
    { n: "04", t: "RESPECT THE FLICKER", d: "When the convenience store sign blinks, the market is talking to you. Listen." },
    { n: "05", t: "BMX BEFORE BUSINESS CLASS", d: "We took the bike. We ate the curb. We made it back. That's the only ROI that matters." },
    { n: "06", t: "WET PAVEMENT IS GOD", d: "It reflects everything you've ever felt at 2:14 AM. Honor it." },
  ];

  return (
    <section id="manifesto" className="relative bg-black py-20 md:py-32 overflow-hidden border-t-4 border-neon">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, transparent 0, transparent 40px, rgba(57,255,20,0.3) 40px, rgba(57,255,20,0.3) 42px)",
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono text-xs text-rust mb-2">// FILE: /docs/manifesto.txt</div>
            <h2 className="font-display text-5xl md:text-7xl text-3d-toxic glitch" data-text="THE MANIFESTO">
              THE MANIFESTO
            </h2>
            <div className="font-pixel text-sm text-chrome mt-3">
              &gt; Last edited by some kid on a Razr in 2004. Never updated since.
            </div>
          </div>
          <div className="sticker bg-rust text-black px-3 py-1 font-mono text-xs">
            CLASSIFIED ★ EYES ONLY
          </div>
        </div>

        {/* Top paragraph block */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          <div className="md:col-span-2 chrome-border bg-black/80 p-6 md:p-10 relative">
            <div className="absolute top-2 right-2 font-mono text-[10px] text-rust">CH. 01</div>
            <p className="font-graf text-2xl md:text-4xl text-dirty leading-tight">
              We were the kids in the back row. The ones with{" "}
              <span className="neon-green">Dorito dust on our hoodies</span>,
              chains from Hot Topic, and a stolen finger skateboard rattling
              around in our cargo pocket. The world told us to{" "}
              <span className="line-through opacity-60">grow up</span> get a
              LinkedIn. We told it to{" "}
              <span className="text-rust">eat asphalt</span>.
            </p>
            <p className="font-pixel text-sm md:text-base text-chrome mt-6 leading-relaxed">
              <span className="text-neon">$WBM</span> is what happens when you
              hand a memecoin to the kids who used to set off bottle rockets
              behind the Sonic. It's not a roadmap, it's a{" "}
              <span className="text-rust">roadrash</span>. It's not a
              whitepaper, it's a flyer stapled to the telephone pole behind the
              gas station that says BAND PRACTICE TONIGHT $5 BYOB. Show up or
              don't. We're playing either way.
            </p>
          </div>

          <div className="relative bg-neon p-6 -rotate-2 chrome-border">
            <div className="font-mono text-[10px] text-black mb-2">!! WARNING !!</div>
            <div className="font-display text-2xl md:text-3xl text-black leading-tight">
              IF YOU OWN A PATAGONIA VEST,<br/>
              THIS IS NOT FOR YOU.
            </div>
            <div className="font-pixel text-sm text-black mt-4 leading-tight">
              &gt; No allocations for VC funds.<br/>
              &gt; No allocations for fund-of-funds.<br/>
              &gt; No allocations for vibes-of-funds.<br/>
              &gt; All allocations for the boys.
            </div>
            <div className="absolute -bottom-3 -right-3 bg-black text-neon font-mono text-[10px] px-2 py-1 rotate-12">
              EST. 2 AM
            </div>
          </div>
        </div>

        {/* Six tenets grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tenets.map((tenet, i) => (
            <article
              key={tenet.n}
              className="relative bg-black border-2 border-dirty/40 hover:border-neon transition-colors p-6 group hover-glitch"
              style={{ transform: `rotate(${(i % 2 ? 0.7 : -0.7)}deg)` }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="font-display text-5xl text-3d-rust">{tenet.n}</div>
                <div className="font-mono text-[10px] text-chrome opacity-60 mt-2">
                  TENET_{tenet.n}.SYS
                </div>
              </div>
              <h3 className="font-display text-2xl neon-green mb-3 group-hover:animate-bleep">
                {tenet.t}
              </h3>
              <p className="font-pixel text-sm text-chrome leading-relaxed">
                {tenet.d}
              </p>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-rust" />
              <div className="absolute -top-2 -left-2 w-6 h-6 bg-neon" />
            </article>
          ))}
        </div>

        {/* Closing slab */}
        <div className="mt-14 toxic-stripes p-1">
          <div className="bg-black p-6 md:p-10 text-center">
            <div className="font-graf text-3xl md:text-5xl text-dirty leading-tight">
              "we don't have a CEO.<br/>
              <span className="neon-orange">we have a guy named DEAN.</span><br/>
              he runs the protocol from inside a 1998 chevy lumina."
            </div>
            <div className="font-mono text-xs text-chrome mt-4">
              — every official statement we've ever released
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
