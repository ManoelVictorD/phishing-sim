import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/phishing-sim/',
  build: {
    // O bundle inclui o three.js (~520 kB minificado) para o radar 3D da
    // tela inicial. É legítimo e pré-cacheado pelo PWA (precache total
    // ~1,1 MB, abaixo do limite de 2 MB do Workbox) — o aviso de chunk
    // grande não se aplica aqui.
    chunkSizeWarningLimit: 1000,
  },
  plugins: [
    // Sem este plugin, o Tailwind v4 não gera NENHUMA classe utilitária:
    // o CSS final sai só com @font-face/preflight e o site fica sem estilo
    // (o build passa, o CI passa, mas a interface nasce quebrada — a lição
    // do "HTTP 200 + CI verde ≠ funcionando" é verificar visualmente).
    tailwindcss(),
    react(),
    VitePWA({
      includeAssets: ['icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'],
      manifest: {
        background_color: '#fffbeb',
        description:
          'Phishing Sim — jogo de treino anti-golpe em pt-BR: receba mensagens de WhatsApp, SMS e e-mail e aprenda a reconhecer fraudes jogando. Offline, grátis, sem conta.',
        display: 'standalone',
        icons: [
          {
            purpose: 'any',
            sizes: '192x192',
            src: 'icons/icon-192.png',
            type: 'image/png',
          },
          {
            purpose: 'any',
            sizes: '512x512',
            src: 'icons/icon-512.png',
            type: 'image/png',
          },
          {
            purpose: 'maskable',
            sizes: '512x512',
            src: 'icons/maskable-512.png',
            type: 'image/png',
          },
        ],
        lang: 'pt-BR',
        name: 'Phishing Sim — treino anti-golpe',
        short_name: 'Phishing Sim',
        start_url: '/phishing-sim/',
        theme_color: '#7c2d12',
      },
      registerType: 'autoUpdate',
      workbox: {
        // A29: o service worker só pré-cacheia o shell e os assets públicos
        // versionados (com hash). Nenhuma resposta de API, nenhum dado de
        // usuário e nenhum recorde entra no cache — o jogo é 100% local e
        // os recordes vivem só no localStorage do aparelho.
        globIgnores: [
          '**/*-cyrillic-*.woff2',
          '**/*-greek-*.woff2',
          '**/*-vietnamese-*.woff2',
        ],
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        // O PWA instalado nunca fica preso num build velho.
        skipWaiting: true,
      },
    }),
  ],
});
