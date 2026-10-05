import { site } from '@/site'

// ponytail: one indexable page, so no sitemap integration. Add @astrojs/sitemap when there are more.
export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  )
