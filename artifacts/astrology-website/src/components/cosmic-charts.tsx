import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const elementColors: Record<string, { fill: string; stroke: string; glow: string }> = {
  Fire: { fill: "rgba(200, 55, 40, 0.22)", stroke: "rgba(255, 100, 60, 0.55)", glow: "#ff6030" },
  Earth: { fill: "rgba(40, 120, 65, 0.22)", stroke: "rgba(70, 190, 100, 0.5)", glow: "#46be64" },
  Air:   { fill: "rgba(180, 135, 10, 0.22)", stroke: "rgba(212, 175, 55, 0.65)", glow: "#d4af37" },
  Water: { fill: "rgba(20, 90, 170, 0.22)", stroke: "rgba(70, 150, 240, 0.55)", glow: "#4696f0" },
};

const rashis = [
  { id: 1,  name: "Mesha",      english: "Aries",       symbol: "♈", element: "Fire",  ruling: "Mangal", desc: "Dynamic, pioneering, and courageous. The first initiator of the zodiac, governed by Mangal's fiery energy." },
  { id: 2,  name: "Vrishabha",  english: "Taurus",      symbol: "♉", element: "Earth", ruling: "Shukra", desc: "Patient, reliable, and devoted. Grounded in material security, beauty, and earthly pleasures." },
  { id: 3,  name: "Mithuna",    english: "Gemini",      symbol: "♊", element: "Air",   ruling: "Budh",   desc: "Versatile, curious, and expressive. The bridge between ideas and the world, forever in motion." },
  { id: 4,  name: "Karka",      english: "Cancer",      symbol: "♋", element: "Water", ruling: "Chandra",desc: "Intuitive, emotional, and nurturing. Deeply connected to home, ancestry, and the cycles of the Moon." },
  { id: 5,  name: "Simha",      english: "Leo",         symbol: "♌", element: "Fire",  ruling: "Surya",  desc: "Regal, creative, and generous. The sovereign of the zodiac, radiating solar authority and warmth." },
  { id: 6,  name: "Kanya",      english: "Virgo",       symbol: "♍", element: "Earth", ruling: "Budh",   desc: "Analytical, precise, and service-oriented. The eternal perfectionist seeking purity in craft." },
  { id: 7,  name: "Tula",       english: "Libra",       symbol: "♎", element: "Air",   ruling: "Shukra", desc: "Diplomatic, harmonious, and just. Seeks equilibrium in all relationships and aesthetic beauty." },
  { id: 8,  name: "Vrishchika", english: "Scorpio",     symbol: "♏", element: "Water", ruling: "Mangal", desc: "Intense, transformative, and mysterious. The deepest explorer of the soul and hidden truths." },
  { id: 9,  name: "Dhanu",      english: "Sagittarius", symbol: "♐", element: "Fire",  ruling: "Guru",   desc: "Philosophical, adventurous, and truthful. The archer aiming toward the highest wisdom." },
  { id: 10, name: "Makara",     english: "Capricorn",   symbol: "♑", element: "Earth", ruling: "Shani",  desc: "Disciplined, ambitious, and responsible. Climbs steadily and patiently toward mastery and legacy." },
  { id: 11, name: "Kumbha",     english: "Aquarius",    symbol: "♒", element: "Air",   ruling: "Shani",  desc: "Innovative, humanitarian, and independent. The visionary who sees beyond the present age." },
  { id: 12, name: "Meena",      english: "Pisces",      symbol: "♓", element: "Water", ruling: "Guru",   desc: "Compassionate, intuitive, and dreamy. The most spiritually attuned sign, dissolved in the cosmic ocean." },
];

