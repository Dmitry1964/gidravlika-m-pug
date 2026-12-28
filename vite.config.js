import { defineConfig } from 'vite'
import pugPlugin from 'vite-plugin-pug'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('.', import.meta.url))
const htmlPages = Object.fromEntries(
  readdirSync(rootDir)
    .filter((file) => file.endsWith('.html'))
    .map((file) => [file.replace(/\.html$/, ''), resolve(rootDir, file)]),
)

const pug = pugPlugin({ pretty: true }, { title: 'Гидравлика М', hasHeader: true })
pug.transformIndexHtml = {
  order: 'pre',
  handler: pug.transformIndexHtml,
}

export default defineConfig({
  plugins: [
    pug,
    {
      name: 'pug-full-reload',
      handleHotUpdate({ file, server }) {
        if (file.endsWith('.pug')) {
          server.ws.send({ type: 'full-reload' })
        }
      },
    },
  ],
  server: {
    watch: {
      usePolling: true,
      interval: 100,
    },
  },
  build: {
    rolldownOptions: {
      input: htmlPages,
    },
  },
})
