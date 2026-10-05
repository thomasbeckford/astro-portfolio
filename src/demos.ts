// Example sites for made-up businesses. They show trades what they'd get, and every page says it's an example.
// Phone numbers are from Ofcom's drama range (07700 900xxx), so they can never ring a real person.
// Photos are public domain / CC0, via Openverse:
//   roof-hero: "Roofers" (Wikimedia, 50631209332) · roof-slate, roof-detail: rawpixel / Wikimedia "Takskifer"
//   elec-*: StockSnap QJ55PI34SY, 3A5FXM89OG, 5OFPE51CY7
//   garden-hero: "Lawns, Manor Gardens, Bexhill" (Wikimedia) · garden-path, garden-lawn: Wikimedia Thuya Garden, StockSnap SJKYD4OJQB
import type { ImageMetadata } from 'astro'
import roofHero from '@/assets/demos/roof-hero.jpg'
import roofSlate from '@/assets/demos/roof-slate.jpg'
import roofDetail from '@/assets/demos/roof-detail.jpg'
import elecHero from '@/assets/demos/elec-hero.jpg'
import elecSocket from '@/assets/demos/elec-socket.jpg'
import elecBoard from '@/assets/demos/elec-board.jpg'
import gardenHero from '@/assets/demos/garden-hero.jpg'
import gardenPath from '@/assets/demos/garden-path.jpg'
import gardenLawn from '@/assets/demos/garden-lawn.jpg'

// Each demo gets its own look, so prospects see range, not one template in three colours.
export interface Theme {
  font: string // display font for headings
  bg: string
  surface: string // cards, alternate sections
  ink: string
  radius: string
  btnRadius: string // buttons, separate from cards: square cards can still have soft buttons
  caps: boolean // uppercase headings
  hero: 'overlay' | 'split' | 'stacked'
}

export interface Demo {
  slug: string
  trade: string
  name: string
  area: string
  phone: string
  accent: string
  accentInk: string
  headline: string
  intro: string // {area} is swapped for the area, so personalised previews still read right
  ticks: string[]
  hero: ImageMetadata
  heroAlt: string
  services: [string, string][]
  gallery: [ImageMetadata, string][]
  areas: string[]
  reviews: [string, string][]
  pitch: string
  theme: Theme
}

