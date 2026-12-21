
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { visualizer } from 'rollup-plugin-visualizer'

const bundleVisualizer = {
  ...visualizer({
    filename: 'dist/stats.html',
    template: 'treemap',
    open: true,
    gzipSize: true,
    brotliSize: true,
  }),
  apply: 'build',
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    bundleVisualizer,
  ],

  resolve: {
    alias: {
      '@': '/src',
    },
  },

  build: {
    minify: 'oxc',
    cssMinify: true,
    sourcemap: false,
    cssCodeSplit: true,
  },

  server: {
    proxy: {
      '/wp-json': {
        target: 'https://woston.in',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
