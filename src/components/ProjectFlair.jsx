// A backdrop behind each case study's title that suits the project. Colours come from data/accents.js.

// A still, soft royal purple glow
function Glow() {
  return (
    <>
      <div className="absolute -right-40 -top-40 w-[680px] h-[680px] rounded-full bg-flame/20 blur-[120px]" />
      <div className="absolute -left-52 -bottom-72 w-[520px] h-[520px] rounded-full bg-flame/10 blur-[110px]" />
    </>
  )
}

// Blue light sweeping across, above a chequered band
function Beacon() {
  return (
    <>
      <div className="flair-beam absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-flame/25 to-transparent" />
      <div
        className="flair-chequer absolute inset-x-0 bottom-[18.5rem] h-4 opacity-30 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]"
        style={{ background: 'repeating-conic-gradient(var(--color-flame) 0 25%, transparent 0 50%) 0 0 / 16px 16px' }}
      />
    </>
  )
}

// A radar sweep picking up releases
function Radar() {
  return (
    <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-70">
      {[100, 75, 50, 25].map(size => (
        <span key={size} className="absolute rounded-full border border-flame/30" style={{ inset: `${(100 - size) / 2}%` }} />
      ))}
      <span
        className="flair-spin absolute inset-0 rounded-full"
        style={{ background: 'conic-gradient(from 0deg, transparent 0 290deg, color-mix(in srgb, var(--color-flame) 45%, transparent) 360deg)' }}
      />
      {[[22, 38], [64, 20], [38, 70], [70, 62], [48, 30]].map(([x, y], i) => (
        <span key={i} className="flair-blip absolute w-2.5 h-2.5 rounded-full bg-flame" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.8}s` }} />
      ))}
    </div>
  )
}

// Layered waves, like Homebase's animated backgrounds
function Waves() {
  return [0, 1, 2].map(i => (
    <svg
      key={i}
      viewBox="0 0 2400 600"
      preserveAspectRatio="none"
      className="flair-wave absolute bottom-0 left-0 w-[200%] text-flame"
      style={{ height: 380 + i * 35, opacity: 0.2 - i * 0.045, animationDuration: `${9 + i * 5}s` }}
    >
      <path d="M0 100 Q150 20 300 100 T600 100 T900 100 T1200 100 T1500 100 T1800 100 T2100 100 T2400 100 V600 H0Z" fill="currentColor" />
    </svg>
  ))
}

const BACKDROPS = {
  'crdc-knowledge-hub': Glow,
  'qps-resource-hub': Beacon,
  'release-radar': Radar,
  homebase: Waves,
}

export default function ProjectFlair({ slug }) {
  const Backdrop = BACKDROPS[slug]
  if (!Backdrop) return null
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-flame/10 to-transparent" />
      <Backdrop />
    </div>
  )
}
