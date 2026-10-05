import { site } from '@/site'

// Everyone welcome, AI crawlers included: being found by ChatGPT & co. is part of the pitch.
// /examples/ pages carry their own noindex, so they stay crawlable (Google must see the tag).
export const GET = () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`)
