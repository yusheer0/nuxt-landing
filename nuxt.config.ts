// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/google-fonts'
  ],

  css: [
    '~/assets/style/style.scss'
  ],

  vite: {
    assetsInclude: ['**/*.glb']
  },

  googleFonts: {
    families: {
      'Google Sans': [300, 400, 500, 600, 700, 800, 900]
    }
  },

  app: {
    head: {
      title: 'Yusheero',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  },

  runtimeConfig: {
    public: {
      // Здесь можно добавить публичные переменные окружения
    }
  }
})
