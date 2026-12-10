import { useState } from 'react'

const W = 890
const NODE_W = 190
const NODE_H = 72
const LAYER_H = 128
const TOP = 34 // room for the first layer's name

const place = ([id, col, layer, title, lines, tone]) => ({
  id, title, lines, tone, layer,
  x: 15 + col * 223,
  y: TOP + layer * LAYER_H,
})

// A right-angled path between two boxes, plus where to put its label
function route(a, b, late) {
  const ax = a.x + NODE_W / 2
  const bx = b.x + NODE_W / 2
  if (a.layer === b.layer) {
    const right = bx > ax
    const y = a.y + NODE_H / 2
    return { d: `M${right ? a.x + NODE_W : a.x} ${y} H${right ? b.x - 3 : b.x + NODE_W + 3}` }
  }
  const from = a.y + NODE_H
  const to = b.y - 3
  const turn = late ? to - 22 : from + 22
  return { d: `M${ax} ${from} V${turn} H${bx} V${to}`, label: { x: bx, y: b.y - 12 } }
}

// Layered system map. Hover a box to trace what connects to it; click it to read
// what that stage does in a card that stays at the bottom of the screen.
export default function ArchitectureDiagram({ layers, nodes, edges, info = {} }) {
  const [hover, setFocus] = useState(null)
  const [selected, setSelected] = useState(null) // index into nodes
  const open = selected === null ? null : place(nodes[selected])
  const focus = hover ?? open?.id ?? null
  const boxes = Object.fromEntries(nodes.map(n => [n[0], place(n)]))
  const height = TOP + layers.length * LAYER_H - 40
  const linked = id => !focus || id === focus || edges.some(([a, b]) => (a === focus && b === id) || (b === focus && a === id))

  const close = () => {
    setSelected(null)
    setFocus(null)
  }
  const step = by => {
    setFocus(null)
    setSelected(i => (i + by + nodes.length) % nodes.length)
  }
  const choose = (id, el) => {
    const i = nodes.findIndex(n => n[0] === id)
    if (i === selected) return close()
    setSelected(i)
    // Don't let the card cover the box that was just picked
    if (el.getBoundingClientRect().bottom > window.innerHeight - 300) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
  const stepButton = 'rounded-md border border-line px-3 py-1.5 text-[13px] text-ink hover:bg-panel-2 transition-colors'

  return (
    // overflow-clip rather than hidden, so the card can stick to the screen
    <figure
      className="rounded-lg border border-line bg-[#12110f] overflow-clip"
      onKeyDown={e => {
        if (e.key !== 'Escape' || !open) return
        e.stopPropagation() // close the card, not the whole case study
        close()
      }}
    >
      {/* Phones: the same boxes stacked layer by layer, at a readable size */}
      <ol className="md:hidden p-3" aria-label="System architecture, top to bottom">
        {layers.map((name, layer) => (
          <li key={name}>
            {layer > 0 && <div aria-hidden className="py-1 text-center text-mute leading-none">↓</div>}
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">{name}</p>
            <div className="grid grid-cols-2 gap-2">
              {nodes.filter(n => n[2] === layer).sort((a, b) => a[1] - b[1]).map(([id, , , title, lines, tone], i, row) => (
                <button
                  key={id}
                  onClick={e => choose(id, e.currentTarget)}
                  aria-pressed={open?.id === id}
                  className={`rounded-lg border px-2.5 py-2.5 text-center transition-opacity ${
                    // an odd one out takes the whole row
                    row.length % 2 && i === row.length - 1 ? 'col-span-2' : ''
                  } ${open?.id === id ? 'border-2 border-flame' : tone === 'highlight' ? 'border-flame' : tone === 'optional' ? 'border-dashed border-[#6d6861]' : 'border-[#38342f]'} ${
                    tone === 'highlight' ? 'bg-flame/15' : 'bg-[#1f1c19]'
                  } ${linked(id) ? '' : 'opacity-40'}`}
                >
                  <span className="block text-[13px] font-medium leading-snug text-ink">{title}</span>
                  <span className="mt-1 block text-[11px] leading-snug text-body">{lines.join(' ')}</span>
                </button>
              ))}
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden md:block overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${height}`} className="block w-full min-w-[720px]" role="group" aria-label="System architecture diagram">
          <defs>
            {[['arrow', '#6d6861'], ['arrow-on', 'var(--color-flame)']].map(([id, fill]) => (
              <marker key={id} id={id} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L8 4 L0 8 Z" fill={fill} />
              </marker>
            ))}
          </defs>

          {layers.map((name, i) => (
            <rect key={name} x="0" y={i * LAYER_H} width={W} height={LAYER_H} fill={i % 2 ? 'transparent' : 'rgba(255,255,255,0.018)'} />
          ))}

          {edges.map(([from, to, label, late]) => {
            const { d, label: at } = route(boxes[from], boxes[to], late)
            const on = focus === from || focus === to
            return (
              <g key={`${from}-${to}`} opacity={focus && !on ? 0.2 : 1} className="transition-opacity duration-300">
                <path d={d} fill="none" strokeWidth="1.5" stroke={on ? 'var(--color-flame)' : '#57524b'} markerEnd={`url(#${on ? 'arrow-on' : 'arrow'})`} />
                {/* A short bright dash that travels along the connection */}
                <path d={d} fill="none" strokeWidth="2.5" strokeLinecap="round" stroke="var(--color-flame)" pathLength="100" className="arch-pulse" />
                {label && at && (
                  <text x={at.x + 6} y={at.y} className="fill-[#e3b341] font-mono text-[10px]">{label}</text>
                )}
              </g>
            )
          })}

          {layers.map((name, i) => (
            <text key={name} x="15" y={i * LAYER_H + 20} stroke="#12110f" strokeWidth="6" paintOrder="stroke" className="fill-[#8a847c] font-mono text-[10px] uppercase tracking-[0.18em]">
              {name}
            </text>
          ))}

          {Object.values(boxes).map(n => (
            <g
              key={n.id}
              tabIndex={0}
              role="button"
              aria-pressed={open?.id === n.id}
              onClick={e => choose(n.id, e.currentTarget)}
              onKeyDown={e => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                choose(n.id, e.currentTarget)
              }}
              onMouseEnter={() => setFocus(n.id)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(n.id)}
              onBlur={() => setFocus(null)}
              opacity={linked(n.id) ? 1 : 0.45}
              className="cursor-pointer outline-none transition-opacity duration-300"
            >
              <rect
                x={n.x} y={n.y} width={NODE_W} height={NODE_H} rx="8"
                fill={n.tone === 'highlight' ? 'color-mix(in srgb, var(--color-flame) 16%, #1f1c19)' : '#1f1c19'}
                stroke={focus === n.id || n.tone === 'highlight' ? 'var(--color-flame)' : n.tone === 'optional' ? '#6d6861' : '#38342f'}
                strokeWidth={open?.id === n.id ? 3 : 1.5}
                strokeDasharray={n.tone === 'optional' ? '5 4' : undefined}
              />
              <text x={n.x + NODE_W / 2} y={n.y + (n.lines.length > 1 ? 24 : 31)} textAnchor="middle" className="fill-[#f3ede6] text-[13px] font-medium">
                {n.title}
              </text>
              {n.lines.map((line, i) => (
                <text key={line} x={n.x + NODE_W / 2} y={n.y + (n.lines.length > 1 ? 44 : 51) + i * 15} textAnchor="middle" className="fill-[#a49e96] text-[11px]">
                  {line}
                </text>
              ))}
            </g>
          ))}
        </svg>
      </div>
      {open && (
        <div className="sticky bottom-3 z-10 mx-3 mb-3 rounded-lg border border-flame/50 bg-panel/95 backdrop-blur px-4 py-3 shadow-2xl shadow-black/60" aria-live="polite">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-flame">{layers[open.layer]}</p>
              <p className="mt-1 font-serif text-xl text-ink">{open.title}</p>
            </div>
            <button onClick={close} aria-label="Close description" className={stepButton}>✕</button>
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-body">{info[open.title] ?? open.lines.join(' ')}</p>
          {/* There are no drawn lines on a phone, so say where this leads */}
          {edges.some(([a]) => a === open.id) && (
            <p className="md:hidden mt-2 text-[12px] text-mute">
              Leads to: <span className="text-ink">{edges.filter(([a]) => a === open.id).map(([, b]) => boxes[b].title).join(', ')}</span>
            </p>
          )}
          <div className="mt-3 flex items-center justify-between gap-3">
            <button onClick={() => step(-1)} className={stepButton}>← Previous</button>
            <span className="font-mono text-[11px] text-mute">{selected + 1} / {nodes.length}</span>
            <button onClick={() => step(1)} className={stepButton}>Next →</button>
          </div>
        </div>
      )}
      <figcaption className="flex flex-wrap justify-between gap-2 border-t border-line px-4 py-3 text-[12px] text-mute">
        <span><span className="md:hidden">Tap</span><span className="hidden md:inline">Click</span> any box to see what it does</span>
        {nodes.some(n => n[5] === 'optional') && <span>Dashed = optional</span>}
      </figcaption>
    </figure>
  )
}
