export default function Community() {
  const threads = [
    {
      user: "DEAN_4_LIFE",
      title: "OFFICIAL: lit the cart. it is done.",
      replies: 4206,
      views: 88_888,
      time: "2 min ago",
      sticky: true,
      avatar: "🛒",
    },
    {
      user: "TonyHawk_98",
      title: "anyone else mortgage their bmx for $WBM? asking 4 friend",
      replies: 1337,
      views: 22_104,
      time: "9 min ago",
      avatar: "🛹",
    },
    {
      user: "MonsterGremlin",
      title: "[GUIDE] how 2 chug a Java Monster while reading the chart (intermediate)",
      replies: 666,
      views: 8_512,
      time: "14 min ago",
      avatar: "👹",
    },
    {
      user: "GAS_STATION_GHOST",
      title: "i saw the WBM canopy glow brighter at 2:14 AM. cosmic event??",
      replies: 420,
      views: 4_960,
      time: "31 min ago",
      avatar: "👻",
    },
    {
      user: "razrV3_4ever",
      title: "post your suburban backyard punk show pics ITT (no Patagonia plz)",
      replies: 312,
      views: 3_104,
      time: "44 min ago",
      avatar: "📞",
    },
    {
      user: "ChainmailMike",
      title: "PSA: Dean is NOT answering DMs because he doesn't know what DMs are",
      replies: 187,
      views: 2_201,
      time: "1 hr ago",
      avatar: "⛓️",
    },
    {
      user: "FingerSk8erBoi",
      title: "anyone got tech deck wbm collab leaks?",
      replies: 144,
      views: 1_870,
      time: "1 hr ago",
      avatar: "🤏",
    },
    {
      user: "MIDS_DETECTOR",
      title: "[REKT REPORT] 88 mids got liquidated this hour, post your screenshots",
      replies: 909,
      views: 12_303,
      time: "2 hr ago",
      avatar: "💀",
    },
  ];

  const online = [
    "DEAN_4_LIFE",
    "MonsterGremlin",
    "TonyHawk_98",
    "MIDS_DETECTOR",
    "razrV3_4ever",
    "burnoutbob",
    "x_VAPELORD_x",
    "GAS_STATION_GHOST",
    "FingerSk8erBoi",
    "ChainmailMike",
    "WBMxxQUEENxx",
    "DoritoDustKing",
    "OakleySnipes",
    "PumpJockey99",
  ];

  return (
    <section
      id="forum"
      className="relative py-20 md:py-32 border-t-4 border-chrome/40 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #0a0a14 0%, #1a1a2e 50%, #050510 100%)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-rust mb-2">// THE.FORUMS // est. 2003 // mods are asleep</div>
            <h2 className="font-display text-5xl md:text-7xl text-3d-rust glitch" data-text="/THE FORUMS/">
              /THE FORUMS/
            </h2>
            <p className="font-pixel text-sm md:text-base text-chrome mt-3">
              &gt; powered by phpBB 2.0.6, allegedly. last patched never.
            </p>
          </div>
          <div className="flex gap-2">
            <span className="sticker bg-neon text-black px-2 py-1 font-mono text-[10px] rotate-3">★ 13,420 USERS ONLINE</span>
          </div>
        </div>

        {/* Forum board */}
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main thread list */}
          <div className="lg:col-span-3 bg-[#1a1a2e] border-2 border-[#444]">
            {/* Forum header */}
            <div className="bg-gradient-to-r from-[#39ff14] to-[#2ad60c] text-black px-4 py-2 flex items-center justify-between">
              <div className="font-display text-lg">★ GENERAL DISCUSSION // PARKING LOT ★</div>
              <div className="font-mono text-[10px]">[ NEW THREAD ] [ MARK ALL READ ]</div>
            </div>

            {/* Column headers */}
            <div className="bg-[#0a0a14] text-chrome font-mono text-[10px] grid grid-cols-12 px-3 py-2 border-b border-[#444]">
              <span className="col-span-7">TOPIC</span>
              <span className="col-span-2 text-center">REPLIES</span>
              <span className="col-span-1 text-center">VIEWS</span>
              <span className="col-span-2 text-right">LAST POST</span>
            </div>

            {/* Threads */}
            <ul>
              {threads.map((t, i) => (
                <li
                  key={i}
                  className={`grid grid-cols-12 px-3 py-3 border-b border-[#222] hover:bg-[#39ff14]/5 transition-colors items-center ${
                    t.sticky ? "bg-rust/10" : ""
                  }`}
                >
                  <div className="col-span-7 flex items-start gap-3">
                    <div className="text-2xl flex-shrink-0">{t.avatar}</div>
                    <div className="min-w-0">
                      {t.sticky && (
                        <span className="font-mono text-[9px] bg-rust text-black px-1 py-0.5 mr-1">
                          📌 STICKY
                        </span>
                      )}
                      <a href="#" className="font-pixel text-base text-neon hover:underline break-words">
                        {t.title}
                      </a>
                      <div className="font-mono text-[10px] text-chrome mt-0.5">
                        by <span className="text-rust">{t.user}</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 text-center font-pixel text-sm text-dirty">{t.replies.toLocaleString()}</div>
                  <div className="col-span-1 text-center font-pixel text-sm text-chrome">{t.views.toLocaleString()}</div>
                  <div className="col-span-2 text-right font-mono text-[10px] text-chrome">{t.time}</div>
                </li>
              ))}
            </ul>

            {/* Pagination */}
            <div className="bg-[#0a0a14] px-3 py-2 flex items-center justify-between border-t border-[#444]">
              <div className="font-mono text-[10px] text-chrome">Page 1 of 666</div>
              <div className="flex gap-1 font-mono text-[10px]">
                {[1, 2, 3, "...", 666].map((p, i) => (
                  <a key={i} href="#" className={`px-2 py-1 border ${p === 1 ? "bg-neon text-black border-neon" : "text-dirty border-[#444] hover:border-neon hover:text-neon"}`}>
                    {p}
                  </a>
                ))}
                <a href="#" className="px-2 py-1 border border-[#444] text-dirty hover:border-neon hover:text-neon">NEXT &gt;</a>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">
            {/* Online users */}
            <div className="bg-black border-2 border-neon p-4">
              <div className="font-display text-lg neon-green mb-3">★ ONLINE NOW</div>
              <ul className="space-y-1 font-mono text-xs">
                {online.map((u) => (
                  <li key={u} className="flex items-center gap-2 text-chrome">
                    <span className="w-2 h-2 bg-neon rounded-full animate-pulse" />
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
              <div className="font-pixel text-xs text-chrome mt-3 opacity-70">
                &gt; +13,406 lurkers (cowards)
              </div>
            </div>

            {/* Shoutbox */}
            <div className="bg-[#0a1a0a] border-2 border-rust p-4">
              <div className="font-display text-lg neon-orange mb-3">📢 SHOUTBOX</div>
              <ul className="space-y-1 font-pixel text-xs">
                <li><span className="text-neon">&lt;DEAN&gt;</span> the cart is lit</li>
                <li><span className="text-rust">&lt;Mike&gt;</span> ^^ BASED</li>
                <li><span className="text-neon">&lt;burnoutbob&gt;</span> mortgaged the bmx</li>
                <li><span className="text-blood">&lt;MIDS&gt;</span> can someone</li>
                <li><span className="text-blood">&lt;MIDS&gt;</span> send me the contract</li>
                <li><span className="text-neon">&lt;DEAN&gt;</span> no</li>
                <li><span className="text-rust">&lt;OakleySnipes&gt;</span> lmaoooo</li>
                <li><span className="text-neon">&lt;wbmQUEEN&gt;</span> drop the mixtape already</li>
              </ul>
              <input
                type="text"
                placeholder="type something..."
                className="w-full mt-3 bg-black border border-rust text-dirty font-pixel text-xs p-1 focus:outline-none focus:border-neon"
              />
            </div>

            {/* Socials */}
            <div className="bg-black border-2 border-chrome/40 p-4">
              <div className="font-display text-lg neon-chrome mb-3">★ JOIN THE PARKING LOT</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { l: "X / TWITTER", h: "https://x.com" },
                  { l: "TELEGRAM", h: "#" },
                  { l: "DISCORD", h: "#" },
                  { l: "DEXSCREEN", h: "#" },
                ].map((s) => (
                  <a
                    key={s.l}
                    href={s.h}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="xp-btn !text-[9px] block text-center"
                  >
                    {s.l}
                  </a>
                ))}
              </div>
              <div className="font-pixel text-[11px] text-chrome mt-3 opacity-70">
                &gt; replace these with your real handles before deploy.
              </div>
            </div>
          </aside>
        </div>

        {/* Featured "post" / underground skate mag spread */}
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          <article className="md:col-span-2 bg-black border-2 border-rust p-6 relative">
            <div className="absolute top-2 right-2 sticker bg-rust text-black px-2 py-1 font-mono text-[10px]">
              FRONT PAGE // ISSUE #023
            </div>
            <div className="font-mono text-xs text-neon mb-2">SKATE MAG // RAW DOG ZINE</div>
            <h3 className="font-display text-3xl md:text-4xl text-3d-toxic mb-3">
              "I HEARD ABOUT $WBM IN THE BACK ROOM OF A GAMESTOP"
            </h3>
            <p className="font-graf text-xl text-dirty leading-tight mb-4">
              An exclusive interview with DEAN, the only person who legally
              speaks for the WBM movement. Conducted in a Sonic parking lot.
              Lasted 4 minutes. He drank 2 medium cherry limeades.
            </p>
            <p className="font-pixel text-sm text-chrome leading-relaxed">
              "look man it's not deep," DEAN said, eating a tot. "we just
              wanted a token for the boys. mids kept stealing our energy at
              the pump. now they can't. now we're the pump." He then dropped
              the tot and looked at the sky for 14 seconds before walking away
              without saying goodbye. The interview was over.
            </p>
            <div className="flex gap-2 mt-4 font-mono text-[10px] text-chrome">
              <span>FILED UNDER:</span>
              <span className="bg-neon text-black px-2 py-0.5">#WBMARMY</span>
              <span className="bg-rust text-black px-2 py-0.5">#NOMIDS</span>
              <span className="bg-blood text-dirty px-2 py-0.5">#PARKINGLOTPILLED</span>
            </div>
          </article>

          <aside className="bg-neon text-black p-6 -rotate-2 chrome-border">
            <div className="font-display text-2xl mb-2">★ FAN ART ★</div>
            <p className="font-pixel text-sm leading-tight mb-3">
              drawn by a 14 year old on a TI-83 during pre-calc. now hangs in
              the WBM hall of fame (it's a stapled flyer).
            </p>
            <div className="bg-black p-3 font-mono text-[10px] text-neon leading-tight whitespace-pre">
{`     ___________
    |  WBM       |
    |  ▓▓▓▓▓▓    |
    |  ▓ $ ▓     |
    |  ▓▓▓▓▓     |
    |   | |      |
    |  /   \\     |
     -----------
        | |
       _| |_
      |_____|`}
            </div>
            <div className="font-mono text-[10px] mt-2">submitted by user: razrV3_4ever</div>
          </aside>
        </div>
      </div>
    </section>
  );
}
