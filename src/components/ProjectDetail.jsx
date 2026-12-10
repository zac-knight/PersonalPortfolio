import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { FaArrowLeft, FaChevronLeft, FaChevronRight, FaDownload, FaGithub, FaPlay, FaRegFileImage, FaTimes } from 'react-icons/fa'
import ArchitectureDiagram from './ArchitectureDiagram'
import ProjectFlair from './ProjectFlair'
import Clip from './Clip'
import ClipCaption from './ClipCaption'
import accents from '../data/accents'
import diagrams from '../data/diagrams'
import diagramInfo from '../data/diagramInfo'
import { More } from './viz'
import { Button, CountUp, Eyebrow, Hatch, LiveMeta, Painted, StatRow, TabStrip, Window } from './ui'

// Tab labels show the file name with any hyphens turned into spaces
const fileName = (src) => decodeURIComponent(src.split('/').pop()).replace(/\s*-\s*/g, ' ')

// ── Modal ─────────────────────────────────────────────────────────────────────
function Modal({ onClose, children }) {
  useEffect(() => {
    // Caught first and stopped, so Escape closes only this and not the whole project page
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      onClose()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  // Rendered on the body so no panel it was opened from can clip or cover it
  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div className="relative w-full max-w-5xl" onClick={e => e.stopPropagation()}>
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-11 right-0 w-9 h-9 rounded-md bg-panel border border-line flex items-center justify-center text-ink hover:bg-panel-2 transition-colors"
        >
          <FaTimes size={13} />
        </button>
        {children}
      </div>
    </div>,
    document.body
  )
}

// ── Gallery ───────────────────────────────────────────────────────────────────
function Gallery({ images, title, clip, aspect = '16 / 9' }) {
  const [active, setActive] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)
  const [clipTime, setClipTime] = useState(0)
  // With a clip, it takes the first tab and the screenshots follow
  const offset = clip ? 1 : 0
  const total = images.length + offset
  const showingClip = clip && active === 0
  const shot = active - offset
  const prev = () => setActive(i => (i - 1 + total) % total)
  const next = () => setActive(i => (i + 1) % total)
  // The lightbox only holds screenshots, so it steps through those
  const stepShot = by => setActive(i => ((i - offset + by + images.length) % images.length) + offset)
  const [w, h] = aspect.split('/').map(Number)

  const sideButton = 'hidden sm:flex absolute top-1/2 -translate-y-1/2'
  const navButton = 'w-9 h-9 rounded-md bg-panel/90 border border-line flex items-center justify-center text-ink hover:bg-panel-2 transition-colors'

  return (
    <>
      {/* Narrow the window on short screens so all of it fits below the nav (232px = nav, title bar, tabs, caption and a gap) */}
      <div data-clip className="mx-auto" style={{ maxWidth: `max(320px, calc((100svh - 232px) * ${w / h}))` }}>
      <Window title={title} className="rounded-b-none">
        <TabStrip items={[...(clip ? ['▶ In action'] : []), ...images.map(fileName)]} active={active} onSelect={setActive} icon={FaRegFileImage} />
        <div className="relative bg-[#0f0e0d]" style={{ aspectRatio: aspect }}>
          {showingClip ? (
            <Clip clip={clip} title={title} controls onTime={setClipTime} />
          ) : (
            <img
              key={active}
              src={images[shot]}
              alt={`Screenshot ${shot + 1}`}
              className="pixel w-full h-full object-contain cursor-zoom-in"
              onClick={() => setModalOpen(true)}
            />
          )}
          <button onClick={prev} aria-label="Previous screenshot" className={`${navButton} ${sideButton} left-3`}>
            <FaChevronLeft size={12} />
          </button>
          <button onClick={next} aria-label="Next screenshot" className={`${navButton} ${sideButton} right-3`}>
            <FaChevronRight size={12} />
          </button>
          {!showingClip && (
            <span className="absolute bottom-3 right-3 font-mono text-[11px] px-2 py-1 rounded bg-black/60 text-body">
              {String(shot + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
          )}
        </div>
        {showingClip && clip.captions && <ClipCaption captions={clip.captions} time={clipTime} />}
      </Window>
      </div>

      {modalOpen && (
        <Modal onClose={() => setModalOpen(false)}>
          <div className="flex flex-col gap-3">
            <div className="rounded-lg overflow-hidden border border-line bg-panel">
              <img
                src={images[shot]}
                alt={`Screenshot ${shot + 1}`}
                className="w-full object-contain"
                style={{ maxHeight: 'calc(100vh - 160px)' }}
              />
            </div>
            <div className="flex items-center justify-center gap-4">
              <button onClick={() => stepShot(-1)} aria-label="Previous screenshot" className={navButton}>
                <FaChevronLeft size={12} />
              </button>
              <span className="font-mono text-[12px] text-body">
                {shot + 1} / {images.length}
              </span>
              <button onClick={() => stepShot(1)} aria-label="Next screenshot" className={navButton}>
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  )
}

// ── Video Player ──────────────────────────────────────────────────────────────
function VideoPlayer({ src }) {
  return (
    <Window title="demo.mp4">
      <video src={src} controls playsInline className="w-full aspect-video bg-black" />
    </Window>
  )
}

// ── Bar chart ─────────────────────────────────────────────────────────────────
function BarChart({ title, note, rows }) {
  const max = Math.max(...rows.map(r => r.value))
  const baseline = rows.find(r => r.current)?.value
  return (
    <figure className="mt-6 rounded-lg border border-line bg-panel/50 px-6 py-6">
      <figcaption className="text-ink mb-5">{title}</figcaption>
      <div className="flex flex-col gap-3">
        {rows.map(r => (
          <div
            key={r.label}
            className="grid grid-cols-1 sm:grid-cols-[260px_1fr] gap-1.5 sm:gap-4 items-center group"
            title={`${r.label}: ${r.value.toLocaleString()} tokens`}
          >
            <span className={`text-[13px] ${r.current ? 'text-ink' : 'text-body'}`}>{r.label}</span>
            <span className="flex items-center gap-3">
              <span className="flex-1 h-6 rounded bg-panel-2 overflow-hidden">
                <span
                  className={`block h-full rounded transition-colors ${
                    r.current ? 'bg-[#7a756e]' : 'bg-[#4a4640] group-hover:bg-[#5d5953]'
                  }`}
                  style={{ width: `${(r.value / max) * 100}%` }}
                />
              </span>
              <span className="w-28 shrink-0 text-[13px] text-ink tabular-nums">
                {r.value.toLocaleString()}
                {baseline && !r.current && (
                  <span className="text-live"> −{Math.round((1 - r.value / baseline) * 100)}%</span>
                )}
              </span>
            </span>
          </div>
        ))}
      </div>
      {note && <p className="mt-5 text-[12px] text-mute">{note}</p>}
    </figure>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────
function Block({ tag, label, title, children }) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6 lg:gap-12 px-6 sm:px-12 lg:px-20 xl:px-28 py-12 sm:py-16 border-t border-line">
      <div className="flex flex-col gap-5">
        <div>
          <Eyebrow tag={tag}>{label}</Eyebrow>
        </div>
        {title && <h2 className="font-serif text-ink text-3xl leading-tight">{title}</h2>}
      </div>
      <div>{children}</div>
    </section>
  )
}

// Up to the first full stop that ends a sentence
const firstSentence = text => text.match(/^.*?[.?!](?=\s|$)/s)?.[0] ?? text

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ProjectDetail({ project, onBack }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onBack()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])

  let section = 0
  const tag = () => String(++section).padStart(2, '0')

  return (
    // Everything on the page that uses the accent colour picks up the project's own
    <div className="min-h-screen bg-canvas" style={{ '--color-flame': accents[project.slug] }}>
      <nav className="sticky top-0 z-30 bg-canvas/85 backdrop-blur-md dots-b flex items-center justify-between h-16 sm:h-[72px] px-6 sm:px-12 lg:px-20 xl:px-28">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-body hover:text-ink transition-colors"
        >
          <FaArrowLeft size={12} />
          <span className="sm:hidden">Back</span>
          <span className="hidden sm:inline">Back to portfolio</span>
        </button>
        <div className="flex items-center gap-3">
          {project.repo && (
            <span className="hidden sm:contents">
              <Button href={project.repo} target="_blank" rel="noopener noreferrer" variant="ghost">
                <FaGithub size={12} /> View code
              </Button>
            </span>
          )}
          {project.link && (
            <Button href={project.link} target="_blank" rel="noopener noreferrer" variant={project.tryNote ? 'try' : 'primary'}>
              <FaPlay size={10} /> {project.linkLabel || 'Watch demo'}
            </Button>
          )}
        </div>
      </nav>

      <header className="relative isolate grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 lg:gap-16 px-6 sm:px-12 lg:px-20 xl:px-28 pt-14 sm:pt-20 pb-12">
        {/* Runs on past the header and fades out, so there's no hard edge */}
        <div className="pointer-events-none absolute inset-x-0 top-0 -bottom-72 -z-10 [mask-image:linear-gradient(to_bottom,black_calc(100%-22rem),transparent)]">
          <ProjectFlair slug={project.slug} />
        </div>
        <div className="flex flex-col gap-7">
          <div>
            <Eyebrow tag="Case study">{project.category || 'Project'}</Eyebrow>
          </div>
          <h1 className="font-serif text-ink text-4xl sm:text-6xl leading-[1.05] tracking-tight">
            {project.title}
          </h1>
          <p className="text-body text-lg leading-relaxed max-w-2xl">{project.tagline}</p>
          {project.role && (
            <p className="text-[13px] text-mute">
              <span className="text-flame">Role</span> · {project.role}
            </p>
          )}
          {project.tryNote && (
            <div className="flex flex-col items-start gap-3">
              <Button href={project.link} target="_blank" rel="noopener noreferrer" variant="try">
                <FaPlay size={10} /> {project.linkLabel} <span aria-hidden>↗</span>
              </Button>
              <p className="text-[13px] text-ink/80">{project.tryNote}</p>
            </div>
          )}
        </div>
        <div className="flex flex-col justify-between gap-6 lg:items-end">
          <div className="hidden lg:block">
            <LiveMeta label={project.status ? 'Status' : 'Shipped'}>
              {project.status || `${project.skillLabels.length} technologies`}
            </LiveMeta>
          </div>
          <ul className="flex flex-wrap gap-2 lg:justify-end">
            {project.skills.map((Icon, i) => (
              <li
                key={project.skillLabels[i]}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-line bg-panel-2/50 text-[13px] text-ink/90"
              >
                <Icon size={12} className="text-body" />
                {project.skillLabels[i]}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="relative z-[1] px-3 sm:px-12 lg:px-20 xl:px-28 pb-12 sm:pb-16">
        <div className="rounded-lg border border-line overflow-hidden bg-canvas">
          <Painted variant="dusk" className="px-2 sm:px-10 lg:px-14 pt-4 sm:pt-12">
            <Gallery images={project.images} title={project.title} clip={project.clip} aspect={project.aspect} />
          </Painted>
          {project.notice && (
            <p className="border-t border-line px-5 sm:px-6 py-3 text-[13px] text-body">
              <span className="text-flame">Note</span> · {project.notice}
            </p>
          )}
          {project.businessImpact?.length > 0 && (
            <StatRow
              stats={project.businessImpact.map(b => ({ label: b.label, value: b.stat }))}
              className="border-t border-line"
            />
          )}
        </div>
      </div>

      <Hatch />

      <Block tag={tag()} label="Overview" title="About the project">
        <p className="text-body leading-relaxed mb-5">{project.fullDescription.split('\n')[0]}</p>
        <More label="Read the full story">
          {project.fullDescription.split('\n').slice(1).map((para, i) => (
            <p key={i} className="text-body leading-relaxed">{para}</p>
          ))}
        </More>
      </Block>

      <Block tag={tag()} label="Problem" title="What needed solving">
        <p className="font-serif text-ink/90 text-xl sm:text-2xl leading-relaxed border-l-2 border-flame/60 pl-6">
          {firstSentence(project.problemStatement)}
        </p>
        <More label="More on the problem" className="mt-5">
          <p className="text-body leading-relaxed">
            {project.problemStatement.slice(firstSentence(project.problemStatement).length).trim()}
          </p>
        </More>
      </Block>

      {project.results && (
        <Block tag={tag()} label="Results" title="Before and after">
          <div className="flex flex-col divide-y divide-line">
            {project.results.map(r => (
              <div key={r.label} className="py-6 first:pt-0 last:pb-0">
                <p className="text-[12px] uppercase tracking-wide text-mute">{r.label}</p>
                <div className="mt-3 flex items-end gap-5 sm:gap-10">
                  <p><span className="block font-serif text-4xl sm:text-5xl text-mute">{r.from[0]}</span><span className="text-[13px] text-mute">{r.from[1]}</span></p>
                  <span aria-hidden className="pb-8 text-2xl text-flame">→</span>
                  <p><span className="block font-serif text-5xl sm:text-7xl text-flame"><CountUp value={r.to[0]} /></span><span className="text-[13px] text-ink">{r.to[1]}</span></p>
                </div>
                {r.note && <p className="mt-3 text-[13px] text-body">{r.note}</p>}
              </div>
            ))}
          </div>
        </Block>
      )}

      {project.video && (
        <Block tag="▸" label="Demo video">
          <VideoPlayer src={project.video} />
        </Block>
      )}

      {project.architecture?.length > 0 && (
        <Block tag={tag()} label="Architecture" title="System architecture">
          {diagrams[project.slug] && (
            <div className="mb-6 flex flex-col gap-8">
              {[diagrams[project.slug]].flat().map((diagram, i) => (
                <div key={diagram.title ?? i}>
                  {diagram.title && <h3 className="font-serif text-xl text-ink mb-3">{diagram.title}</h3>}
                  <ArchitectureDiagram {...diagram} info={diagramInfo[project.slug]} />
                </div>
              ))}
            </div>
          )}
          <More label="How each layer works">
          <div className="rounded-lg border border-line overflow-hidden">
            {project.architecture.map((item, i) => (
              <div
                key={item.layer}
                className={`grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2 sm:gap-6 px-6 py-5 bg-panel/50 ${
                  i > 0 ? 'border-t border-line' : ''
                }`}
              >
                <span className="font-mono text-[13px] text-flame">{item.layer}</span>
                <p className="text-body leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
          </More>
        </Block>
      )}

      {project.optimisations?.length > 0 && (
        <Block tag={tag()} label="Analysis" title="Findings and proposed fixes">
          <div className="rounded-lg border border-line overflow-hidden">
            {project.optimisations.map((o, i) => (
              <details key={o.area} className={`group bg-panel/50 ${i > 0 ? 'border-t border-line' : ''}`}>
                <summary className="grid grid-cols-[1fr_auto] sm:grid-cols-[170px_1fr_auto] gap-x-6 gap-y-1 items-center px-6 py-4 cursor-pointer list-none hover:bg-panel-2/40 [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-[13px] text-flame">{o.area}</span>
                  <span className="order-last sm:order-none col-span-2 sm:col-span-1 text-live text-[14px]">→ {o.impact}</span>
                  <span aria-hidden className="text-mute transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 px-6 pb-5">
                  <p className="text-body leading-relaxed">
                    <span className="text-[11px] uppercase tracking-wide text-mute block mb-1">Found</span>
                    {o.finding}
                  </p>
                  <p className="text-ink/90 leading-relaxed">
                    <span className="text-[11px] uppercase tracking-wide text-mute block mb-1">Change</span>
                    {o.change}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </Block>
      )}

      {project.comparison?.length > 0 && (
        <Block tag={tag()} label="Proposal" title="Today vs proposed design">
          <div className="rounded-lg border border-line overflow-hidden text-[15px]">
            <div className="hidden sm:grid grid-cols-[1fr_1fr_1fr] gap-6 px-6 py-3 bg-panel-2/60 text-[12px] uppercase tracking-wide text-mute">
              <span />
              <span>Today</span>
              <span>Proposed</span>
            </div>
            {project.comparison.map(c => (
              <div key={c.label} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_1fr] gap-1 sm:gap-6 px-6 py-4 bg-panel/50 border-t border-line">
                <span className="text-ink">{c.label}</span>
                <span className="text-mute line-through decoration-rose/50">{c.today}</span>
                <span className="text-live">{c.target}</span>
              </div>
            ))}
          </div>
          {project.chart && <BarChart {...project.chart} />}
        </Block>
      )}

      {project.keyFeatures?.length > 0 && (
        <Block tag={tag()} label="Features" title={project.optimisations ? 'What we did' : 'Key features'}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
            {project.keyFeatures.map((feat, i) => (
              <details key={feat.title} className="group rounded-lg border border-line bg-panel/50">
                <summary className="flex items-center gap-3 px-5 py-4 cursor-pointer list-none text-ink hover:bg-panel-2/40 [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-[12px] text-flame">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-serif text-lg leading-snug">{feat.title}</span>
                  <span aria-hidden className="text-mute transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-body leading-relaxed">{feat.body}</p>
              </details>
            ))}
          </div>
        </Block>
      )}

      <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 px-6 sm:px-12 lg:px-20 xl:px-28 py-12 border-t border-line">
        <p className="font-serif text-ink text-2xl sm:text-3xl">
          {project.link ? 'Want to see it in action?' : project.repo ? 'Want to look at the code?' : 'Want to talk through the details?'}
        </p>
        <div className="flex flex-wrap gap-3">
          {project.link && (
            <Button href={project.link} target="_blank" rel="noopener noreferrer">
              <FaPlay size={10} /> {project.linkLabel || 'Watch demo'}
            </Button>
          )}
          {project.download && (
            <Button href={project.download.href} download variant="ghost">
              <FaDownload size={11} /> {project.download.label}
            </Button>
          )}
          {project.repo && (
            <Button href={project.repo} target="_blank" rel="noopener noreferrer" variant={project.link ? 'ghost' : 'primary'}>
              <FaGithub size={12} /> View code
            </Button>
          )}
          {!project.link && !project.repo && (
            <Button href="mailto:zknight03@outlook.com">Get in touch</Button>
          )}
          <Button variant="ghost" onClick={onBack}>
            <FaArrowLeft size={11} /> Back to portfolio
          </Button>
        </div>
      </section>
    </div>
  )
}
