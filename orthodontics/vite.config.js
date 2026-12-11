import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, join } from 'path'
import fs from 'fs'

const MIME_TYPES = {
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
}

function serveAndCopyAssets() {
  const srcAssets = resolve(__dirname, 'assets')
  return {
    name: 'serve-and-copy-assets',
    configureServer(server) {
      server.middlewares.use('/assets', (req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0].replace(/^\/+/, '')
        const filePath = join(srcAssets, cleanUrl)
        if (cleanUrl && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
          const ext = cleanUrl.slice(cleanUrl.lastIndexOf('.')).toLowerCase()
          res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream')
          fs.createReadStream(filePath).pipe(res)
          return
        }
        next()
      })
    },
    closeBundle() {
      const distDir = resolve(__dirname, 'dist')
      const destAssets = join(distDir, 'assets')
      fs.mkdirSync(destAssets, { recursive: true })
      for (const file of fs.readdirSync(destAssets)) {
        if (/^red-logo--.+\.webp$/.test(file)) {
          fs.unlinkSync(join(destAssets, file))
        }
      }
      for (const file of fs.readdirSync(srcAssets)) {
        fs.copyFileSync(join(srcAssets, file), join(destAssets, file))
      }
      for (const htmlFile of ['index.html', 'thank-you.html']) {
        const htmlPath = join(distDir, htmlFile)
        if (fs.existsSync(htmlPath)) {
          let html = fs.readFileSync(htmlPath, 'utf8')
          html = html.replace(/\/assets\/red-logo--[^"']+\.webp/g, '/assets/red-logo-.webp')
          html = html.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').trim()
          fs.writeFileSync(htmlPath, html)
        }
      }
    }
  }
}

export default defineConfig({
<<<<<<< HEAD
  base: '/orthodontics/',
=======
>>>>>>> d99b50b (Remove free consultation references from orthodontics page)
  plugins: [react(), serveAndCopyAssets()],
  publicDir: false,
  server: {
    port: 3000,
    open: false
  },
  build: {
    target: 'es2020',
    cssMinify: true,
    minify: 'esbuild',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        thankYou: resolve(__dirname, 'thank-you.html'),
      },
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom']
        }
      }
    },
  },
})
