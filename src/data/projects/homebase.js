import { FaPython, FaReact } from 'react-icons/fa'
import { SiTypescript, SiTailwindcss, SiVite, SiFastapi, SiPostgresql, SiGooglechrome } from 'react-icons/si'
import routes from '../routes'

const base = import.meta.env.BASE_URL

const homebase = {
  ...routes.homebase,
  aspect: '1440 / 900',
  // A silent loop of the app being used
  clip: { src: `${base}projects/homebase/clip.mp4`, poster: `${base}projects/homebase/clip-poster.jpg`,
    // [start in seconds, tag, what is happening]
    captions: [
      [0, 'Easy to use', 'Your bookmarks, organised on every new tab'],
      [2.9, 'Smart search', 'Finds what you meant, even with typos'],
      [7.4, 'Data science', 'Usage analytics, with confidence intervals'],
      [10.7, 'Easy to use', 'Change the whole look in one click'],
      [15.1, 'Machine learning', 'Optional Python backend vs simple baselines, on made-up test data. Not in this demo.'],
    ],
  },
  category: 'Personal project · Chrome extension with an optional ML backend',
  role: 'Designer and developer · Solo build',
  status: 'Try the browser demo (sample bookmarks) · Extension, API and evaluation working · Latest build available to download',
  tagline: 'A new tab page that turns your bookmarks into something you actually use, in looks as different as PSP, Beach and AIML, with search by meaning and answers that only quote what you saved.',
  description:
    'Homebase replaces Chrome\'s new tab page with a calm, searchable home for bookmarks: your folders in a panel beside a search bar, pinned favourites, a pick up where you left off row, a scratchpad, optional weather and one-click looks including PSP, Beach and AIML. It works fully offline, and nothing leaves the browser unless a feature is switched on. An optional FastAPI server adds hybrid search by meaning, extractive answers with sources, link health checks and suggested folders. Every ML feature is measured against a simple baseline, and the repo states plainly what has and has not been verified. The live demo runs the real new tab page in your browser with a sample library; the server features need the backend, so they are not in it.',
  fullDescription: `Most people save far more bookmarks than they ever open again. The browser gives them a flat list and a search box that only matches exact words, so the useful link is saved and then effectively lost. Homebase tries to fix that at the place people see most often, the new tab page.
The extension is the product. It is a Manifest V3 Chrome extension built with TypeScript, React, Vite and Tailwind. The home page is exactly one screen: a greeting, search bar and pinned favourites on the left, and on the right your folders with the links of the open one, which you can reorder, rename, sort and open all at once. Beneath the favourites sit a Pick up where you left off row of recently closed tabs and a scratchpad that saves as you type. A command palette on Ctrl or Cmd K tolerates typos, and an Insights view shows what you use and what you ignore, including exact duplicates. It is local first. Sync is off until you turn it on, optional permissions such as page text, history and weather are requested only when a feature needs them, and everything can be exported or deleted in one click.
Appearance is a big part of the latest version. One click on a Look sets the theme, background, card style and typeface together: AIML is a magenta neural network breathing behind glass cards, PSP is silky ribbons of light over a deep blue gradient in the style of the handheld console's home screen, and Beach is sky, sea and sand in bands, with a day and a night version. An opening sequence of waves rises over the page and dissolves into it, and it is skipped when reduced motion is on.
The optional backend is where the machine learning lives. A FastAPI service stores bookmarks in PostgreSQL with pgvector and adds hybrid search that fuses BM25 and embedding results by rank, an "ask your bookmarks" feature that returns quoted sentences with their sources (or an honest "nothing relevant"), a link checker, and clustering and tagging that suggest folders. I chose extractive answers on purpose: quoting is less fluent than a generative model, but it cannot invent anything and no bookmark text goes to a third party.
I treated the ML as something to be tested, not assumed. Each feature has a dependency free baseline (keyword search, a hashing embedder, "most recent" and "most frequent" for the recommender), a labelled dataset of made up bookmarks and queries, and an evaluation script that reports intervals rather than bare averages. The write up includes results that went against my expectations, and a status document lists what is verified, what is written but untested, and what is not built.
As the product changed I kept the documentation honest. When I removed the Organise page from the extension, the server endpoints behind it stayed and stayed tested, and the status document says what the extension no longer shows.
To try the real extension: download the zip, unzip it, open chrome://extensions, turn on Developer mode, choose Load unpacked and pick the unzipped folder, then open a new tab. It reads your own Chrome bookmarks and keeps everything on your device (the server features stay off unless you run the backend and turn sync on). The zip is the latest build from the repository; the source, backend and evaluation are on GitHub.`,
  problemStatement:
    'Bookmarks are write mostly. People save links with good intentions, the folders grow, and finding one later means remembering its exact title. Smart features that fix this usually mean sending your browsing data to a server, which many people do not want. People needed a home page that works fully offline and privately, with optional, honest intelligence that is only turned on by choice and that shows its evidence.',
  results: [
    { label: 'Folder suggestions (macro F1)', from: ['0.04', 'Majority baseline'], to: ['0.68', 'MiniLM embeddings'] },
    { label: 'Search quality (MRR)', from: ['0.900', 'Keyword only'], to: ['0.965', 'Hybrid'], note: 'Vector search alone scored 1.000.' },
  ],
  architecture: [
    {
      layer: 'Extension',
      detail:
        'Manifest V3, TypeScript and React with Vite and Tailwind. A service worker handles sync, the link check schedule and optional page text capture. A single wrapper isolates every chrome.* call, so the whole UI also runs in a normal browser tab with a sample library for development and tests.',
    },
    {
      layer: 'Local intelligence',
      detail:
        'Typo tolerant search and a small recommender run on the device with no embeddings, so the new tab is instant and private. Appearance is only CSS variables and data attributes, so adding a theme is a single line, and a Look such as PSP, Beach or AIML is just a saved combination of those settings.',
    },
    {
      layer: 'Backend',
      detail:
        'FastAPI with one router per area: sign in, sync, search, organise, insights, jobs and account. Bookmarks are keyed on their cleaned canonical URL rather than Chrome\'s per device ID, which makes sync an idempotent upsert that is safe to retry.',
    },
    {
      layer: 'Data and ML',
      detail:
        'PostgreSQL with pgvector holds relational data and vectors in one database. A pipeline canonicalises URLs, builds features and exports Parquet. Models cover hybrid search (BM25 plus embeddings fused by rank), clustering, folder tagging, a recommender and extractive question answering.',
    },
    {
      layer: 'Quality',
      detail:
        '28 extension unit tests, Playwright browser tests (keyboard only search, undoable deletes, an axe accessibility audit of every view and every colour theme in light and dark, a 5,000 bookmark run), a test that loads the real built extension into Chromium, and backend API, ML and pipeline tests.',
    },
  ],
  keyFeatures: [
    {
      title: 'A home you actually use',
      body: 'A folder panel beside search and pinned favourites, drag and drop, one click removal with undo that restores the bookmark to its exact place, recently closed tabs to pick up from, a scratchpad, and a page that fits the window so there is nothing to scroll.',
    },
    {
      title: 'Search by meaning',
      body: 'Server side hybrid search fuses keyword and embedding rankings. On the demo set, hybrid beat keyword only (MRR 0.965 vs 0.900), but plain vector search scored 1.000, so I documented that hybrid is not automatically better.',
    },
    {
      title: 'Grounded answers',
      body: 'Ask a question and get quoted sentences from your own bookmarks, each citing its source, or an honest "nothing relevant". Extractive by design, so it cannot make anything up.',
    },
    {
      title: 'Suggested folders',
      body: 'Clustering and tagging propose where bookmarks belong, but never move anything on their own. Folder suggestion reached 0.68 macro F1 with MiniLM embeddings against 0.04 for a majority baseline.',
    },
    {
      title: 'Local first and minimal permissions',
      body: 'Works fully offline. Page reading, history and identity are optional permissions requested only when the matching feature is switched on, and sync, export and a delete everything button (vectors included) are all explicit.',
    },
    {
      title: 'Insights and link health',
      body: 'Usage charts with intervals rather than bare averages, exact duplicates, a weekly digest, and dead link detection when synced.',
    },
    {
      title: 'Make it yours',
      body: 'Sixteen one-click looks including PSP, Beach (day and night) and AIML, black or white colour pairs, custom accents, backgrounds from aurora to a neural network or your own picture, animated waves, glass, solid or outline cards, five typefaces and animations you can turn down or off.',
    },
    {
      title: 'Honest documentation',
      body: 'Separate documents cover the evaluation with caveats, a status page of verified versus untested work, design trade offs, and a threat model of what data exists, where it lives and who can see it.',
    },
  ],
  businessImpact: [
    { stat: '80+', label: 'Automated tests' },
    { stat: '16', label: 'One-click looks' },
    { stat: '0.68', label: 'Folder tagging macro F1' },
    { stat: '100%', label: 'Offline capable' },
  ],
  link: `${base}homebase-demo/`,
  linkLabel: 'Try live demo',
  tryNote: 'Runs in your browser with sample bookmarks. Nothing to install.',
  download: { href: `${base}downloads/homebase-extension.zip`, label: 'Download the extension' },
  repo: 'https://github.com/zac-knight/Homebase',
  skills: [SiTypescript, FaReact, SiVite, SiTailwindcss, SiGooglechrome, FaPython, SiFastapi, SiPostgresql],
  skillLabels: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Chrome MV3', 'Python', 'FastAPI', 'Postgres + pgvector'],
  images: [
    `${base}projects/homebase/Home.png`,
    `${base}projects/homebase/PSP.png`,
    `${base}projects/homebase/Beach.png`,
    `${base}projects/homebase/Search.png`,
    `${base}projects/homebase/Insights.png`,
    `${base}projects/homebase/Settings.png`,
  ],

}

export default homebase
