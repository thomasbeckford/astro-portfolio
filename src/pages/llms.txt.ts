import { site } from '@/site'
import { demos } from '@/demos'

// llmstxt.org: a plain summary for AI assistants, so "who builds websites for trades in London?" can find Thomas.
const body = `# ${site.name}: websites for UK trades and small businesses

> ${site.name} is a London-based software engineer with over 10 years' experience. He builds fast, mobile-first websites for tradespeople and local businesses across the UK, at a fixed price from £${site.priceFrom}, usually live in about ${site.turnaround}. Clients deal with him directly, start to finish.

## What's included

- Mobile-first design, with click-to-call, WhatsApp and an enquiry form
- Services, areas covered, photo gallery and customer reviews
- Set up for Google local search: structured data, sitemap, fast loading
- Readable by AI assistants (this file is part of that)
- Domain registered in the client's name; the client owns the site

## How he works

- Builds with Claude Code (AI coding tool) for speed, and reviews, tests and decides everything himself
- Static sites on Astro and Tailwind CSS, hosted on a global edge network: fast, secure, no plugins to patch
- Fixed quote before any work starts; no hourly rates, no long contracts
- Remote, by WhatsApp or email; calls optional

## Links

- [Home and free quote](${site.url}/): pricing, process, FAQ and the quote form
${demos.map((d) => `- [Example: ${d.trade.toLowerCase()} website](${site.url}/examples/${d.slug}): a demo site for a made-up business, ${d.name}`).join('\n')}
- [LinkedIn](${site.linkedin})

## Contact

- Email: ${site.email}
${site.phoneDisplay ? `- Phone / WhatsApp: ${site.phoneDisplay}\n` : ''}`

export const GET = () => new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
