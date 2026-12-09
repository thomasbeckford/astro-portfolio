// Facts about Thomas and the offer. The page, the JSON-LD and /llms.txt all read from here, so they never disagree.

export const site = {
  name: 'Thomas Beckford',
  role: 'Web and app developer',
  url: 'https://tebeck.dev',
  email: 'tebeckford@gmail.com',
  linkedin: 'https://www.linkedin.com/in/thomas-beckford-07520775/',
  github: 'https://github.com/thomasbeckford',
  // Google Business Profile, by its Knowledge Graph id (the share.google link is only a redirect).
  gbp: 'https://www.google.com/search?kgmid=/g/11z_lwyx_k',
  turnaround: 'about a week',
  years: '10+',
  phone: '+44 7917 628713',
}

// Real, live sites (the home's #work player and tabs show them).
export const liveWork = [
  { href: 'https://www.estancialajosefina.com/en', name: 'Estancia La Josefina', sub: 'Live client site · Lodge in Patagonia · Payload CMS', src: '/work/josefina-scroll' },
  { href: 'https://arquerosya.com.ar/', name: 'ArquerosYa', sub: 'Co-founder · Hire a goalkeeper, Argentina', src: '/work/arquerosya-scroll' },
  { href: 'https://soymenu.com.ar/', name: 'SoyMenu', sub: 'My own business since 2019 · QR menus, 40+ paying restaurants, Argentina', src: '/work/soymenu-scroll' },
]

export const whatsapp = (text: string) => `https://wa.me/${site.phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`

// Hosting is on Thomas, for every site. The domain he buys too, registered in the client's name, and they pay him back at cost.
// 🤔 Host on a plan that allows commercial use (Vercel Hobby doesn't).
// One-off add-on: a Payload CMS panel so the client edits words, photos and prices; Thomas keeps design and structure.
// 🤔 Payload needs a server and a database: check it still fits free hosting before selling it.

// Enquiry alerts: the n8n flow tebeck.dev runs on itself (tap → Telegram ping + Sheet row, 9:00 reminder after 3 days).
// 🤔 One-off because it runs on my shared n8n (Railway, ~US$5–10 a month in all, plan unchecked), not one server each.

// What the home's "What I do" lists. JSON-LD makesOffer and /llms.txt read it too.
export const offer = [
  { name: 'Websites', text: 'A fast, clear site for your business, designed and written with you. Fixed price, agreed before I start, and you only pay once you’re happy with it.' },
  { name: 'A site you can update yourself', text: 'You log in, change a price, a photo or a paragraph, and press publish. No developer in between and no monthly fee for edits. In more than one language if you need it.', note: 'Built on Payload, an open-source editing panel. Estancia La Josefina runs on it.' },
  { name: 'iOS and Android apps', text: 'One app for both stores, built with React Native. I take it from the first screen to the App Store and Google Play, and keep it updated after. ArquerosYa is one of mine.' },
  { name: 'Web apps and products', text: 'Bookings, payments, logins, dashboards and the backend behind them. The same work I do for my own products, for yours.' },
]

// The home's questions, its FAQPage JSON-LD and /llms.txt. Only what the home already promises: no hosting or care-plan terms.
export const faqs = [
  ['How much does it cost?', 'Each website gets a fixed price, agreed before I start. No deposit: you pay once you’re happy with it. Apps and web apps are quoted per project.'],
  ['How long does it take?', `Usually ${site.turnaround} from your first message to a working site you can open on your phone. Nothing goes live until you say yes.`],
  ['Who owns the website?', 'You do. The domain is registered in your name, not mine.'],
  ['Can I change the website myself?', 'Yes, with an editing panel built on Payload CMS: you log in, change words, photos and prices, and press publish. No code and no monthly fee for edits. Already on Sanity, Contentstack or WordPress? I work with those too.'],
  ['I already have a website. Can you redo it?', 'Yes. I rebuild it and move your web address across, so you keep your domain and email.'],
  ['What do you build with?', 'Whatever fits the job. Astro for sites that are mostly words and photos, so they load fast on a phone. Next.js or TanStack Start with Postgres and Stripe when it needs bookings, payments or logins. React Native for iOS and Android apps. No Wix or WordPress page builders.'],
  ['Do you use AI?', 'Yes. Claude Code, Codex and the like, for repetitive coding, like a builder uses a power drill. I decide what gets built, check every line and test it on real phones. I also build AI features for clients: chatbots, automation, agentic tools.'],
  ['Where are you based?', 'London. I work with clients across the UK and further afield, all remotely.'],
]
