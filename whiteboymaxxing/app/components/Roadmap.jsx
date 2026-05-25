export default function Roadmap() {
  const phases = [
    {
      name: "PHASE I",
      title: "THE PARKING LOT",
      tag: "LAUNCH",
      color: "neon",
      rot: -3,
      bg: "bg-neon",
      tasks: [
        "TGE on Solana mainnet",
        "Lock 80% LP for 24 months",
        "Renounce mint authority",
        "Burn freeze authority",
        "Lit 1 (one) shopping cart on fire",
        "Onboard DEAN as protocol custodian",
      ],
    },
    {
      name: "PHASE II",
      title: "THE GAS STATION",
      tag: "ECOSYSTEM",
      color: "rust",
      rot: 2,
      bg: "bg-rust",
      tasks: [
        "Launch /wbm/ vintage internet forum",
        "Open the Monster Energy refrigerator™ rewards portal",
        "Drop the WBM x FINGER SKATEBOARD collab",
        "Stake-to-burn pump game (CRT terminal interface)",
        "Onboard the BMX kids (formally)",
        "First IRL meetup behind a 7-Eleven",
      ],
    },
    {
      name: "PHASE III",
      title: "THE SUBURBAN APOCALYPSE",
      tag: "EXPANSION",
      color: "blood",
      rot: -2,
      bg: "bg-blood",
      tasks: [
        "List on a major DEX aggregator",
        "Bridge to 17 chains via friend of the family",
        "$WBM staking vault w/ rising floor",
        "Drop the WBM mixtape (cassette only)",
        "Sponsor 1 (one) backyard punk show",
        "Buy a billboard on I-37 that just says 'WBM'",
      ],
    },
    {
      name: "PHASE IV",
      title: "THE BLAZE OF GLORY",
      tag: "ENDGAME",
      color: "chrome",
      rot: 3,
      bg: "bg-dirty",
      tasks: [
        "WBM Foundation (a folding table)",
        "WBM Records (cassette label, exclusively)",
        "WBM Skatepark (one ramp, behind a Wawa)",
        "Acquire a defunct Blockbuster",
        "Run for city council in Corpus Christi",
        "Light the final cart",
      ],
    },
  ];

  return (
    <section
      id="roadmap"
      className="relative py-20 md:py-32 overflow-hidden border-t-4 border-blood"
      style={{
        background:
          "linear-gradient(180deg, #0a0a0a 0%, #1a0a0a 60%, #0a0a0a 100%)",
      }}
    >
      {/* Brick texture suggestion */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0, transparent 38px, rgba(120,40,20,0.4) 38px, rgba(120,40,20,0.4) 40px), repeating-linear-gradient(90deg, transparent 0, transparent 80px, rgba(120,40,20,0.3) 80px, rgba(120,40,20,0.3) 82px)",
        }}
      />

      <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
          <div>
            <div className="font-mono text-xs text-neon mb-2">// PUNK FLYER WALL // BEHIND THE LOAF N JUG</div>
            <h2 className="font-display text-5xl md:text-7xl text-3d-toxic glitch" data-text="THE ROADMAP">
              THE ROADMAP
            </h2>
            <p className="font-pixel text-sm md:text-base text-chrome mt-3">
              &gt; pinned, stapled, and weather-damaged. read at your own risk.
            </p>
          </div>
          <div className="flex gap-2 sticker">
            <span className="bg-neon text-black px-2 py-1 font-mono text-[10px] rotate-3">★ NO ROADBLOCK</span>
            <span className="bg-blood text-dirty px-2 py-1 font-mono text-[10px] -rotate-3">JUST ROADRASH</span>
          </div>
        </div>

        {/* Flyer collage grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {phases.map((p, i) => (
            <article
              key={p.name}
              className="relative group"
              style={{ transform: `rotate(${p.rot}deg)` }}
            >
              {/* Tape strips */}
              <div className="absolute -top-3 -left-3 w-16 h-6 bg-yellow-200/80 -rotate-12 z-20" />
              <div className="absolute -top-3 -right-2 w-12 h-5 bg-yellow-200/80 rotate-12 z-20" />

              {/* Staple */}
              <div className="absolute top-1 right-3 w-4 h-1 bg-chrome z-20 shadow-sm" />

              {/* Flyer body */}
              <div className={`relative ${p.bg} text-black p-5 group-hover:rotate-0 transition-transform duration-300 chrome-border`}>
                {/* phase header */}
                <div className="flex items-baseline justify-between border-b-4 border-black pb-2 mb-3">
                  <span className="font-mono text-[10px] font-bold">{p.tag}</span>
                  <span className="font-mono text-[10px]">#{i + 1}/4</span>
                </div>

                <div className="font-display text-2xl mb-1">{p.name}</div>
                <div className="font-graf text-3xl leading-none mb-4">
                  {p.title}
                </div>

                {/* tasks */}
                <ul className="space-y-1.5">
                  {p.tasks.map((t, j) => (
                    <li key={j} className="font-pixel text-sm leading-tight flex items-start gap-2">
                      <input
                        type="checkbox"
                        defaultChecked={i === 0 && j < 4}
                        className="mt-1 flex-shrink-0 accent-black"
                        readOnly
                      />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>

                {/* Tear-off tabs at bottom */}
                <div className="flex gap-px mt-5 -mx-2 -mb-2 border-t-2 border-dashed border-black pt-2">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <div key={k} className="flex-1 bg-black text-dirty font-mono text-[8px] py-1 text-center">
                      $WBM
                    </div>
                  ))}
                </div>

                {/* corner stamp */}
                <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full border-4 border-black bg-black flex items-center justify-center rotate-12">
                  <div className="text-center">
                    <div className="font-display text-dirty text-xs leading-none">
                      {i === 0 ? "LIVE" : i === 3 ? "????" : "SOON"}
                    </div>
                    <div className="font-mono text-[8px] text-neon">
                      ◀ ◆ ▶
                    </div>
                  </div>
                </div>
              </div>

              {/* paper shadow underneath */}
              <div className="absolute inset-0 bg-black -z-10 translate-x-2 translate-y-2" />
            </article>
          ))}
        </div>

        {/* Bottom strip with ripped flyer bits */}
        <div className="mt-16 grid sm:grid-cols-3 gap-4">
          <RippedNote
            title="MISSING DOG"
            body="if found return to gas station. answers to KENNY. last seen eating a slim jim."
            rot="-3deg"
            bg="bg-dirty"
          />
          <RippedNote
            title="BAND PRACTICE"
            body="every thursday. byob. drummer cancelled. plz come if u own toms."
            rot="2deg"
            bg="bg-neon"
          />
          <RippedNote
            title="$WBM TICKER"
            body="THIS IS THE TICKER. THIS IS THE WHOLE FLYER. WE TYPED IT FROM THE LIBRARY."
            rot="-1deg"
            bg="bg-rust"
          />
        </div>
      </div>
    </section>
  );
}

function RippedNote({ title, body, rot, bg }) {
  return (
    <div
      className={`${bg} text-black p-4 relative`}
      style={{
        transform: `rotate(${rot})`,
        clipPath:
          "polygon(0% 4%, 4% 0%, 96% 1%, 100% 5%, 99% 95%, 95% 100%, 5% 99%, 1% 96%)",
      }}
    >
      <div className="font-display text-xl mb-1">{title}</div>
      <p className="font-pixel text-sm leading-tight">{body}</p>
      <div className="flex gap-1 mt-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className="font-mono text-[8px]">
            555-WBM
          </span>
        ))}
      </div>
    </div>
  );
}
