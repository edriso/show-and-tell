import { copyFile, mkdir, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const talksDir = join(import.meta.dirname, 'src/talks')

// GitHub Pages has no SPA fallback, so every route gets its own copy of index.html.
// That serves deep links with a 200 instead of relying on 404.html.
function pagesRoutes(): Plugin {
  let outDir = 'dist'
  return {
    name: 'pages-routes',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    async closeBundle() {
      const entries = await readdir(talksDir, { withFileTypes: true })
      const slugs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name)
      const routes = slugs.flatMap((slug) => [`talks/${slug}`, `talks/${slug}/notes`])
      const index = join(outDir, 'index.html')
      for (const route of routes) {
        await mkdir(join(outDir, route), { recursive: true })
        await copyFile(index, join(outDir, route, 'index.html'))
      }
      await copyFile(index, join(outDir, '404.html'))
    },
  }
}

export default defineConfig({
  base: '/show-and-tell/',
  plugins: [react(), pagesRoutes()],
})