export const demos: Demo[] = [
  {
    slug: 'roofer',
    trade: 'Roofer',
    name: 'Kestrel Roofing',
    area: 'Bromley & South East London',
    phone: '07700 900412',
    accent: '#dc2626',
    accentInk: '#ffffff',
    headline: 'Roof leaking? We’ll fix it properly, first time.',
    intro: 'Family-run roofers covering {area}. Repairs, re-roofs and flat roofs, with a written guarantee on every job.',
    ticks: ['Free, no-obligation quotes', 'Fully insured', '10-year guarantee on new roofs'],
    hero: roofHero,
    heroAlt: 'Two roofers working on the ridge of a house',
    services: [
      ['Roof repairs', 'Slipped tiles, leaks and storm damage, found and fixed.'],
      ['Re-roofing', 'Complete new roofs in slate or tile, with old materials taken away.'],
      ['Flat roofs', 'GRP fibreglass and felt for extensions, garages and dormers.'],
      ['Chimneys', 'Repointing, flashing and leadwork so water stays out.'],
      ['Gutters & fascias', 'Cleared, repaired or replaced in uPVC.'],
      ['Emergency call-outs', 'Same-day help when the weather won’t wait.'],
    ],
    gallery: [
      [roofSlate, 'Natural slate roof, fully re-laid'],
      [roofDetail, 'Close-up of new slate courses'],
      [roofHero, 'Ridge repairs on a semi-detached house'],
    ],
    areas: ['Bromley', 'Beckenham', 'Orpington', 'Chislehurst', 'Sidcup', 'Eltham', 'Petts Wood', 'West Wickham'],
    reviews: [
      ['Came out the same day after the storm, sorted the leak and sent photos of what they’d done. Couldn’t ask for more.', 'Sarah, Beckenham'],
      ['Fair price for a full re-roof and the site was left spotless every evening.', 'Dave, Orpington'],
      ['Clear quote, turned up when they said they would. Would use again.', 'Priya, Chislehurst'],
    ],
    pitch: 'Tell us what’s going on with your roof. A photo helps, and we’ll come back with a price.',
    theme: { font: "'Oswald Variable'", bg: '#15171b', surface: '#1f2328', ink: '#f3f1ec', radius: '0px', btnRadius: '0.5rem', caps: true, hero: 'overlay' },
  },
  {
    slug: 'electrician',
    trade: 'Electrician',
    name: 'Brightwire Electrical',
    area: 'Croydon & Sutton',
    phone: '07700 900286',
    accent: '#facc15',
    accentInk: '#111111',
    headline: 'Safe, tidy electrical work. Done on time.',
    intro: 'Domestic electrician covering {area} and nearby. Rewires, fuse boxes, EV chargers and safety certificates, all signed off and certified.',
    ticks: ['Part P certified', 'All work guaranteed', 'Clean and tidy, every job'],
    hero: elecHero,
    heroAlt: 'Electrician wiring a new consumer unit',
    services: [
      ['Fuse box upgrades', 'Old fuse boards swapped for modern, safer consumer units.'],
      ['Rewires', 'Full and partial rewires, with as little mess as possible.'],
      ['EICR certificates', 'Electrical safety checks for landlords and home buyers.'],
      ['EV chargers', 'Home car chargers fitted and registered.'],
      ['Lighting & sockets', 'Extra sockets, outdoor lights, downlights and more.'],
      ['Fault finding', 'Tripping switches and dead circuits tracked down fast.'],
    ],
    gallery: [
      [elecBoard, 'New consumer unit installed'],
      [elecSocket, 'Sockets added in a kitchen refit'],
      [elecHero, 'Circuit testing before sign-off'],
    ],
    areas: ['Croydon', 'Sutton', 'Purley', 'Coulsdon', 'Wallington', 'Carshalton', 'Thornton Heath', 'Cheam'],
    reviews: [
      ['Replaced our old fuse box in a day and explained everything clearly. Very professional.', 'Mark, Purley'],
      ['Got our EICR done quickly for a new tenancy. Certificate came through the same evening.', 'Hannah, Sutton'],
      ['Found a fault two others couldn’t. Reasonable price too.', 'Tom, Wallington'],
    ],
    pitch: 'Tell us what you need doing and roughly where you are. We’ll come back with a fixed price.',
    theme: { font: "'Space Grotesk Variable'", bg: '#ffffff', surface: '#f3f4f6', ink: '#0f0f10', radius: '0.75rem', btnRadius: '0.875rem', caps: false, hero: 'split' },
  },
  {
    slug: 'landscaper',
    trade: 'Landscaper',
    name: 'Fernhill Gardens',
    area: 'Guildford & Surrey',
    phone: '07700 900537',
    accent: '#4d7c0f',
    accentInk: '#ffffff',
    headline: 'Gardens you’ll actually want to spend time in.',
    intro: 'Garden design and landscaping across {area}. Patios, lawns, fencing and planting, from one-day jobs to full makeovers.',
    ticks: ['Free design visit', 'Fully insured', 'Over 15 years in Surrey'],
    hero: gardenHero,
    heroAlt: 'A landscaped garden with a striped lawn and stone steps',
    services: [
      ['Garden design', 'A plan drawn up around how you want to use the space.'],
      ['Patios & paving', 'Porcelain, sandstone and block paving, laid to last.'],
      ['Turf & lawns', 'New lawns laid, tired ones brought back to life.'],
      ['Fencing', 'Panels, featheredge and gates, put up straight and solid.'],
      ['Decking', 'Hardwood and composite decks, built to fit.'],
      ['Planting', 'Borders and hedges chosen to suit your soil and light.'],
    ],
    gallery: [
      [gardenPath, 'Stepping-stone path through new planting'],
      [gardenLawn, 'Fresh turf and border edging'],
      [gardenHero, 'Formal lawn and stone steps'],
    ],
    areas: ['Guildford', 'Woking', 'Godalming', 'Cranleigh', 'Farnham', 'Dorking', 'Leatherhead', 'Haslemere'],
    reviews: [
      ['They turned a muddy back garden into somewhere we eat every evening. Brilliant team.', 'Claire, Godalming'],
      ['Patio was finished a day early and they took all the waste away.', 'James, Woking'],
      ['Helpful design ideas without any pressure. Lovely result.', 'Ann, Cranleigh'],
    ],
    pitch: 'Tell us a bit about your garden and what you’d like. Photos help, and the first visit is free.',
    theme: { font: "'Fraunces Variable'", bg: '#f7f4ec', surface: '#ece6d6', ink: '#23301d', radius: '1.75rem', btnRadius: '999px', caps: false, hero: 'stacked' },
  },
]
