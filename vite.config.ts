import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'

export default defineConfig({
  build: {
    cssCodeSplit: false,
    lib: {
      name: 'qcui',
      entry: path.resolve(__dirname, 'src/main.ts'),
      formats: ['es', 'umd'],
      cssFileName: 'style',
      fileName: (format) => (format === 'es' ? 'qcui-vue.es.js' : 'qcui-vue.umd.js'),
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue',
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith('.css')) {
            return 'style.css'
          }
          return assetInfo.name || '[name][extname]'
        },
      },
    },
  },
  plugins: [
    vue(),
    dts({
      entryRoot: 'src',
      outDir: 'dist',
      tsconfigPath: './tsconfig.json',
      include: ['src'],
    }),
  ],
})
