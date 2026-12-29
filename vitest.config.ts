import { fileURLToPath } from 'node:url'
import { defineVitestProject } from '@nuxt/test-utils/config'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        // 순수 로직 — Nuxt 런타임 없이 빠르게 돈다.
        // shared/utils 와 server/services 가 여기 들어온다
        resolve: {
          // 이 프로젝트는 Nuxt 밖에서 돌기 때문에 #shared 별칭을 직접 풀어줘야 한다
          alias: {
            '#shared': fileURLToPath(new URL('./shared', import.meta.url)),
          },
        },
        test: {
          name: 'unit',
          include: ['test/unit/**/*.test.ts'],
          environment: 'node',
        },
      },
      // 컴포넌트·컴포저블 — Nuxt 런타임이 필요하다
      await defineVitestProject({
        test: {
          name: 'nuxt',
          include: ['test/nuxt/**/*.test.ts'],
          environment: 'nuxt',
        },
      }),
    ],
  },
})
