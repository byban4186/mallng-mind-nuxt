import * as emotionRepo from '~~/server/repositories/emotion.repo'

/**
 * 검색엔진에 색인시킬 것은 감정 상세뿐이다.
 * /discover/* 는 사용자 입력이 개입하므로 넣지 않는다.
 */
export default defineEventHandler(async (event) => {
  setResponseHeader(event, 'Content-Type', 'application/xml')

  const slugs = await emotionRepo.listPublishedSlugs()
  const base = getRequestURL(event).origin

  const urls = slugs
    .map(slug => `  <url><loc>${base}/emotion/${slug}</loc></url>`)
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${base}/</loc></url>
  <url><loc>${base}/emotion</loc></url>
  <url><loc>${base}/about</loc></url>
${urls}
</urlset>`
})
