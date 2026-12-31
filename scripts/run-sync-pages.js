import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { syncPages } from './sync-pages.js'

const rootDir = resolve(fileURLToPath(new URL('../', import.meta.url)))
syncPages(rootDir)