const navagrahaPlanets = [
  { name: "Surya",  english: "Sun",        symbol: "☉", domain: "Soul, Authority, Father, Vitality",                  color: "#FFD060", orbitRadius: 0,   size: 52, period: 0,  startAngle: 0 },
  { name: "Chandra",english: "Moon",       symbol: "☽", domain: "Mind, Emotions, Mother, Intuition",                  color: "#C8D8D8", orbitRadius: 52,  size: 20, period: 11, startAngle: 40 },
  { name: "Budh",   english: "Mercury",    symbol: "☿", domain: "Intellect, Communication, Commerce",                 color: "#7EC87E", orbitRadius: 80,  size: 16, period: 16, startAngle: 120 },
  { name: "Shukra", english: "Venus",      symbol: "♀", domain: "Love, Beauty, Luxury, Creativity",                   color: "#FFB0C8", orbitRadius: 108, size: 19, period: 22, startAngle: 220 },
  { name: "Mangal", english: "Mars",       symbol: "♂", domain: "Energy, Courage, Siblings, Action",                  color: "#FF6060", orbitRadius: 136, size: 17, period: 30, startAngle: 300 },
  { name: "Guru",   english: "Jupiter",    symbol: "♃", domain: "Wisdom, Fortune, Dharma, Expansion",                 color: "#FFB050", orbitRadius: 163, size: 24, period: 40, startAngle: 70 },
  { name: "Shani",  english: "Saturn",     symbol: "♄", domain: "Karma, Discipline, Longevity, Delay",                color: "#C8A060", orbitRadius: 190, size: 21, period: 52, startAngle: 170 },
  { name: "Rahu",   english: "North Node", symbol: "☊", domain: "Ambition, Obsession, Technology, Future Desire",     color: "#C070F0", orbitRadius: 213, size: 15, period: -64,startAngle: 250 },
  { name: "Ketu",   english: "South Node", symbol: "☋", domain: "Liberation, Spirituality, Past Life, Detachment",    color: "#30D8C0", orbitRadius: 213, size: 15, period: -64,startAngle: 70 },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, outerR: number, innerR: number, startDeg: number, endDeg: number) {
  const gap = 1.5;
  const s = startDeg + gap;
  const e = endDeg - gap;
  const oS = polarToCartesian(cx, cy, outerR, s);
  const oE = polarToCartesian(cx, cy, outerR, e);
  const iS = polarToCartesian(cx, cy, innerR, s);
  const iE = polarToCartesian(cx, cy, innerR, e);
  return `M ${oS.x} ${oS.y} A ${outerR} ${outerR} 0 0 1 ${oE.x} ${oE.y} L ${iE.x} ${iE.y} A ${innerR} ${innerR} 0 0 0 ${iS.x} ${iS.y} Z`;
}

