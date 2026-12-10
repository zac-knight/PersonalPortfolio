import { useState } from 'react'
import { FaArrowRight } from 'react-icons/fa'
import { Painted, Reveal, Window } from './ui'
import { SplitText } from './fx'
import Lightbox from './Lightbox'
import { More, Tiles } from './viz'

const base = import.meta.env.BASE_URL

const CHAPTERS = [
  {
    badge: 'AIML',
    summary: 'I helped start a student AI society, and a great team and community made it grow.',
    stats: [['300+', 'Members'], ['115+', 'Hackathon participants'], ['20', 'Hackathon teams'], ['110', 'Industry Night students']],
    label: '01 / Currently',
    name: 'QUT AI & Machine Learning Society',
    role: 'Founding President',
    where: 'Queensland University of Technology · May 2025 to present',
    body: [
      "The society was set up to give students earlier exposure to artificial intelligence and machine learning. As its founding President, I helped build its vision, governance and operations from the ground up. In less than a year it grew to 300+ members and became one of the largest and most active student clubs on campus. Members get hands on with AI through weekly project nights, industry workshops, hackathons and networking events.",
      "As lead organiser and MC I ran the AIML Hackathon: 115+ participants across 20 teams, and QUT's biggest standalone student club hackathon to date. With QUT BANDS (the Business Analysis and Data Science Club), we cohosted an Industry Night with presentations, panels and open networking. It connected 110 students with professionals from organisations including NTI, Microsoft, Suncorp, Deloitte and PwC.",
      "Beyond campus, I contributed to AgentCamp 2026: Brisbane Edition, a full day of building with Microsoft Foundry, MCP, Azure AI and multiagent systems alongside Brisbane's wider AI community.",
      "I was named President of the Year at the QUT Guild Awards and featured in the Australian Business Journal's 10 Australian AI Innovators Delivering Practical Solutions in 2026, and the society made the QUT front page. The recognition has my name on it, but it belongs just as much to the executive team and the members who kept showing up.",
    ],
    facts: [
      ['Role', 'Founding President'],
      ['Recognition', 'President of the Year · QUT Guild Awards'],
      ['Press', 'QUT front page · ABJ top 10 AI innovators'],
      ['Events', 'Project nights · Workshops · Hackathon · Industry Night'],
    ],
    figures: [
      {
        src: `${base}community/hackathon-presenting.jpg`,
        file: 'aiml_hackathon.jpg',
        alt: 'Zac presenting the hackathon summary on stage at the QUT AI & ML Society hackathon',
        caption: 'Presenting the hackathon summary to a full atrium.',
        variant: 'dusk',
      },
      {
        src: `${base}community/hackathon-audience.jpg`,
        file: 'hackathon_crowd.jpg',
        alt: 'Students filling the tiered seating at the QUT AI & ML Society hackathon',
        caption: '115+ participants, 20 teams, one weekend.',
        variant: 'meadow',
      },
    ],
    features: [
      {
        href: 'https://www.qut.edu.au/about/faculty-of-science/insights/club-spotlight-ai-and-ml-society',
        label: 'QUT front page · 12 March 2026',
        title: 'Club spotlight: AI & ML Society',
        body: 'QUT Science, IT and Maths talks with founding president Zac Knight about the society, its project nights and its growing community.',
        cta: 'Read the QUT story',
      },
      {
        href: 'https://theabj.com.au/2026/05/13/australian-ai-innovators-practical-solutions-2026/',
        label: 'Australian Business Journal · 2026',
        title: '10 Australian AI Innovators Delivering Practical Solutions',
        body: "Zac was named among 10 Australian AI innovators for the society's work giving students hands on AI and machine learning experience earlier in their studies.",
        cta: 'Read the article',
      },
    ],
  },
  {
    badge: 'CRDC',
    summary: 'Working with a team of six to understand and test an AI research assistant.',
    stats: [['6', 'Students led'], ['1,796', 'Tests built'], ['101', 'Bugs found'], ['240', 'User stories']],
    label: '02 / Industry project',
    name: 'Cotton Research and Development Corporation',
    role: 'Work Integrated Learning Student · Team Leader',
    where: 'QUT Industry Project · Aug 2026 to present',
    body: [
      "Through a QUT Industry Project, I lead Team 16: six students across AI, Data Science and Cyber Security streams. We're working on CRDC's Cotton Knowledge Hub, a citation grounded RAG assistant over nearly 2,000 cotton research reports from 1986 to 2025.",
      'In Phase 1 we reverse engineered the system into requirements and a 240 story backlog, built 1,796 automated tests that surfaced 101 bugs, and mapped the retrieval pipeline, estimating that one relevance checking step accounts for about 86% of the AI reading per question. Phase 2, in 2027, focuses on advanced and graph RAG.',
    ],
    facts: [
      ['Program', 'QUT Industry Project · WIL'],
      ['Focus', 'RAG · Requirements · Automated testing'],
      ['Team', '6 students · AI, Data Science, Cyber'],
    ],
    figures: [
      {
        src: `${base}projects/crdcHub/Source Viewer.png`,
        file: 'Source Viewer.png',
        alt: 'The Cotton Knowledge Hub answering a question beside the highlighted source PDF',
        caption: 'Every answer links back to the exact paragraph in the source report.',
        variant: 'meadow',
        position: 'object-left-top',
      },
    ],
    features: [
      {
        href: '#projects',
        label: 'Case study',
        title: 'Reverse engineering and testing a RAG system',
        body: 'Findings, the target pipeline and the cost model, in the Projects section.',
        cta: 'See the project',
      },
    ],
  },
  {
    badge: 'QUT',
    summary: 'Where I found my love for computer science, and then AI.',
    stats: [['6.500', 'Master of AI GPA'], ['6.692', 'Bachelor of IT GPA']],
    label: '03 / The degrees',
    name: 'Queensland University of Technology',
    role: 'Master of Artificial Intelligence · Bachelor of IT (Computer Science), graduated',
    where: 'Brisbane, Australia · 2022 to present',
    body: [
      'I graduated with a Bachelor of Information Technology majoring in Computer Science, with a minor in Engineering Foundations, and a 6.692 GPA. The degree covered microprocessors and networks, cloud computing, AI and machine learning.',
      "Now I'm a postgrad going deeper into AI with a Master of Artificial Intelligence, holding a 6.500 GPA, due in July 2027. Along the way, a capstone with the Queensland Police Service and an industry project with CRDC put coursework in front of real users.",
    ],
    facts: [
      ['Master of AI', 'Postgraduate · 6.500 / 7.0 GPA · Due July 2027'],
      ['Bachelor of IT', 'Graduated · 6.692 / 7.0 GPA'],
      ['Bachelor major', 'Computer Science'],
      ['Bachelor minor', 'Engineering Foundations'],
    ],
  },
  {
    badge: 'QPS',
    summary: 'My first production team, building a training platform for police investigators.',
    stats: [['110', 'User stories'], ['6', 'Release plans'], ['12', 'Sprint plans'], ['56 min', 'Training demo']],
    label: '04 / First production team',
    name: 'Queensland Police Service',
    role: 'Work Integrated Learning Student',
    where: 'Brisbane, Australia · Apr to Oct 2024',
    body: [
      'I joined a multiskilled agile team building a large web application for Specialist Investigators training, using Next.js, TypeScript and SQL. Over six months we planned and delivered 110 user stories across 6 release plans and 12 sprint plans.',
      'We delivered a communication platform, a library system and a revamped learning management system with role based access. The work did not stop at code: I led user training with written guides, a 56 minute demo and fortnightly client showcases.',
    ],
    facts: [
      ['Stack', 'Next.js · TypeScript · SQL'],
      ['Delivered', '110 user stories'],
      ['Shipped', 'Forum · Library · LMS'],
    ],
    figures: [
      {
        src: `${base}projects/qpsHub/Dashboard.png`,
        file: 'Dashboard.png',
        alt: 'Dashboard of the QPS Post Course Resource Hub',
        caption: 'The Post Course Resource Hub dashboard.',
        variant: 'dusk',
        position: 'object-left-top',
      },
    ],
  },
  {
    badge: 'IKEA',
    summary: 'On the showroom floor since 2022, where I enjoy helping people find what works for them.',
    label: '05 / The shop floor',
    name: 'IKEA',
    role: 'Sales Coworker',
    where: 'Feb 2022 to present',
    body: [
      "Alongside every degree and role above, I've worked the IKEA showroom floor. I help customers find tailored solutions, check stock with IKEA's sales and inventory tools, and guide people through self serve technology, online ordering and delivery.",
      'It keeps me close to the people technology is meant to serve, and it is regular practice at explaining things clearly.',
    ],
    facts: [
      ['Focus', 'Customer service · Visual merchandising'],
      ['Tools', 'Sales & inventory systems'],
    ],
  },
]

