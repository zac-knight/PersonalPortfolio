import { FaPython, FaReact } from 'react-icons/fa'
import { SiTypescript, SiTailwindcss, SiVite, SiFastapi, SiGooglechrome, SiOllama } from 'react-icons/si'
import routes from '../routes'

const base = import.meta.env.BASE_URL

const homebase = {
  ...routes.homebase,
  aspect: '1440 / 900',
  // A silent loop of the app being used
  clip: { src: `${base}projects/homebase/clip.mp4`, poster: `${base}projects/homebase/clip-poster.jpg`,
    // [start in seconds, tag, what is happening]
    captions: [
      [0, 'Easy to use', 'Your bookmarks, favourites and recent pages on every new tab'],
      [5.5, 'Local AI', 'Ask about your bookmarks in plain words'],
      [8, 'Private', 'The model runs on your own computer through Ollama'],
      [12, 'Grounded', 'Every link comes from your library, and you can see the steps'],
    ],
  },
  category: 'Personal project · Chrome extension with a local AI assistant',
  role: 'Designer and developer · Solo build',
  status: 'Try the browser demo (sample bookmarks) · Extension and assistant working and tested · Latest build available to download',
  tagline: 'A new tab page for your bookmarks, with an assistant that runs on your own computer. Ask in plain words to find a page, tidy your folders or pick up where you left off, and nothing changes until you approve it.',
  description:
    'Homebase replaces Chrome\'s new tab page with a calm home for bookmarks: a greeting and search bar, favourites, recently closed pages and your folders, with 29 themes to choose from. Its Chat page lets you ask about your library in plain words, using a small language model (qwen3:8b) running on your own computer through Ollama, so bookmarks and history are not sent to an AI service. The assistant can look things up and suggest moves, renames or removals of duplicates, but each change is a card you approve or dismiss, with Undo. I tested it with 78 questions that have known answers, and wrote down where it still falls short. The live demo runs the real new tab page with sample bookmarks; Chat needs Ollama on your own machine, so it does not answer there.',
  fullDescription: `Most people save far more bookmarks than they ever open again. The browser gives them a flat list and a search box that only matches exact words, so a useful link gets saved and then is effectively lost. Homebase tries to help at the place people see most often, the new tab page.
The page itself is a Manifest V3 Chrome extension built with TypeScript, React, Vite and Tailwind. It shows a greeting and search bar in the middle, favourites you can drag into order, a Pick up where you left off row of recently closed pages, and your bookmarks one folder at a time, where you can paste a link to add one, rename, sort, remove with undo, or open a whole folder as a tab group. Ctrl or Cmd K opens a command palette that forgives typos, and Insights shows what you use, what is gathering dust and any exact duplicates.
The biggest change in this version is Chat. You can ask things like "something about making bread", "what have I never opened?", "clean up my duplicate bookmarks" or "where was I yesterday?". A tool loop gives the model a small set of tools: search by words and by meaning, read usage, list folders, look at recent pages, and suggest a move, rename or removal. The model decides which tool to call, but the code decides what each tool is allowed to do. Change tools are only offered when your own words ask for a change, the links under an answer come from tool results rather than from text the model wrote, and only a spare copy of a page can ever be removed.
I chose to run the model locally through Ollama so that nothing about your bookmarks or history goes to a cloud AI service. That costs speed and polish: answers take about seven seconds on a 24 GB Mac, and the setup needs a few terminal commands. A "Show your working" toggle lists each step the assistant took, so you can check how it reached an answer.
To see whether it worked, I wrote 78 questions with known answers over a demo library of 58 pages and two planted duplicates. qwen3:8b with search by words and meaning passed 73, against 62 with words only and 46 for the smaller llama3.2:3b. Reading the failures led to fixes that took the first version from 66 to 73, and 12 new questions written before the fixes went from 6 to 12. These numbers need care: I wrote both the questions and the assistant, the fixes came from those same failures, and follow-up questions are barely tested, so results on a real library will likely be worse.
Appearance still matters to me. There are 29 themes in light and dark, each with its own moving background, such as snowflakes, blossom on the wind or a small neural network passing signals, picked in a wardrobe style settings page. With reduce motion switched on, the backgrounds hold still.
An optional FastAPI server from the earlier version is still there for anyone who wants sync. It adds hybrid search, quoted answers with sources and dead link checks, and its own models are measured against simple baselines.
To try the real extension: download the zip, unzip it, open chrome://extensions, turn on Developer mode, choose Load unpacked and pick the unzipped folder, then open a new tab. The page works straight away. For Chat, install Ollama, pull qwen3:8b and nomic-embed-text, and allow your extension's ID in OLLAMA_ORIGINS; Chat shows the exact command if this step is missing.`,
  problemStatement:
    'Bookmarks are write mostly. People save links with good intentions, the folders grow, and finding one later means remembering its exact title. An assistant that understands plain questions could help, but most send your browsing data to a cloud service, and an assistant that can change your bookmarks needs firm limits. The challenge was a helpful assistant that stays on your computer and cannot change anything without your say.',
  results: [
    { label: 'Assistant test questions passed (qwen3:8b)', from: ['62/78', 'Search by words only'], to: ['73/78', 'Words and meaning'] },
    { label: 'Reworded searches found', from: ['4/18', 'Words only'], to: ['13/18', 'Words and meaning'] },
    {
      label: 'After reading the failures',
      from: ['66/78', 'First version'],
      to: ['73/78', 'After fixes'],
      note: 'I wrote both the questions and the fixes, so expect lower scores on a real library.',
    },
  ],
  architecture: [
    {
      layer: 'New tab page',
      detail:
        'Manifest V3, TypeScript and React with Vite and Tailwind. A single wrapper isolates every chrome.* call, so the same page also runs in a normal browser tab with a sample library, which is how the demo and the browser tests work.',
    },
    {
      layer: 'Assistant',
      detail:
        'A tool loop in the page. The model picks from tools that look things up (search, usage, folders, recent pages) or suggest changes (move, rename, remove a spare copy). Each tool checks its own limits, so the rules hold even if the model ignores its instructions.',
    },
    {
      layer: 'Local models',
      detail:
        'Ollama on your own computer runs qwen3:8b for answers and nomic-embed-text for search by meaning. Meaning and word search results are merged with reciprocal rank fusion, and search falls back to words alone if the embedding model is missing.',
    },
    {
      layer: 'Safeguards',
      detail:
        'Suggested changes appear as cards to approve or dismiss, each with Undo. Change tools are only offered when you ask for a change, links come from tool results, and reading history needs a button press plus Chrome\'s permission.',
    },
    {
      layer: 'Optional server',
      detail:
        'FastAPI with PostgreSQL and pgvector, keyed on cleaned web addresses so sync is safe to retry. It adds hybrid search, quoted answers, clustering, tagging and a recommender, each evaluated against a simple baseline.',
    },
    {
      layer: 'Quality',
      detail:
        '101 unit tests, 36 API tests and 63 Playwright browser tests, including accessibility checks of every theme in light and dark, plus the 78 question assistant evaluation. PostgreSQL, Docker, the Fly.io deploy and Google sign in are written but not yet run.',
    },
  ],
  keyFeatures: [
    {
      title: 'Ask your bookmarks',
      body: 'Search by what a page was about, ask what you use most or have never opened, find duplicates, or ask where you were yesterday and reopen those pages as a tab group.',
    },
    {
      title: 'Suggestions, not actions',
      body: 'Moves, renames and removals are cards with before and after, an Approve button and Undo. Only a spare copy of a page can be removed, and nothing moves until you say so.',
    },
    {
      title: 'Runs on your computer',
      body: 'The model runs through Ollama on your own machine, so your bookmarks, usage and history are not sent to an AI service. Without Ollama, the rest of the page still works.',
    },
    {
      title: 'Show your working',
      body: 'Each answer can list the steps behind it, and the links underneath come from your own library rather than from text the model wrote.',
    },
    {
      title: 'A calm home page',
      body: 'Greeting and search, favourites, recently closed pages and one folder at a time, with a typo tolerant command palette on Ctrl or Cmd K, a weather chip and Insights.',
    },
    {
      title: 'A wardrobe of themes',
      body: '29 themes in light and dark, each with its own moving background that also plays as the opening animation, plus accent, card, corner, typeface and motion settings.',
    },
    {
      title: 'Tested, with caveats',
      body: '78 questions with known answers compare models and search methods. The write up shows the before and after, and is clear about what the numbers cannot tell you.',
    },
    {
      title: 'Asks only when needed',
      body: 'History, open tabs and page text are optional permissions, requested only when you turn on the feature that needs them. Everything can be exported or deleted from Settings.',
    },
  ],
  businessImpact: [
    { stat: '73/78', label: 'Assistant test questions' },
    { stat: '200', label: 'Automated tests' },
    { stat: '29', label: 'Themes, light and dark' },
    { stat: '0', label: 'Bookmarks sent to an AI service' },
  ],
  link: `${base}homebase-demo/`,
  linkLabel: 'Try live demo',
  tryNote: 'Runs in your browser with sample bookmarks. Chat needs Ollama on your own computer, so it does not answer in the demo.',
  download: { href: `${base}downloads/homebase-extension.zip`, label: 'Download the extension' },
  repo: 'https://github.com/zac-knight/Homebase',
  skills: [SiTypescript, FaReact, SiVite, SiTailwindcss, SiGooglechrome, SiOllama, FaPython, SiFastapi],
  skillLabels: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Chrome MV3', 'Ollama (qwen3:8b)', 'Python', 'FastAPI'],
  images: [
    `${base}projects/homebase/Home.png`,
    `${base}projects/homebase/Chat.png`,
    `${base}projects/homebase/Suggested changes.png`,
    `${base}projects/homebase/Insights.png`,
    `${base}projects/homebase/Theme wardrobe.png`,
    `${base}projects/homebase/Winter Snow.png`,
    `${base}projects/homebase/Cherry Blossom.png`,
    `${base}projects/homebase/Deep Carbon.png`,
  ],
}

export default homebase
