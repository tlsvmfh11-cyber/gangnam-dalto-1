import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // 청크 크기 최적화
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'framer-motion': ['framer-motion'],
          'helmet': ['react-helmet-async'],
        }
      }
    },
    // 압축 최적화
    minify: 'esbuild',
    // CSS 코드 분할
    cssCodeSplit: true,
    // 소스맵 제거 (프로덕션)
    sourcemap: false
  },
  // 성능 최적화
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion', 'react-helmet-async']
  }
})
