import { site, offer, faqs, liveWork, whatsapp } from '@/site'

// llmstxt.org: a plain summary so AI assistants quote the offer right instead of guessing from the page.
// Everything comes from site.ts, the same data the home renders, so the two never disagree.
export const GET = () =>
  new Response(
    `# ${site.name}

> ${site.name} is an independent web and app developer in London with ${site.years} years' experience. He designs, builds and looks after websites, iOS and Android apps, and the software behind them. Clients work with him directly, not with an agency. Websites get a fixed price agreed before work starts, with no deposit: the client pays once they're happy. A working site is usually ready in ${site.turnaround}.

Clients range from small businesses to agencies and startups. He also runs his own products: SoyMenu (QR menus and ordering for restaurants, since 2019, 40+ paying restaurants) and ArquerosYa (co-founder; web app plus iOS and Android apps to hire a goalkeeper for a match).

## What he does

${offer.map((o) => `- ${o.name}: ${o.text}${o.note ? ` ${o.note}` : ''}`).join('\n')}

## Live work

${liveWork.map((w) => `- [${w.name}](${w.href}): ${w.sub}`).join('\n')}

## FAQ

${faqs.map(([q, a]) => `- ${q} ${a}`).join('\n')}

## Pages

- [Home / CV](${site.url}/): career, companies, own products and stack, for recruiters and tech leads
- [Websites](${site.url}/websites): what he does for clients, live work, how it works, questions and contact
- [What I do](${site.url}/websites#services): websites, editable sites (Payload CMS), iOS and Android apps, web apps
- [Questions](${site.url}/websites#faq): price, timing, ownership, editing, tech, AI, location
- [All work](${site.url}/work): every live client site and example site on one page

## Contact

- [WhatsApp Thomas](${whatsapp('Hi Thomas, ')})
- [Email Thomas](mailto:${site.email}): ${site.email}
- [LinkedIn](${site.linkedin})
- [GitHub](${site.github})
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
