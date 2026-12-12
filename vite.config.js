import { defineConfig } from 'vite'
import pugPlugin from 'vite-plugin-pug'

export default defineConfig({
  plugins: [
    pugPlugin({ pretty: true }),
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