function RashiChakra() {
  const [selected, setSelected] = useState(rashis[0]);
  const cx = 220, cy = 220, outerR = 204, innerR = 118, labelR = 163, symbolR = 87;

  return (
    <div className="flex flex-col xl:flex-row gap-10 items-center justify-center">
      <div className="relative flex-shrink-0">
        <svg viewBox="0 0 440 440" width="440" height="440" className="max-w-full">
          <defs>
            <filter id="glow-fire"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <filter id="glow-earth"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <filter id="glow-air"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <filter id="glow-water"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
            <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1a1228"/>
              <stop offset="100%" stopColor="#0d0b14"/>
            </radialGradient>
          </defs>

          {/* Outer decorative ring */}
          <circle cx={cx} cy={cy} r={outerR + 8} fill="none" stroke="rgba(212,175,55,0.15)" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={outerR + 14} fill="none" stroke="rgba(212,175,55,0.07)" strokeWidth="1" strokeDasharray="4 8" />

          {/* Rashi segments */}
          {rashis.map((rashi, i) => {
            const startDeg = i * 30;
            const endDeg = (i + 1) * 30;
            const midDeg = startDeg + 15;
            const el = elementColors[rashi.element];
            const isSelected = rashi.id === selected.id;
            const lPos = polarToCartesian(cx, cy, labelR, midDeg);
            const sPos = polarToCartesian(cx, cy, symbolR + (isSelected ? 3 : 0), midDeg);
            const arcPath = describeArc(cx, cy, outerR, innerR, startDeg, endDeg);

            return (
              <g key={rashi.id} onClick={() => setSelected(rashi)} style={{ cursor: "pointer" }}>
                <motion.path
                  d={arcPath}
                  fill={isSelected ? el.fill.replace("0.22", "0.42") : el.fill}
                  stroke={el.stroke}
                  strokeWidth={isSelected ? 1.5 : 0.8}
                  initial={false}
                  animate={{ opacity: isSelected ? 1 : 0.75 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  style={isSelected ? { filter: `drop-shadow(0 0 6px ${el.glow}55)` } : {}}
                />
                {/* Symbol */}
                <motion.text
                  x={sPos.x} y={sPos.y + 6}
                  textAnchor="middle"
                  fontSize={isSelected ? "18" : "15"}
                  fill={isSelected ? "#d4af37" : "rgba(212,175,55,0.7)"}
                  fontFamily="serif"
                  style={{ userSelect: "none", transition: "font-size 0.2s" }}
                >
                  {rashi.symbol}
                </motion.text>
                {/* Name */}
                <text
                  x={lPos.x} y={lPos.y - 4}
                  textAnchor="middle"
                  fontSize="7.5"
                  fill={isSelected ? "#d4af37" : "rgba(212,175,55,0.55)"}
                  fontFamily="Cinzel, serif"
                  style={{ userSelect: "none" }}
                >
                  {rashi.name}
                </text>
                <text
                  x={lPos.x} y={lPos.y + 7}
                  textAnchor="middle"
                  fontSize="6"
                  fill={isSelected ? "rgba(212,175,55,0.8)" : "rgba(212,175,55,0.35)"}
                  fontFamily="Outfit, sans-serif"
                  style={{ userSelect: "none" }}
                >
                  {rashi.english}
                </text>
              </g>
            );
          })}

          {/* Inner ring separator */}
          <circle cx={cx} cy={cy} r={innerR} fill="none" stroke="rgba(212,175,55,0.2)" strokeWidth="1" />
          <circle cx={cx} cy={cy} r={symbolR + 15} fill="none" stroke="rgba(212,175,55,0.08)" strokeWidth="1" strokeDasharray="2 6" />

          {/* Center circle */}
          <circle cx={cx} cy={cy} r={symbolR + 12} fill="url(#centerGrad)" />
          <circle cx={cx} cy={cy} r={symbolR + 12} fill="none" stroke="rgba(212,175,55,0.3)" strokeWidth="1" />

          {/* Center content */}
          <AnimatePresence mode="wait">
            <motion.g key={selected.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <text x={cx} y={cy - 24} textAnchor="middle" fontSize="30" fill="#d4af37" fontFamily="serif">{selected.symbol}</text>
              <text x={cx} y={cy - 2} textAnchor="middle" fontSize="13" fill="#d4af37" fontFamily="Cinzel, serif">{selected.name}</text>
              <text x={cx} y={cy + 15} textAnchor="middle" fontSize="9" fill="rgba(212,175,55,0.6)" fontFamily="Outfit, sans-serif">{selected.english}</text>
              <text x={cx} y={cy + 32} textAnchor="middle" fontSize="8.5" fill="rgba(212,175,55,0.5)" fontFamily="Outfit, sans-serif">{selected.element} • {selected.ruling}</text>
            </motion.g>
          </AnimatePresence>
        </svg>
      </div>

      {/* Detail panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4 }}
          className="max-w-sm w-full"
        >
          <div className="border border-primary/20 bg-secondary/40 p-8 backdrop-blur-sm">
            <div className="text-5xl mb-4">{selected.symbol}</div>
            <div className="text-2xl font-serif text-primary mb-1">{selected.name}</div>
            <div className="text-sm text-primary/60 uppercase tracking-widest mb-6">{selected.english}</div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-muted-foreground w-20">Element</span>
                <span
                  className="text-sm font-serif px-3 py-1 rounded-full"
                  style={{
                    background: elementColors[selected.element].fill,
                    border: `1px solid ${elementColors[selected.element].stroke}`,
                    color: elementColors[selected.element].glow,
                  }}
                >
                  {selected.element}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-widest text-muted-foreground w-20">Ruling</span>
                <span className="text-sm text-foreground font-serif">{selected.ruling}</span>
              </div>
            </div>

            <div className="h-px bg-primary/15 mb-6" />
            <p className="text-muted-foreground font-light leading-relaxed text-sm">{selected.desc}</p>

            <div className="mt-6 grid grid-cols-4 gap-2">
              {rashis.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelected(r)}
                  className="text-lg py-1 rounded transition-colors duration-150"
                  style={{
                    color: r.id === selected.id ? "#d4af37" : "rgba(212,175,55,0.4)",
                    background: r.id === selected.id ? "rgba(212,175,55,0.1)" : "transparent",
                  }}
                  title={r.name}
                >
                  {r.symbol}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function NavagrahaDisplay() {
  const [selected, setSelected] = useState(navagrahaPlanets[0]);
  const containerSize = 460;
  const center = containerSize / 2;

  return (
    <div className="flex flex-col xl:flex-row gap-10 items-center justify-center">
      <div className="relative flex-shrink-0" style={{ width: containerSize, height: containerSize }}>
        {/* Orbit rings */}
        {navagrahaPlanets.filter(p => p.orbitRadius > 0 && p.name !== "Ketu").map(planet => (
          <div
            key={`ring-${planet.name}`}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: planet.orbitRadius * 2,
              height: planet.orbitRadius * 2,
              top: center - planet.orbitRadius,
              left: center - planet.orbitRadius,
              border: `1px solid rgba(212,175,55,${planet.name === selected.name ? "0.22" : "0.08"})`,
              transition: "border-color 0.4s",
            }}
          />
        ))}

        {/* Center glow */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 140, height: 140,
            top: center - 70, left: center - 70,
            background: "radial-gradient(circle, rgba(255,208,60,0.12) 0%, transparent 70%)",
          }}
        />

        {/* Sun */}
        <motion.div
          className="absolute z-20 rounded-full flex items-center justify-center cursor-pointer"
          style={{
            width: navagrahaPlanets[0].size,
            height: navagrahaPlanets[0].size,
            top: center - navagrahaPlanets[0].size / 2,
            left: center - navagrahaPlanets[0].size / 2,
            background: "radial-gradient(circle at 35% 35%, #ffe580, #d4af37 60%, #a07820)",
            boxShadow: `0 0 24px rgba(212,175,55,0.6), 0 0 60px rgba(212,175,55,0.2)`,
            border: selected.name === "Surya" ? "2px solid #ffd060" : "2px solid rgba(212,175,55,0.3)",
          }}
          whileHover={{ scale: 1.12 }}
          onClick={() => setSelected(navagrahaPlanets[0])}
        >
          <span style={{ fontSize: 22, color: "#2a1800", lineHeight: 1 }}>☉</span>
        </motion.div>

        {/* Orbiting planets */}
        {navagrahaPlanets.filter(p => p.orbitRadius > 0).map((planet) => (
          <motion.div
            key={planet.name}
            className="absolute"
            style={{
              width: containerSize,
              height: containerSize,
              top: 0, left: 0,
              transformOrigin: "center center",
            }}
            animate={{ rotate: planet.period < 0 ? -360 : 360 }}
            transition={{
              duration: Math.abs(planet.period),
              repeat: Infinity,
              ease: "linear",
              delay: -(Math.abs(planet.period) * planet.startAngle) / 360,
            }}
          >
            <motion.div
              className="absolute flex items-center justify-center rounded-full cursor-pointer z-10"
              animate={{ rotate: planet.period < 0 ? 360 : -360 }}
              transition={{
                duration: Math.abs(planet.period),
                repeat: Infinity,
                ease: "linear",
                delay: -(Math.abs(planet.period) * planet.startAngle) / 360,
              }}
              whileHover={{ scale: 1.4 }}
              onClick={() => setSelected(planet)}
              style={{
                width: planet.size,
                height: planet.size,
                top: center - planet.orbitRadius - planet.size / 2,
                left: center - planet.size / 2,
                background: `radial-gradient(circle at 35% 35%, ${planet.color}ff, ${planet.color}99 70%, ${planet.color}44)`,
                boxShadow: selected.name === planet.name
                  ? `0 0 16px ${planet.color}aa, 0 0 32px ${planet.color}44`
                  : `0 0 8px ${planet.color}55`,
                border: selected.name === planet.name ? `2px solid ${planet.color}` : "2px solid transparent",
                transition: "box-shadow 0.3s, border-color 0.3s",
              }}
            >
              <span style={{ fontSize: planet.size * 0.45, color: "white", lineHeight: 1, textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}>
                {planet.symbol}
              </span>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Detail panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.name}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.4 }}
          className="max-w-sm w-full"
        >
          <div className="border bg-secondary/40 backdrop-blur-sm p-8" style={{ borderColor: `${selected.color}44` }}>
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center mb-5 text-3xl"
              style={{
                background: `radial-gradient(circle at 35% 35%, ${selected.color}ff, ${selected.color}66)`,
                boxShadow: `0 0 20px ${selected.color}55`,
              }}
            >
              {selected.symbol}
            </div>
            <div className="text-2xl font-serif mb-1" style={{ color: selected.color }}>{selected.name}</div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-6">{selected.english}</div>

            <div className="h-px bg-primary/15 mb-5" />
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">Domain of Influence</div>
            <p className="text-muted-foreground font-light leading-relaxed text-sm mb-6">{selected.domain}</p>

            {selected.orbitRadius > 0 && (
              <div className="text-xs text-muted-foreground/50">
                Orbital period: {Math.abs(selected.period)}s display cycle
                {selected.period < 0 && " · Retrograde"}
              </div>
            )}

            <div className="mt-6 grid grid-cols-3 gap-2">
              {navagrahaPlanets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => setSelected(p)}
                  className="text-xs py-2 px-2 rounded transition-all duration-150 font-serif text-center"
                  style={{
                    color: p.name === selected.name ? p.color : "rgba(212,175,55,0.4)",
                    background: p.name === selected.name ? `${p.color}18` : "transparent",
                    border: `1px solid ${p.name === selected.name ? p.color + "44" : "transparent"}`,
                  }}
                >
                  {p.symbol} {p.name}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function CosmicCharts() {
  const [tab, setTab] = useState<"rashi" | "graha">("rashi");

  return (
    <section className="relative z-10 py-32 bg-background overflow-hidden" id="cosmic-charts">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/4 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-gradient-gold mb-4">The Cosmic Blueprint</h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mb-6" />
          <p className="text-muted-foreground font-light max-w-2xl mx-auto">
            Explore the twelve Rashis and the nine Navagrahas — the celestial forces that shape every aspect of your life.
          </p>
        </motion.div>

        {/* Tab selector */}
        <div className="flex items-center justify-center gap-0 mb-16">
          {[
            { key: "rashi", label: "Rashi Chakra", sub: "12 Zodiac Signs" },
            { key: "graha", label: "Navagraha", sub: "9 Celestial Bodies" },
          ].map(({ key, label, sub }) => (
            <button
              key={key}
              onClick={() => setTab(key as "rashi" | "graha")}
              className="relative px-8 py-4 text-center transition-colors duration-300 border-b-2"
              style={{
                borderBottomColor: tab === key ? "#d4af37" : "rgba(212,175,55,0.15)",
                background: tab === key ? "rgba(212,175,55,0.06)" : "transparent",
              }}
            >
              <div
                className="text-sm font-serif tracking-widest uppercase"
                style={{ color: tab === key ? "#d4af37" : "rgba(212,175,55,0.45)" }}
              >
                {label}
              </div>
              <div className="text-xs text-muted-foreground/50 mt-0.5">{sub}</div>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45 }}
          >
            {tab === "rashi" ? <RashiChakra /> : <NavagrahaDisplay />}
          </motion.div>
        </AnimatePresence>

        {/* Element legend (only for rashi) */}
        <AnimatePresence>
          {tab === "rashi" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-wrap justify-center gap-6 mt-12"
            >
              {Object.entries(elementColors).map(([el, c]) => (
                <div key={el} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ background: c.glow, boxShadow: `0 0 6px ${c.glow}88` }} />
                  <span className="text-muted-foreground text-xs uppercase tracking-widest">{el}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
