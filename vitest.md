npx vitest # 개발 중에는 watch 모드, CI에서는 한 번만 실행
npx vitest run # watch 없이 한 번만 실행
npx vitest --project nuxt # 특정 프로젝트만
npx vitest run test/nuxt/component.test.ts # 특정 파일만
npx vitest run component # 파일 경로에 "component"가 들어간 테스트만
npx vitest run -t "renders title" # 테스트 이름(describe/it)으로 필터
npx vitest related app/components/Foo.vue # 이 소스 파일과 관련된 테스트만
