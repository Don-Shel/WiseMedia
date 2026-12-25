import react from '@vitejs/plugin-react'
import jitiFactory from 'jiti'
import { createCms } from 'v0-cms'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath, URL } from 'node:url'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import liveAccess from './api/live-access.js'

function cmsContentPlugin() {
  let cms
  let cmsDirectory
  const virtualModuleId = 'virtual:wisemedia-content'
  const resolvedVirtualModuleId = `\0${virtualModuleId}`

  return {
    name: 'wisemedia-cms-content',
    async configResolved(config) {
      Object.assign(process.env, loadEnv(config.mode, config.root, 'LIVE_'))
      cmsDirectory = path.resolve(config.root, '.v0-cms')
      await mkdir(cmsDirectory, { recursive: true })
      const jiti = jitiFactory(import.meta.url)
      const configModule = await jiti.import(path.resolve(config.root, 'v0-cms.config.js'))
      cms = createCms({ config: configModule.default, dir: cmsDirectory })
    },
    resolveId(id) {
      return id === virtualModuleId ? resolvedVirtualModuleId : null
    },
    async load(id) {
      if (id !== resolvedVirtualModuleId) return null
      const [eventEntries, reelEntries, faqEntries, rateEntries] = await Promise.all([
        cms.getEntries('live-events'),
        cms.getEntries('reels'),
        cms.getEntries('faqs'),
        cms.getEntries('quote-rates'),
      ])
      const published = entries => entries
        .filter(entry => entry.data.visibility === 'published')
        .map(({ slug, title, data }) => ({ slug, title, ...data }))
      const liveEvents = published(eventEntries).map(event => event.requiresCode
        ? { ...event, streamUrl: undefined, replayUrl: undefined }
        : event)
      const reels = published(reelEntries)
      const faqs = published(faqEntries).sort((a, b) => a.order - b.order)
      const quoteRates = published(rateEntries)
      return `export const liveEvents = ${JSON.stringify(liveEvents)};\nexport const reels = ${JSON.stringify(reels)};\nexport const faqs = ${JSON.stringify(faqs)};\nexport const quoteRates = ${JSON.stringify(quoteRates)};`
    },
    configureServer(server) {
      server.watcher.add([cmsDirectory, path.join(cmsDirectory, '**/*.md')])
      server.watcher.on('all', (event, changedPath) => {
        const absolutePath = path.resolve(changedPath)
        if (absolutePath.startsWith(`${cmsDirectory}${path.sep}`) && /\.md$/i.test(absolutePath)) {
          const contentModule = server.moduleGraph.getModuleById(resolvedVirtualModuleId)
          if (contentModule) server.moduleGraph.invalidateModule(contentModule)
          server.ws.send({ type: 'full-reload' })
        }
      })
      server.middlewares.use('/api/live-access', (req, res, next) => {
        if (req.url !== '/' && req.url !== '') return next()
        liveAccess(req, res).catch(next)
      })
    },
  }
}

export default defineConfig({
  optimizeDeps: {
    include: ['react-icons/fa6'],
  },
  server: {
    allowedHosts: ['sb-1hidnst0fmvp.vercel.run'],
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    react(),
    cmsContentPlugin(),
  ],
})
