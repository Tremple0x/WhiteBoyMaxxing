export default function Footer() {
  return (
    <footer className="relative bg-black border-t-4 border-neon overflow-hidden">
      {/* Top danger strip */}
      <div className="toxic-stripes h-2" />

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12 relative">
        {/* Massive text */}
        <div className="font-display text-[18vw] md:text-[14vw] leading-none text-3d-toxic glitch -mb-4" data-text="WBM 4 LIFE">
          WBM 4 LIFE
        </div>

        <div className="grid md:grid-cols-4 gap-8 mt-8">
          {/* Column 1 — about */}
          <div>
            <div className="font-display text-xl neon-green mb-3">★ THE COIN</div>
            <p className="font-pixel text-sm text-chrome leading-relaxed">
              $WBM is an unregistered, un-incorporated, fully-degenerate
              memecoin born in a Texas gas station parking lot in 2026. We
              have no team. We have no roadmap. We have DEAN. That's it.
            </p>
          </div>

          {/* Column 2 — links */}
          <div>
            <div className="font-display text-xl neon-orange mb-3">★ NAVIGATE</div>
            <ul className="space-y-1 font-mono text-xs">
              {["MANIFESTO", "TOKENOMICS", "ROADMAP", "HOW 2 BUY", "FORUM"].map((l) => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(/ /g, "")}`} className="text-dirty hover:text-neon hover:underline">
                    &gt; {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — disclaimer */}
          <div>
            <div className="font-display text-xl neon-blood mb-3">⚠ DISCLAIMER ⚠</div>
            <p className="font-pixel text-xs text-chrome leading-relaxed opacity-90">
              Not financial advice. Not investment advice. Not legal advice.
              Not even good advice. $WBM is a memecoin with zero utility past
              the vibe. Buy responsibly. Sell responsibly. Burn the cart
              responsibly. We are not liable for your bag, your bike, or your
              choices at 2 AM.
            </p>
          </div>

          {/* Column 4 — visitor counter */}
          <div>
            <div className="font-display text-xl neon-chrome mb-3">★ STATS</div>
            <div className="bg-[#001100] border-2 border-neon p-3 font-pixel text-neon text-sm leading-tight">
              <div>visitors: 1,337,420</div>
              <div>since: 12.31.2025</div>
              <div>last update: 2 sec ago</div>
              <div>web ring: <span className="text-rust">[PREV]</span> · <span className="text-rust">[NEXT]</span></div>
              <div className="mt-2 text-chrome opacity-70">best viewed at</div>
              <div className="text-chrome opacity-70">800x600 / IE 5.5+</div>
            </div>
            <div className="mt-3 flex gap-2 flex-wrap">
              <span className="font-pixel text-[10px] bg-neon text-black px-2 py-1">★ HTML 4.01 ★</span>
              <span className="font-pixel text-[10px] bg-rust text-black px-2 py-1">★ ANTI-RUG ★</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 pt-6 border-t border-chrome/20 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-[10px] text-chrome">
            © 2026 WHITEBOYMAXXING. ALL WRONGS RESERVED. WBM™ IS PROBABLY NOT A TRADEMARK.
          </div>
          <div className="font-pixel text-xs text-neon">
            built at 2 AM by the gas station dimension
            <span className="cursor-blink"></span>
          </div>
        </div>

        {/* Hidden meme reference */}
        <div className="font-mono text-[8px] text-chrome/30 mt-4 text-center">
          [ if you scrolled all the way down here you're already maxxed. respect. ]
        </div>
      </div>

      {/* Bottom strip */}
      <div className="danger-stripes h-2" />
    </footer>
  );
}
