import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  build: {
    rollupOptions: {
      onwarn(aviso, mostrar) {
        // O Zod menciona a anotação PURE em dois comentários explicativos.
        // O Rollup já descarta esses comentários sem alterar o código executável.
        if (aviso.code === 'INVALID_ANNOTATION' &&
          /zod\/v4\/core\/(util|regexes)\.js$/.test(aviso.id?.replaceAll('\\','/') || '') &&
          /Wrapped in a|Anchors a pattern/.test(aviso.message)) return
        mostrar(aviso)
      }
    }
  },
  plugins: [react(), tailwind(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'Kit de Provas', short_name: 'Kit de Provas', lang: 'pt-BR',
      description: 'Cobrança depois do cancelamento',
      theme_color: '#F3F3F1', background_color: '#F3F3F1', display: 'standalone',
      icons: [192,512].map(n=>({src:'/pasta-'+n+'.png',sizes:n+'x'+n,type:'image/png'}))
    },
    workbox: { globPatterns:['**/*.{js,css,html,woff2,png,svg}'], navigateFallbackDenylist:[/^\/api(\/|$)/] }
  })]
})
