// System architecture diagrams, keyed by project slug. A project can have one
// diagram or a list of titled ones.
//   layers: band names, top to bottom
//   nodes:  [id, column (0 to 3, fractions allowed), layer, title, [detail lines], tone]
//   edges:  [from, to, label, 'late' to turn just before the target]
const diagrams = {
  'crdc-knowledge-hub': [
    {
      title: 'The platform',
      layers: ['Client', 'Cloudflare', 'Google Cloud Run', 'Data and AI services'],
      nodes: [
        ['browser', 1.6, 0, 'Web browser', ['Chat, report library', 'and PDF viewer']],
        ['auth', 0, 1, 'Supabase Auth', ['Email sign in']],
        ['next', 1.6, 1, 'Next.js app', ['On Cloudflare Workers', 'via OpenNext']],
        ['proxy', 2.8, 1, 'API proxy', ['Forwards requests with', "the user's token"]],
        ['worker', 0.4, 2, 'Ingest worker', ['Background tasks']],
        ['api', 1.6, 2, 'FastAPI backend', ['Checks who is asking']],
        ['rag', 2.8, 2, 'RAG pipeline', ['LangChain orchestration'], 'highlight'],
        ['azure', 0, 3, 'Azure Doc Intelligence', ['OCR and page layout']],
        ['storage', 1, 3, 'Supabase Storage', ['Report PDFs and', 'OCR output']],
        ['db', 2, 3, 'Postgres + pgvector', ['Passages, documents', 'and chat history']],
        ['openai', 3, 3, 'OpenAI', ['Embeddings, reranking', 'and answers']],
      ],
      edges: [
        ['browser', 'auth', 'sign in'], ['browser', 'next'], ['next', 'proxy'], ['proxy', 'api'],
        ['api', 'worker'], ['api', 'rag'],
        ['worker', 'azure'], ['worker', 'storage'], ['api', 'db'], ['rag', 'openai'],
      ],
    },
    {
      title: 'Adding a report',
      layers: ['Collect', 'Parse and chunk', 'Index'],
      nodes: [
        ['scraper', 0, 0, 'Report scraper', ['Inside Cotton PDFs', 'and metadata']],
        ['upload', 1, 0, 'Upload', ['Admin dashboard,', 'bulk API or script']],
        ['storage', 2, 0, 'Supabase Storage', ['Keeps the raw PDF']],
        ['worker', 3, 0, 'Ingest worker', ['Fingerprints each file', 'to avoid duplicates']],
        ['azure', 3, 1, 'Azure Doc Intelligence', ['Reads text and the', 'position of every line']],
        ['cache', 2, 1, 'Saved OCR result', ['Re-chunk later without', 'running OCR again']],
        ['chunk', 1, 1, 'Chunking', ['About 600 tokens,', '100 token overlap']],
        ['bbox', 0, 1, 'Highlight boxes', ['Links each chunk to its', 'place on the page']],
        ['embed', 0, 2, 'Embedding', ['text-embedding-3-small', '1536 dimensions']],
        ['db', 1.5, 2, 'Postgres + pgvector', ['Vector index and', 'full text index']],
      ],
      edges: [
        ['scraper', 'upload'], ['upload', 'storage'], ['storage', 'worker'], ['worker', 'azure'],
        ['azure', 'cache'], ['cache', 'chunk'], ['chunk', 'bbox'], ['bbox', 'embed'], ['embed', 'db'],
      ],
    },
    {
      title: 'Answering a question',
      layers: ['Question', 'Routing', 'Query preparation', 'Hybrid search', 'Fusion', 'Reranking', 'Synthesis', 'Answer'],
      nodes: [
        ['ask', 1.5, 0, 'Question + persona', ['Researcher, grower', 'or executive']],
        ['memory', 2.8, 0, 'Session memory', ['Recent messages and', 'a running summary']],
        ['router', 1.5, 1, 'Query router', ['Rules and keyword scoring,', 'no AI call']],
        ['chat', 0, 1, 'Small talk', ['Replies directly,', 'skips the search']],
        ['prep', 1.5, 2, 'Prepare the query', ['Rewrites follow ups,', 'picks up filters']],
        ['embed', 0, 3, 'Embed the query', ['text-embedding-3-small']],
        ['vector', 1.1, 3, 'Vector search', ['Matches by meaning', '(pgvector HNSW)']],
        ['keyword', 2.4, 3, 'Keyword search', ['Matches by wording', '(Postgres full text)']],
        ['fuse', 1.5, 4, 'Reciprocal Rank Fusion', ['Merges both lists,', 'favours newer research']],
        ['stitch', 2.8, 4, 'Add context', ['Stitches in the', 'neighbouring passages']],
        ['rerank', 2.8, 5, 'LLM reranker', ['One call per passage,', 'scored 0 to 10'], 'highlight'],
        ['cut', 1.5, 5, 'Relevance cut off', ['Keeps the best, or', 'declines to answer']],
        ['single', 0.7, 6, 'Simple answer', ['One gpt-5-mini call']],
        ['map', 2.3, 6, 'Map reduce', ['Top 5 reports summarised,', 'then combined by gpt-5']],
        ['cite', 1.5, 7, 'Streamed, cited answer', ['Footnotes open the PDF', 'at the exact passage']],
      ],
      edges: [
        ['memory', 'ask'], ['ask', 'router'], ['router', 'chat'], ['router', 'prep', 'research question'],
        ['prep', 'embed'], ['embed', 'vector'], ['prep', 'keyword'],
        ['vector', 'fuse'], ['keyword', 'fuse'], ['fuse', 'stitch'], ['stitch', 'rerank'], ['rerank', 'cut'],
        ['cut', 'single', 'simple'], ['cut', 'map', 'complex'], ['single', 'cite'], ['map', 'cite'],
      ],
    },
  ],
  'qps-resource-hub': {
    layers: ['Users', 'Frontend', 'API routes', 'Data access', 'Database'],
    nodes: [
      ['officer', 0.5, 0, 'Officers', ['Courses, forum, shop']],
      ['instructor', 1.5, 0, 'Instructors', ['Manage courses', 'and research']],
      ['admin', 2.5, 0, 'Administrators', ['Products, promotions', 'and content']],
      ['web', 1.5, 1, 'Next.js 14 frontend', ['App Router and React', 'Tailwind + ShadCN'], 'highlight'],
      ['auth', 0, 2, 'Authentication', ['Role based', 'access control']],
      ['courses', 1, 2, 'Courses and research', ['Materials, enrolments,', 'evidence papers']],
      ['forum', 2, 2, 'Forum', ['Real time channels', 'by course type']],
      ['shop', 3, 2, 'Shop', ['Products, cart,', 'wishlist, sales']],
      ['prisma', 1.5, 3, 'Prisma ORM', ['Type safe queries', 'and migrations']],
      ['db', 1.5, 4, 'MySQL', ['Users, courses,', 'resources and orders']],
    ],
    edges: [
      ['officer', 'web'], ['instructor', 'web'], ['admin', 'web'],
      ['web', 'auth', 'Zod'], ['web', 'courses', 'Zod'], ['web', 'forum', 'Zod'], ['web', 'shop', 'Zod'],
      ['auth', 'prisma'], ['courses', 'prisma'], ['forum', 'prisma'], ['shop', 'prisma'],
      ['prisma', 'db'],
    ],
  },
  'release-radar': {
    layers: ['External data', 'Data layer', 'Logic and models', 'On device features', 'Interface'],
    nodes: [
      ['tmdb', 0.8, 0, 'TMDB v3 API', ['Australian cinema, digital', 'and series dates']],
      ['client', 0.8, 1, 'Pooled API client', ['12 concurrent requests', 'Backs off on HTTP 429']],
      ['cache', 2.4, 1, 'Response cache', ['Trimmed responses', 'LRU eviction']],
      ['logic', 0, 2, 'Pure logic modules', ['Filtering, grouping,', 'status and date maths']],
      ['delay', 1, 2, 'Delay detection', ['Compares against the', 'first date seen']],
      ['model', 2, 2, 'MiniLM embeddings', ['Transformers.js', 'and WebAssembly'], 'highlight'],
      ['tfidf', 3, 2, 'TF-IDF fallback', ['If the model', 'cannot load'], 'optional'],
      ['night', 1, 3, 'Movie Night', ['Half group average,', 'half lowest match']],
      ['idb', 2, 3, 'IndexedDB', ['Cached vectors']],
      ['ui', 1, 4, 'Vanilla JS interface', ['Grid, calendar, detail', 'dialog, phone layout']],
      ['sw', 2.6, 4, 'Service worker', ['Caches posters, fonts', 'and app files']],
    ],
    edges: [
      ['tmdb', 'client'], ['client', 'cache'], ['client', 'logic'], ['logic', 'delay'],
      ['cache', 'model'], ['model', 'tfidf'], ['model', 'idb'], ['model', 'night', '', 'late'],
      ['night', 'ui'], ['logic', 'ui', '', 'late'], ['sw', 'ui'],
    ],
  },
  homebase: {
    layers: ['Interface', 'Assistant', 'Models and approval', 'Your data', 'Optional server'],
    nodes: [
      ['tab', 0.6, 0, 'New tab page', ['React + TypeScript', 'Manifest V3']],
      ['chat', 2.2, 0, 'Chat', ['Questions in', 'plain words']],
      ['agent', 1.5, 1, 'Tool loop', ['Model picks a tool,', 'code sets the limits'], 'highlight'],
      ['read', 0.3, 1, 'Look things up', ['Search, usage,', 'folders, recent pages']],
      ['suggest', 2.8, 1, 'Suggest changes', ['Move, rename,', 'remove a spare copy']],
      ['llm', 1.5, 2, 'qwen3:8b', ['Through Ollama on', 'your own computer']],
      ['embed', 0.3, 2, 'nomic-embed-text', ['Search by meaning,', 'fused with words']],
      ['approve', 2.8, 2, 'You approve', ['Each change is a card,', 'with Undo']],
      ['data', 1.5, 3, 'Chrome data', ['Bookmarks, usage log,', 'tabs and history']],
      ['server', 0.6, 4, 'FastAPI server', ['Postgres + pgvector,', 'sync and hybrid search'], 'optional'],
      ['ml', 2.4, 4, 'Server models', ['Clustering, tagging,', 'recommender'], 'optional'],
    ],
    edges: [
      ['chat', 'agent'], ['agent', 'read'], ['agent', 'suggest'], ['agent', 'llm'],
      ['read', 'embed'], ['suggest', 'approve'],
      ['tab', 'data', '', 'late'], ['read', 'data', '', 'late'], ['approve', 'data', 'yes, with undo'],
      ['data', 'server', 'if sync is on'], ['server', 'ml'],
    ],
  },
}

export default diagrams
