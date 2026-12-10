import { useEffect, useRef, useState } from 'react'
import useCompact from '../lib/useCompact'
import { SplitText } from './fx'
import { useInViewOnce } from '../lib/motion'

// ── Layout ────────────────────────────────────────────────────────────────────
// The band between sections. With `tag`/`label` it names the section that
// follows: a flame line sweeps across and the label pops in as it scrolls into view.
export function Hatch({ className = 'h-10 sm:h-14', tag, label }) {
  const [ref, shown] = useInViewOnce(0.5)
  return (
    <div
      ref={ref}
      aria-hidden
      className={`hatch relative overflow-hidden border-y ${label ? 'hatch-labelled h-16 sm:h-20 border-flame/25' : `border-line ${className}`} ${shown ? 'hatch-in' : ''}`}
    >
      {label && (
        <>
          <span className="hatch-glow" />
          <span className="hatch-beam" />
          <span className="hatch-line absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-flame to-transparent" />
          <span className="hatch-packet" />
          <span className="hatch-packet" style={{ '--p': '2.1s' }} />
          <span className="hatch-label absolute left-1/2 top-1/2 flex items-center gap-3 rounded-full border border-flame/40 bg-canvas pl-1.5 pr-5 py-1.5 font-mono text-[12px] sm:text-[13px] uppercase tracking-[0.22em] text-ink whitespace-nowrap shadow-[0_0_30px_-6px_rgba(240,136,62,0.45)]">
            <span className="rounded-full bg-flame text-canvas px-2.5 py-0.5 tracking-normal">{tag}</span>
            <span>
              {[...label].map((ch, i) => (
                <span key={i} className="hatch-char" style={{ '--c': i }}>{ch}</span>
              ))}
            </span>
          </span>
        </>
      )}
    </div>
  )
}

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        shown ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-[2px]'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

