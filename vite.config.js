import { defineConfig } from 'vite'
import pugPlugin from 'vite-plugin-pug'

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
})