function Figure({ src, file, alt, caption, variant, position = 'object-center', onOpen }) {
  return (
    <figure className="zoom-group" data-cursor="enlarge">
      <Painted variant={variant} className="px-4 pt-4 short:px-3 short:pt-3 rounded-t-lg">
        <Window title={file} className="rounded-b-none border-b-0">
          <button type="button" onClick={onOpen} aria-label={`Open ${file} full screen`} className="block w-full cursor-zoom-in">
            <img src={src} alt={alt} loading="lazy" className={`w-full aspect-[3/2] short:aspect-[16/9] object-cover ${position}`} />
          </button>
        </Window>
      </Painted>
      <figcaption className="px-4 py-3 short:py-2 text-[13px] short:text-[12px] text-body border border-t-0 border-line rounded-b-lg bg-panel/50">
        {caption}
      </figcaption>
    </figure>
  )
}

function Facts({ facts }) {
  return (
    <dl className="rounded-lg border border-line overflow-hidden">
      {facts.map(([term, value], i) => (
        <div
          key={term}
          className={`grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-1 sm:gap-4 px-4 py-3 bg-panel/50 font-mono text-[12px] uppercase tracking-wide ${
            i > 0 ? 'border-t border-line' : ''
          }`}
        >
          <dt className="text-mute">{term}</dt>
          <dd className="text-ink/90">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function FeatureCard({ href, label, title, body, cta }) {
  return (
    <a
      href={href}
      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="lift spot group h-full rounded-lg border border-line bg-panel-2/40 hover:bg-panel-2/70 px-5 py-5 lg:py-4 flex flex-col gap-3 lg:gap-2"
    >
      <span className="font-mono text-[11px] uppercase tracking-wide text-mute">{label}</span>
      <span className="font-serif text-2xl lg:text-xl text-ink leading-snug">{title}</span>
      <span className="text-body leading-relaxed lg:text-[14px] lg:leading-normal">{body}</span>
      <span className="mt-auto inline-flex items-center gap-2 text-[14px] text-ink">
        {cta}
        <FaArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  )
}

// Chapters with more than two media items lay them out in rows beneath the text,
// so a tall side column doesn't leave the body column empty.
const SIDE_LIMIT = 2

function Chapter({ badge, label, name, role, where, summary, stats, body, facts, figures = [], features = [] }) {
  const [zoomed, setZoomed] = useState(null) // figure index open full screen
  const mediaCount = figures.length + features.length
  const wide = mediaCount > SIDE_LIMIT
  const side = mediaCount > 0 && !wide

  const header = (
    <Reveal as="header" className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
      <span className="w-14 h-14 rounded-md bg-cream text-canvas flex items-center justify-center font-mono text-[12px] font-medium tracking-wide transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:rotate-[-8deg] hover:scale-110">
        {badge}
      </span>
      <p className="mt-2 font-mono text-[12px] uppercase tracking-wide text-mute">{label}</p>
      <h4 className="font-serif text-2xl sm:text-3xl text-ink leading-tight"><SplitText text={name} stagger={40} /></h4>
      <p className="text-flame">{role}</p>
      <p className="font-mono text-[11px] uppercase tracking-wide text-mute">{where}</p>
    </Reveal>
  )

  const visuals = (
    <>
      <p className="font-serif text-ink text-xl sm:text-2xl leading-snug">{summary}</p>
      {stats && <Tiles stats={stats} />}
      <More label="Read the story">
        {body.map((para, i) => (
          <p key={i} className="text-body leading-relaxed">{para}</p>
        ))}
        <Facts facts={facts} />
      </More>
    </>
  )

  return (
    <article
      className={`grid grid-cols-1 gap-6 sm:gap-8 lg:gap-12 px-6 sm:px-12 lg:px-20 xl:px-28 py-10 sm:py-16 lg:py-12 short:py-8 border-t border-line ${
        side ? 'lg:grid-cols-[260px_minmax(0,1fr)_minmax(0,0.85fr)]' : 'lg:grid-cols-[260px_minmax(0,1fr)]'
      }`}
    >
      {header}

      {wide ? (
        <div className="flex flex-col gap-8 lg:gap-6 min-w-0">
          <Reveal delay={80} className="flex flex-col gap-5">{visuals}</Reveal>
          {/* Photos and articles share one row on wide screens */}
          <Reveal delay={120} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 xl:gap-4">
            {figures.map((fig, i) => <Figure key={fig.file} {...fig} onOpen={() => setZoomed(i)} />)}
            {features.map(feature => <FeatureCard key={feature.title} {...feature} />)}
          </Reveal>
        </div>
      ) : (
        <Reveal delay={80} className={`flex flex-col gap-5 min-w-0 ${side ? '' : 'max-w-3xl'}`}>{visuals}</Reveal>
      )}

      {side && (
        <Reveal delay={160} className="flex flex-col gap-5 lg:gap-4 min-w-0">
          {figures.map((fig, i) => <Figure key={fig.file} {...fig} onOpen={() => setZoomed(i)} />)}
          {features.map(feature => <FeatureCard key={feature.title} {...feature} />)}
        </Reveal>
      )}
      {zoomed !== null && (
        <Lightbox
          images={figures.map(f => ({ src: f.src, alt: f.alt, caption: f.caption }))}
          index={zoomed}
          onIndex={i => setZoomed(typeof i === 'function' ? i(zoomed) : i)}
          onClose={() => setZoomed(null)}
        />
      )}
    </article>
  )
}

export default function AboutChapters() {
  return (
    <div className="mt-14 sm:mt-20">
      <Reveal className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 lg:gap-16 px-6 sm:px-12 lg:px-20 xl:px-28 pb-10 sm:pb-14">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-wide text-mute">The long version</p>
          <h3 className="mt-4 font-serif text-ink text-3xl sm:text-4xl leading-tight">
            <SplitText text="Where it all" /> <SplitText delay={160} className="italic text-flame" text="comes from." />
          </h3>
        </div>
        <p className="text-body leading-relaxed max-w-md lg:self-end">
          A student society, a research corporation, a university, a police service and a shop floor.
          Each one shaped a different part of how I work.
        </p>
      </Reveal>
      {CHAPTERS.map(chapter => (
        <Chapter key={chapter.name} {...chapter} />
      ))}
    </div>
  )
}
