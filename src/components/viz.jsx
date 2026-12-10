import { CountUp } from './ui'

// Longer writing, folded away until someone asks for it
export function More({ label = 'Read more', children, className = '' }) {
  return (
    <details className={`group/more ${className}`}>
      <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-md border border-line px-4 py-2 text-[14px] text-ink hover:bg-panel-2/60 transition-colors [&::-webkit-details-marker]:hidden">
        {label}
        <span aria-hidden className="transition-transform duration-300 group-open/more:rotate-180">↓</span>
      </summary>
      <div className="drop-in mt-5 flex flex-col gap-4">{children}</div>
    </details>
  )
}

// Big numbers that count up
export function Tiles({ stats }) {
  return (
    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px rounded-lg overflow-hidden border border-line bg-line">
      {stats.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse justify-end gap-1 bg-panel px-4 py-4">
          <dt className="text-[11px] uppercase tracking-wide text-mute">{label}</dt>
          <dd className="font-serif text-3xl sm:text-4xl text-ink tabular-nums"><CountUp value={value} /></dd>
        </div>
      ))}
    </dl>
  )
}
