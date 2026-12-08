// =============================================================================
// ZERVA AI — SINGLE-SOURCE CONTENT CONFIG ("WHAT'S NEW" / CHAPTER II)
// Edit any URLs, #section-anchors, capabilities, or local assets/ screenshots
// below to update the What's New page (#whats-new) without touching HTML or JS.
// =============================================================================

window.ZERVA_CONTENT = {
  // Core Identity & Hero Copy
  projectName: 'Zerva AI',
  liveUrl: 'https://zerva-ai.pages.dev',
  eyebrow: 'Chapter II · Current Venture',
  statusBadge: 'Live Preview · zerva-ai.pages.dev',
  headlinePrefix: 'From pre-4G mobile ads to AI video creation with ',
  headlineHighlight: 'Zerva AI',
  headlineSuffix: '.',
  subcopy:
    'Built by the founding team behind m-AdCall, Zerva AI turns a single product photo or website link into creator-led video ads, product films, and full campaigns in 20+ languages—engineered with the same speed and user-first discipline we pioneered in 2012.',

  primaryCtaLabel: 'Explore Zerva AI',
  secondaryCtaLabel: 'See Live Workflows',

  // Hero Browser Preview Card -> Live Scaled Desktop <iframe> of zerva-ai.pages.dev
  // Optionally set screenshotUrl (e.g. 'assets/zerva-hero.png') as the crisp
  // visual poster displayed underneath while the live iframe loads or if blocked.
  heroPreview: {
    urlLabel: 'zerva-ai.pages.dev',
    statusText: 'LIVE',
    targetUrl: 'https://zerva-ai.pages.dev',
    screenshotUrl: '',
    fallbackTitle: 'Zerva AI Web Workspace',
    fallbackSubtitle: 'Interactive desktop preview streaming from zerva-ai.pages.dev'
  },

  // Section 02: Core Capabilities Grid (2x2)
  capabilitiesEyebrow: '02 · Core Capabilities',
  capabilitiesTitle: 'Built for modern video ads, localized to every creator & format.',
  capabilitiesIntro:
    'Extending our 2012 mobile engineering foundations—lightweight payloads, strict user consent, and predictable reliability—into a browser-native AI creative studio.',
  capabilities: [
    {
      index: '01 · CAPABILITY',
      tag: 'Zerva Agent',
      title: 'Natural-Language Campaign Planning',
      description:
        'Describe what you need in English or Hinglish. Zerva Agent selects the right tools, previews every asset and credit cost upfront, and executes only when you press Run.',
      highlightMetric: 'Free Planning · Pay-Per-Ad Studio'
    },
    {
      index: '02 · CAPABILITY',
      tag: '20 Ad Formats',
      title: 'One-Photo Video & UGC Production',
      description:
        'Turn a single product photo or website link into streamer reactions, podcast clips, luxury product films, 3D animations, and viral recreations in minutes.',
      highlightMetric: '10s & 15s HD · No Watermark'
    },
    {
      index: '03 · CAPABILITY',
      tag: '16 AI Creators',
      title: 'Castable AI Creators & Face Swap',
      description:
        'Present products in 20+ languages—including Hindi and Hinglish—using 16 fictional AI creators, or swap in your own face with explicit permission and automated quality checks.',
      highlightMetric: 'ASCI-Transparent · Built-in QA'
    },
    {
      index: '04 · CAPABILITY',
      tag: 'Brand Brain',
      title: 'Brand Brain & Multi-Channel Kits',
      description:
        'Save your logo, palette, voice, pricing, and banned words once. Generate matching Instagram carousels, marketplace packshots, and Meta ad copy in every aspect ratio.',
      highlightMetric: '9:16 · 4:5 · 1:1 · 16:9'
    }
  ],

  // Section 03: Section-by-Section Showcase of zerva-ai.pages.dev
  // Step 01 renders a clean Editorial Summary Card (since the Hero already streams
  // the live home preview). Steps 02-04 load either your local screenshotUrl or
  // the targetUrl #section-anchor inside the scaled desktop preview frame.
  workflowEyebrow: '03 · Live Product Walkthrough',
  workflowTitle: 'Section-by-Section Showcase',
  workflowSubtitle:
    'Review the core platform architecture in Step 01, or select sections 02–04 to inspect zerva-ai.pages.dev live.',
  workflowBadge: 'Section Explorer',
  defaultScreenshotUrl: '',
  workflowSteps: [
    {
      id: 'overview',
      index: '01',
      title: 'Platform Overview & Core Studio',
      summary:
        'A browser-native AI ad studio built in India that turns one product photo or website link into creator videos, product films, and multi-channel campaigns.',
      badge: '01 · OVERVIEW',
      ctaLabel: 'Open Zerva AI',
      ctaUrl: 'https://zerva-ai.pages.dev',
      highlights: [
        {
          label: 'Zerva Agent',
          title: 'Natural-Language Planning',
          detail: 'Converts plain-English or Hinglish briefs into transparent, step-by-step production plans.'
        },
        {
          label: '20 Ad Formats',
          title: 'One-Photo Video & UGC Synthesis',
          detail: 'Produces creator reels, product ASMR, luxury films, and animated formats from a single image.'
        },
        {
          label: 'Brand Brain',
          title: 'Persistent Identity & Multi-Ratio Export',
          detail: 'Enforces brand colors, voice, and label quality checks across 9:16, 4:5, 1:1, and 16:9 outputs.'
        },
        {
          label: 'Pay-Per-Ad Studio',
          title: 'Zero Subscriptions',
          detail: 'Instant web studio at zerva-ai.pages.dev with free starter credits and per-asset pricing.'
        }
      ]
    },
    {
      id: 'features',
      index: '02',
      title: 'Zerva Agent & Brand Brain',
      summary:
        'Conversational campaign planning paired with saved brand rules, automated packaging/artefact quality checks, and transparent credit previews.',
      badge: 'Section 02 · Zerva Agent & Brand Brain',
      targetUrl: 'https://zerva-ai.pages.dev#features',
      screenshotUrl: ''
    },
    {
      id: 'workflow',
      index: '03',
      title: '20 Ad Formats & 16 AI Creators',
      summary:
        'From street interviews and unboxings to blockbuster recreations and character swaps—localized in 20+ languages with burned-in captions and AI voiceovers.',
      badge: 'Section 03 · Formats & AI Creators',
      targetUrl: 'https://zerva-ai.pages.dev#workflow',
      screenshotUrl: ''
    },
    {
      id: 'access',
      index: '04',
      title: 'One-Click Campaigns & Pay-Per-Ad Access',
      summary:
        'Paste a website URL to generate a complete launch kit, test 5 ad variations, or request 48-hour done-for-you ad packs live at zerva-ai.pages.dev.',
      badge: 'Section 04 · Live Campaigns & Pricing',
      targetUrl: 'https://zerva-ai.pages.dev#contact',
      screenshotUrl: ''
    }
  ],

  // Section 04: Engineering Continuity (2012 -> Today)
  continuityEyebrow: '04 · Engineering Continuity',
  continuityTitle: 'Same Founding DNA, New Frontier',
  continuityIntro:
    'Shipping HD video ad experiences across millions of 2G EDGE handsets taught us how to engineer under tight constraints. Those exact instincts shape Zerva AI today.',
  continuityComparison: {
    legacyTitle: 'm-AdCall (2012–2015)',
    legacySubtitle: 'Pre-4G Mobile Video & Reward Pioneer · Indore',
    legacyPoints: [
      'Engineered full-screen HD ad delivery across congested 2G EDGE networks on Android, Symbian, BlackBerry & Java.',
      'Scaled organically to 7.6M+ engaged users (1M+ active) and 100M+ HD ads served without institutional dilution.',
      'Built strict 3–5 ads/day permission-first frequency capping and instant talktime/reward settlement.',
      'Partnered with Tata DoCoMo, MTS India, Idea, Micromax & 30+ national advertisers; won IAMAI 2015 Startup of the Year.'
    ],
    currentTitle: 'Zerva AI (Today)',
    currentSubtitle: 'Chapter II · Applied AI Video Studio · Indore & Global',
    currentPoints: [
      'Channels the same obsession with speed, compact web payloads, and accessibility into browser-native AI video and ad production.',
      'Built around transparent user control—free Zerva Agent planning, explicit credit previews, automated label quality checks, and ASCI-aligned AI creator disclosure.',
      'Replaces multi-week studio shoots and costly retainers with minutes-fast, pay-per-ad creation from a single product photo.',
      'Live at zerva-ai.pages.dev for D2C brands, sellers, agencies, and collaborators across India and worldwide.'
    ]
  },

  // Section 05: Partner, Investor & Early-Access Closing Strip
  closingEyebrow: '05 · Next Step · Live Product & Collaborations',
  closingTitle: 'Experience Zerva AI or connect with the founders.',
  closingCopy:
    'Try the live Zerva AI web experience directly, or reach out regarding strategic partnerships, enterprise pilots, and engineering collaborations.',
  closingPrimaryCta: 'Visit zerva-ai.pages.dev',
  closingSecondaryCta: 'Contact Founding Team'
};
