export const site = {
  name: "Rivas Roofing",
  shortName: "Rivas Roofing",
  phone: "(432) 889-8288",
  phoneHref: "tel:+14328898288",
  email: "info@rivasroofingtx.com", // placeholder — confirm with client
  address: "Big Spring, TX",
  mapsHref: "https://maps.google.com/?q=Big+Spring,+TX",
  hours: "Call or text anytime for a free quote",
  tagline: "Christian Rivas's crew — free complimentary roof quotes across West Texas.",
  serving: "Roof repair, replacement & storm damage across Big Spring & West Texas",
  city: "Big Spring",
  region: "West Texas",
  license: "", // not provided — confirm with client

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Call or Text for a Free Quote",
  },

  // ── Header strip ─────────────────────────────────────────────────────
  headerTag: "Big Spring's roofing crew — call or text for a free quote",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Rivas Roofing is Christian Rivas's crew for roof repair, full replacement and storm damage work — residential and commercial roofing done right, across Big Spring and the surrounding West Texas communities.",
  footerVisitLine: "Free complimentary quotes, call or text anytime",
  footerAreaSuffix: "and surrounding West Texas communities.",

  // ── CTA band ──────────────────────────────────────────────────────────
  ctaHeading: "Got a roof problem?",
  ctaHeadingAccent: "Let's get you a free quote.",
  ctaSub:
    "Call or text Christian directly — we'll take a look, walk you through what's going on, and give you a clear price before any work starts.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Rivas Roofing. What can we help you with?",
    quick: [
      { key: "quote", label: "🏠 Free roof quote" },
      { key: "repair", label: "🔧 Roof repair" },
      { key: "storm", label: "⛈️ Storm damage" },
      { key: "visit", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Free roof quote",
      repair: "Roof repair",
      storm: "Storm damage",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's going on with the roof — a leak, missing shingles, storm damage, or something else?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Rivas Roofing | Roof Repair & Replacement in Big Spring, TX",
      description:
        "Rivas Roofing is Big Spring, TX's roofing crew: repairs, full replacements and storm damage work, residential and commercial. Free complimentary quotes — call or text (432) 889-8288.",
      keywords: [
        "roofer Big Spring TX",
        "roof repair Big Spring",
        "roof replacement West Texas",
        "storm damage roofing Big Spring",
        "shingle roof repair Big Spring TX",
        "roofing contractor Big Spring",
        "residential roofing West Texas",
        "commercial roofing Big Spring TX",
      ],
    },
    services: {
      title: "Services | Rivas Roofing — Big Spring, TX",
      description:
        "Roof repair, full roof replacement, storm damage restoration and commercial roofing — Rivas Roofing in Big Spring, TX. Call or text (432) 889-8288 for a free quote.",
    },
    about: {
      title: "About | Rivas Roofing — Big Spring, TX's Roofing Crew",
      description:
        "Rivas Roofing is Christian Rivas's roofing crew serving Big Spring and West Texas — honest quotes, quality materials, and a clean job site every time.",
    },
    contact: {
      title: "Contact | Rivas Roofing — Big Spring, TX",
      description:
        "Call or text (432) 889-8288 for a free complimentary roofing quote in Big Spring, TX and surrounding West Texas communities.",
    },
    gallery: {
      title: "Gallery | Rivas Roofing — Big Spring, TX",
      description:
        "A look at recent roof repair, replacement and storm damage jobs completed by Rivas Roofing in Big Spring, TX.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Big+Spring,+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Roof Repair",
  "Full Roof Replacement",
  "Storm Damage",
  "Commercial Roofing",
  "Roof Inspection",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Free Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Roof Repair", icon: "wrench" },
  { label: "Full Replacement", icon: "showerhead" },
  { label: "Storm Damage", icon: "gauge" },
  { label: "Free Quotes", icon: "droplets" },
];

// "Tired of…" pain points
export const painPoints = [
  "Roofers who never call you back with a quote",
  "A price that jumps once the work has already started",
  "Missed shingles and sloppy tear-off left in the yard",
  "Waiting weeks after a storm for someone to show up",
  "Getting talked into work your roof doesn't actually need",
  "A crew that disappears halfway through the job",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Roofing Done Right",
    desc: "Repairs and full replacements handled by a crew that does this every day — tear-off, felt, shingles, all to spec.",
  },
  {
    icon: "handshake",
    title: "Free, Honest Quotes",
    desc: "Christian walks the roof with you and gives you a real number — no pressure, no upsell on work you don't need.",
  },
  {
    icon: "store",
    title: "Storm Damage Experience",
    desc: "Hail and wind damage assessed and documented right, so you know exactly what you're dealing with.",
  },
  {
    icon: "warehouse",
    title: "Local West Texas Crew",
    desc: "Big Spring based, not a storm-chaser from out of state. Call the same number next year and we'll still answer.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "A free, no-pressure roof inspection and quote",
  "Clear pricing before any work begins",
  "Quality shingles and materials, installed to spec",
  "A clean job site — tear-off hauled away, not left behind",
  "Residential and commercial roofing, done right",
];

// Trust strip
export const trustBadges = [
  "Free Quotes",
  "Storm Damage Experts",
  "Residential & Commercial",
  "Quality Materials",
  "Local West Texas Crew",
  "Call or Text Anytime",
];

// What We Do (image cards)
export const services = [
  {
    title: "Roof Repair",
    desc: "Leaks, missing shingles and storm-damaged sections fixed fast — diagnosed right and repaired to last, not just patched.",
    img: "/images/shingle-damage-detail.jpg",
  },
  {
    title: "Full Roof Replacement",
    desc: "Complete tear-off and reroof with quality shingles and synthetic underlayment, installed to manufacturer spec.",
    img: "/images/roof-tearoff-materials.jpg",
  },
  {
    title: "Storm Damage Restoration",
    desc: "Hail and wind damage assessed, documented and repaired — we'll help you understand what happened and what it takes to fix it.",
    img: "/images/roof-detail.jpg",
  },
  {
    title: "Shingle Roofing",
    desc: "Asphalt shingle roofs installed and repaired with brands like GAF Oakridge — durable, weather-ready, built for West Texas.",
    img: "/images/roof-crew-aerial.jpg",
  },
  {
    title: "Roof Inspections",
    desc: "A thorough walk of the roof before you buy, sell or file an insurance claim — an honest read on real condition.",
    img: "/images/roof-framing-crew.jpg",
  },
  {
    title: "Commercial Roofing",
    desc: "Flat and low-slope commercial roofs repaired and replaced with minimal disruption to your business.",
    img: "/images/roof-tearoff-materials.jpg",
  },
];

export const reasons = [
  {
    title: "A Crew That Shows Up",
    desc: "Christian and his crew do what they say they'll do, when they say they'll do it — no ghosting after the quote.",
  },
  {
    title: "Free, Upfront Pricing",
    desc: "You'll know the price before we start. No surprise numbers once the tear-off has already begun.",
  },
  {
    title: "Quality Materials",
    desc: "Name-brand shingles and synthetic underlayment installed to spec — built to hold up to West Texas weather.",
  },
  {
    title: "Local, Not a Storm-Chaser",
    desc: "Based in Big Spring — the same crew you can call next year if anything ever needs a second look.",
  },
];

export const steps = [
  {
    title: "Call or Text",
    desc: "Tell us what's going on — a leak, missing shingles, or storm damage. Photos help but aren't required.",
  },
  {
    title: "Free Roof Inspection",
    desc: "Christian walks the roof in person and gives you a straight read on what's actually needed.",
  },
  {
    title: "Clear, Free Quote",
    desc: "One number, explained plainly — repair or full replacement, your call, no pressure either way.",
  },
  {
    title: "The Work Gets Done",
    desc: "Tear-off, felt, shingles — installed to spec, with the job site cleaned up when we're done.",
  },
  {
    title: "Final Walk-Through",
    desc: "We walk the finished roof with you before we call it done. That's the whole point.",
  },
];

// placeholders — swap for real reviews before launch
export const testimonials = [
  {
    name: "Big Spring Homeowner",
    area: "Big Spring, TX",
    text: "Christian came out fast after a hail storm, walked the whole roof with me, and gave me a straight quote. No pressure, no upsell — just did what he said.",
  },
  {
    name: "West Texas Homeowner",
    area: "Big Spring, TX",
    text: "Had a leak that two other guys couldn't find. Rivas Roofing found it, fixed it right, and the price matched the quote.",
  },
  {
    name: "Coahoma Homeowner",
    area: "Coahoma, TX",
    text: "Full reroof, done clean, crew hauled off every bit of the old shingles. Would call them again without thinking twice.",
  },
];

export const areas = [
  "Big Spring",
  "Coahoma",
  "Forsan",
  "Sand Springs",
  "Knott",
  "Vealmoor",
  "Ackerly",
  "Stanton",
  "Midland",
  "Odessa",
  "Colorado City",
  "Lamesa",
];

export const faqs = [
  {
    q: "Do you offer free quotes?",
    a: "Yes — call or text (432) 889-8288 and Christian will walk the roof with you and give you a free, no-pressure quote.",
  },
  {
    q: "Do you handle storm damage and insurance claims?",
    a: "We do. We'll assess and document hail or wind damage so you have a clear picture to bring to your insurance company.",
  },
  {
    q: "Do you do roof repairs, or only full replacements?",
    a: "Both. If a repair gets the job done right, we'll tell you — we don't push a full replacement when it isn't needed.",
  },
  {
    q: "What areas do you serve?",
    a: "Big Spring and the surrounding West Texas communities — Coahoma, Forsan, Sand Springs, Stanton and more. Call to confirm your area.",
  },
  {
    q: "What kind of shingles do you install?",
    a: "Quality name-brand shingles like GAF Oakridge with synthetic underlayment, installed to manufacturer spec for durability in West Texas weather.",
  },
  {
    q: "Do you clean up after the job?",
    a: "Always. Tear-off and old materials are hauled away — we don't leave a job site looking worse than we found it.",
  },
  {
    q: "How fast can you get someone out?",
    a: "Call or text and we'll get back to you quickly to schedule a free inspection — especially after a storm.",
  },
  {
    q: "Do you work on commercial roofs?",
    a: "Yes, flat and low-slope commercial roofing in addition to residential work.",
  },
];

export const gallery = [
  { img: "/images/roof-crew-aerial.jpg", title: "Reroof in progress, Big Spring" },
  { img: "/images/roof-detail.jpg", title: "Clean shingle line, ridge to eave" },
  { img: "/images/roof-tearoff-materials.jpg", title: "Tear-off, felt & materials staged" },
  { img: "/images/roof-framing-crew.jpg", title: "The crew on the job" },
  { img: "/images/shingle-damage-detail.jpg", title: "Storm damage, up close" },
];
