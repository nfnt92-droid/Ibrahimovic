import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`   -> dist/   (Netlify)
// `npm run pregled` -> pregled/index.html (otvara se dvoklikom, bez servera)
export default defineConfig(({ mode }) =>
  mode === 'pregled'
    ? { base: './', plugins: [react(), viteSingleFile()], build: { outDir: 'pregled', assetsInlineLimit: 100000000 } }
    : { plugins: [react()], build: { assetsInlineLimit: 0 } },
)