// ── Responsive helpers ────────────────────────────────────────────────────────
// On compact screens, clips long content to `collapsed` px with a fade and a toggle.
// On wide screens it renders its children untouched (display: contents).
export function Expandable({ children, collapsed = 260, more = 'Read more', less = 'Show less', className = '' }) {
  const compact = useCompact()
  const inner = useRef(null)
  const [open, setOpen] = useState(false)
  const [full, setFull] = useState(0)

  useEffect(() => {
    const el = inner.current
    if (!el || !compact) return
    const measure = () => setFull(el.scrollHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [compact])

  if (!compact) return <div className={`contents ${className}`}>{children}</div>

  const clips = full > collapsed + 40
  return (
    <div className={className}>
      <div
        className="relative overflow-hidden transition-[max-height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ maxHeight: !clips ? 'none' : open ? full : collapsed }}
      >
        <div ref={inner} className="flex flex-col gap-6">{children}</div>
        {clips && (
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas to-transparent transition-opacity duration-500 ${
              open ? 'opacity-0' : 'opacity-100'
            }`}
          />
        )}
      </div>
      {clips && (
        <button
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          className="mt-4 inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-[14px] text-ink hover:bg-panel-2/60 transition-colors"
        >
          {open ? less : more}
          <span className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>↓</span>
        </button>
      )}
    </div>
  )
}

// ── Labels ────────────────────────────────────────────────────────────────────
export function Eyebrow({ tag, children }) {
  return (
    <div className="inline-flex w-fit items-center gap-3 rounded-md bg-panel-2/70 border border-line/60 pl-1.5 pr-3 py-1.5 text-[11px] sm:text-[13px] uppercase tracking-wide text-body">
      <span className="rounded bg-panel-2 border border-line px-2 py-0.5 text-ink font-mono">{tag}</span>
      <span>{children}</span>
    </div>
  )
}

export function LiveDot({ className = '' }) {
  return (
    <span className={`relative inline-flex w-1.5 h-1.5 ${className}`}>
      <span className="absolute inset-0 rounded-full bg-live animate-ping opacity-60" />
      <span className="relative w-1.5 h-1.5 rounded-full bg-live" />
    </span>
  )
}

export function LiveMeta({ label = 'Live', children }) {
  return (
    <p className="flex items-center gap-2 text-sm">
      <LiveDot />
      <span className="text-live uppercase">{label}</span>
      <span className="text-body">{children}</span>
    </p>
  )
}

export function SectionHeader({ tag, label, title, description, meta }) {
  // The outlined number lights up when the section is entered, then settles back
  const [ref, entered] = useInViewOnce(0.35)
  return (
    <div ref={ref} className={`relative overflow-hidden grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 lg:gap-16 px-6 sm:px-12 lg:px-20 xl:px-28 pt-14 sm:pt-20 pb-10 sm:pb-14 ${entered ? 'section-entered' : ''}`}>
      <span
        aria-hidden
        className="ghost-num pointer-events-none select-none absolute right-5 sm:right-8 lg:right-16 top-3 sm:top-4 lg:-top-10 font-serif text-[5.5rem] sm:text-[8rem] lg:text-[19rem] leading-none"
      >
        <span className="ghost-glyph">{tag}</span>
      </span>
      <Reveal className="relative flex flex-col gap-6 sm:gap-8">
        <Eyebrow tag={tag}>{label}</Eyebrow>
        <h2 className="font-serif text-ink text-4xl sm:text-5xl leading-[1.08] tracking-tight max-w-xl">
          <SplitText text={title} delay={150} />
        </h2>
      </Reveal>
      <Reveal delay={120} className="relative flex flex-col justify-between gap-6 lg:items-end">
        {meta && <div className="hidden lg:block">{meta}</div>}
        {description && (
          <p className="text-body leading-relaxed max-w-md lg:mb-2">{description}</p>
        )}
      </Reveal>
    </div>
  )
}

// ── Buttons ───────────────────────────────────────────────────────────────────
const BUTTON = {
  try: 'shine bg-flame text-canvas font-medium hover:brightness-110',
  primary: 'shine bg-cream text-canvas hover:bg-white',
  ghost: 'bg-panel-2/60 text-ink border border-line hover:bg-panel-2',
}

export function Button({ variant = 'primary', className = '', children, ...props }) {
  const Tag = props.href ? 'a' : 'button'
  return (
    <Tag
      {...props}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-5 py-2.5 text-[15px] transition-colors duration-200 cursor-pointer ${BUTTON[variant]} ${className}`}
    >
      {children}
    </Tag>
  )
}

export function IconBox({ children }) {
  return (
    <span className="w-11 h-11 shrink-0 rounded-md border border-line bg-panel-2/50 flex items-center justify-center text-ink">
      {children}
    </span>
  )
}

// ── Window chrome ─────────────────────────────────────────────────────────────
export function Window({ title, right, children, className = '' }) {
  return (
    <div className={`rounded-lg overflow-hidden bg-panel border border-black/40 shadow-2xl shadow-black/50 ${className}`}>
      <div className="relative flex items-center h-11 px-4 border-b border-line">
        <div className="flex gap-2">
          {[0, 1, 2].map(i => (
            <span key={i} className="w-3 h-3 rounded-full bg-[#4a4640]" />
          ))}
        </div>
        {title && (
          <p className={`ml-4 min-w-0 truncate text-[13px] text-body ${right ? '' : 'sm:ml-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:max-w-[60%]'}`}>
            {title}
          </p>
        )}
        {right && <div className="ml-auto pl-3 shrink-0">{right}</div>}
      </div>
      {children}
    </div>
  )
}

// A horizontally scrolling row of tabs that shows fades and arrow buttons
// whenever there are more tabs off either edge, and keeps the active tab in view.
export function TabStrip({ items, active, onSelect, icon: Icon, onMouseEnter, onMouseLeave }) {
  const row = useRef(null)
  const tabs = useRef([])
  const [edges, setEdges] = useState({ left: false, right: false })

  const measure = () => {
    const el = row.current
    if (!el) return
    setEdges({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    })
  }

  useEffect(() => {
    const el = row.current
    if (!el) return
    measure()
    el.addEventListener('scroll', measure, { passive: true })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', measure)
      ro.disconnect()
    }
  }, [])

  // Scroll only the strip (not the page) so the active tab is fully visible
  useEffect(() => {
    const el = row.current
    const tab = tabs.current[active]
    if (!el || !tab) return
    const left = tab.offsetLeft
    const right = left + tab.offsetWidth
    if (left < el.scrollLeft) el.scrollTo({ left: left - 40, behavior: 'smooth' })
    else if (right > el.scrollLeft + el.clientWidth) el.scrollTo({ left: right - el.clientWidth + 40, behavior: 'smooth' })
    // Re-check the edges once the smooth scroll has settled
    const t = setTimeout(measure, 450)
    return () => clearTimeout(t)
  }, [active])

  const nudge = dir => row.current?.scrollBy({ left: dir * row.current.clientWidth * 0.7, behavior: 'smooth' })

  const arrow = (dir, show) => (
    <div
      className={`absolute inset-y-0 ${dir < 0 ? 'left-0 bg-gradient-to-r' : 'right-0 bg-gradient-to-l'} from-panel via-panel/90 to-transparent w-16 flex items-center ${
        dir < 0 ? 'justify-start pl-1.5' : 'justify-end pr-1.5'
      } transition-opacity duration-300 ${show ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      <button
        onClick={() => nudge(dir)}
        aria-label={dir < 0 ? 'Scroll tabs left' : 'Scroll tabs right'}
        tabIndex={show ? 0 : -1}
        className="w-7 h-7 rounded-md border border-line bg-panel-2 text-ink flex items-center justify-center text-[15px] leading-none hover:bg-[#2e2a25]"
      >
        {dir < 0 ? '‹' : '›'}
      </button>
    </div>
  )

  return (
    <div className="relative border-b border-line" onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <div ref={row} className="flex overflow-x-auto no-scrollbar text-[13px]">
        {items.map((label, i) => (
          <button
            key={label + i}
            ref={el => { tabs.current[i] = el }}
            onClick={() => onSelect(i)}
            className={`flex items-center gap-2 px-4 h-10 shrink-0 border-r border-line transition-colors ${
              i === active ? 'text-ink bg-panel-2/60' : 'text-mute hover:text-body'
            }`}
          >
            {Icon && <Icon size={11} />}
            {label}
          </button>
        ))}
      </div>
      {arrow(-1, edges.left)}
      {arrow(1, edges.right)}
    </div>
  )
}

export function Painted({ variant = '', className = '', children }) {
  return <div className={`painted ${variant ? `painted-${variant}` : ''} ${className}`}>{children}</div>
}

// ── Stats ─────────────────────────────────────────────────────────────────────
// Counts the first number in a label (e.g. "1,995", "86%", "~95%") up from zero
// the first time it scrolls into view; non-numeric text is left untouched.
export function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null)
  const match = /\d[\d,]*(\.\d+)?/.exec(value)
  const target = match ? Number(match[0].replace(/,/g, '')) : null
  const [current, setCurrent] = useState(target)

  useEffect(() => {
    const el = ref.current
    if (!el || target === null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = now => {
        const t = Math.min(1, (now - start) / duration)
        setCurrent(target * (1 - Math.pow(1 - t, 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      setCurrent(0)
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target, duration])

  if (!match) return value
  const decimals = match[1] ? match[1].length - 1 : 0
  const formatted = current.toLocaleString('en-AU', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
  return (
    <span ref={ref}>
      {value.slice(0, match.index)}
      {formatted}
      {value.slice(match.index + match[0].length)}
    </span>
  )
}

export function StatRow({ stats, className = '' }) {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-4 ${className}`}>
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`spot px-5 sm:px-6 py-5 sm:py-6 lg:py-4 short:py-3 border-line ${i > 0 ? 'sm:border-l' : ''} ${
            i % 2 === 1 ? 'border-l' : ''
          } ${i >= 2 ? 'border-t sm:border-t-0' : ''}`}
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-wide text-mute min-h-[2.8em] lg:min-h-0">{s.label}</p>
          <p className="mt-2 sm:mt-4 lg:mt-2 text-2xl sm:text-3xl lg:text-[26px] text-ink tabular-nums"><CountUp value={s.value} /></p>
        </div>
      ))}
    </div>
  )
}

// ── Pixel art ─────────────────────────────────────────────────────────────────
// `cells` is an array of [x, y, tone] where tone indexes into `tones`.
// With `pulse`, a forward-pass signal sweeps left to right through the cells.
export function PixelArt({ cells, width, height, tones, cell = 10, gap = 2, className = '', label, pulse = false }) {
  return (
    <svg
      viewBox={`0 0 ${width * cell} ${height * cell}`}
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {cells.map(([x, y, tone], i) => (
        <rect
          key={i}
          className="pixel"
          x={x * cell}
          y={y * cell}
          width={cell - gap}
          height={cell - gap}
          fill={tones[tone]}
          style={
            pulse
              ? {
                  animation: `pixel-in 0.5s ease-out ${(x + y) * 18}ms both, signal 3.2s ease-in-out ${1200 + x * 32}ms infinite`,
                  '--sig': tone === 0 ? '#f6eee7' : '#f0883e',
                  '--sig-tail': tone === 0 ? '#e3b341' : '#7a5a3a',
                }
              : { animationDelay: `${(x + y) * 18}ms` }
          }
        />
      ))}
    </svg>
  )
}
