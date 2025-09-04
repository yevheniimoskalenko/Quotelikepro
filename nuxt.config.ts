// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";
import Aura from '@primeuix/themes/aura'

const { BaseURL } = process.env

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/styles.css'],
  app: {
		head: {
			charset: 'utf-8',
			viewport: 'width=device-width, initial-scale=1',
			meta: [{ name: 'description', content: 'Products' }],
			script: [],
			link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
		},
  },
  runtimeConfig: {
		public: {
			BaseURL,
		},
	},
  modules: ['@nuxt/eslint', '@pinia/nuxt', '@primevue/nuxt-module'],
  primevue: {
    options: {
        theme: {
        preset: Aura,
        options: {
          darkModeSelector: false, // або 'none' — вимикає темну тему
          cssLayer: false,         // якщо не використовуєш CSS Layers
          prefix: 'p'              // префікс для класів, якщо потрібно
        }
        }
    }
  },
  pinia: {
    storesDirs: ['app/stores/**'],
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})