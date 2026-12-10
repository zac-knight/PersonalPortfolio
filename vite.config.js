import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import routes from './src/data/routes.js'

// GitHub Pages only serves files that exist, so copy index.html to each case
// study's URL. Without this, refreshing or sharing a project link gives a 404.
const projectPages = () => ({
  name: 'project-pages',
  enforce: 'post',
  generateBundle(_, bundle) {
    const html = String(bundle['index.html'].source)
    for (const { slug, title } of Object.values(routes)) {
      const source = html.replace(/<title>.*<\/title>/, `<title>${title} · Zac Knight</title>`)
      // Both forms, so the link works with and without a trailing slash
      this.emitFile({ type: 'asset', fileName: `${slug}.html`, source })
      this.emitFile({ type: 'asset', fileName: `${slug}/index.html`, source })
    }
  },
})

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    projectPages(),
  ],
})