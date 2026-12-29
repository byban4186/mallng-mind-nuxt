/**
 * CMS 접근 제어. `definePageMeta({ middleware: 'admin-auth' })` 로 붙인다.
 *
 * TODO: 인증 방식 미정. 운영자가 소수(말랑한 마음 내부)이므로
 * 세션 쿠키 + 서버 라우트 검증이면 충분하다. 클라이언트 미들웨어만으로는
 * 보호가 되지 않으므로 server/api/admin/* 에서도 반드시 다시 확인한다.
 */
export default defineNuxtRouteMiddleware(() => {
  // 서버 세션 확인 후 미인증이면 로그인으로 보낸다
})
