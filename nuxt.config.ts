// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/test-utils',
    '@nuxt/image',
  ],

  css: ['~/assets/css/main.css'],

  // 모바일 우선. 신체 그림과 9블록 상세가 모바일에서 성립하면 PC 는 여백 문제일 뿐이다
  app: {
    head: {
      htmlAttrs: { lang: 'ko' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },

  // docs/정보구조-화면설계.md 의 라우트 맵
  routeRules: {
    '/': { prerender: false },
    '/about': { prerender: true },

    // 검색엔진이 색인할 것은 감정 상세뿐이다
    '/emotion/**': { swr: 3600 },

    // 사용자 입력이 개입하는 경로는 색인하지 않는다.
    // @nuxtjs/robots 를 붙이면 `robots: false` 한 줄로 줄일 수 있다
    '/discover/**': { ssr: false, headers: { 'X-Robots-Tag': 'noindex' } },
    '/admin/**': { ssr: false, headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
  },

  runtimeConfig: {
    // 서버 전용. 클라이언트 번들에 절대 들어가면 안 된다
    anthropicApiKey: '',
    databaseUrl: '',
  },
})
