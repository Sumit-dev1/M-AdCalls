import type { LaneKey, ProductLaneData, TouchpointCardGroup } from './types';

export const EXPLAINER_VIDEO = {
  title: 'Get mobile. Get ahead.',
  subtitle:
    'Original 2014–2015 product film demonstrating permission-based pre-call HD video delivery, subscriber profiling, and instant talktime rewards across Tata DoCoMo, Idea, and MTS.',
  embedUrl: 'https://www.youtube.com/embed/aqWhvwUXo1k?wmode=transparent',
  watchUrl: 'https://www.youtube.com/watch?v=aqWhvwUXo1k',
  pillars: [
    { label: 'Opt-In Subscriber Base', detail: 'Consented callers across legacy carriers' },
    { label: 'Handset Profiling', detail: 'Geo, age, device & affinity targeting' },
    { label: 'Consensual Mindshare', detail: 'Voluntary pre-call & pre-app attention' },
    { label: 'Instant Settlement', detail: 'Real-time talktime, VAS & coupons' },
  ],
};

export const TOUCHPOINT_CARDS: TouchpointCardGroup[] = [
  {
    title: 'Voice & Calling',
    icon: 'phone-call',
    accentClass: 'border-t-cobalt',
    iconBgClass: 'bg-[#E4F4F8]',
    pills: ['Outgoing Voice Calls', 'Caller Ringback Tones (CRBT)', 'IVR', 'Customer Care'],
  },
  {
    title: 'Carrier & Utility',
    icon: 'radio',
    accentClass: 'border-t-tangerine',
    iconBgClass: 'bg-[#E4F4F8]',
    pills: ['SMS', 'USSD', 'Prepaid Balance Inquiries'],
  },
  {
    title: 'Apps & Content',
    icon: 'smartphone',
    accentClass: 'border-t-limePulse',
    iconBgClass: 'bg-[#E2F7EE]',
    pills: ['App Launches', 'Games', 'Content Downloads', 'Mobile Browsing'],
  },
];

export const LANES: Record<LaneKey, ProductLaneData> = {
  precall: {
    key: 'precall',
    tabTitle: 'MAd-PreCall',
    tabSub: '7-step flow · Pre-call HD video',
    tag: 'Flagship Format · 7-Step Flow',
    title: 'MAd-PreCall',
    desc: 'When an opted-in user dials a number, the platform prompts them to watch a short video ad before the call connects. Upon viewing, reward points or free talktime (such as 1 minute free for a 30-second ad) are credited immediately, followed by a post-call interactive brand landing page.',
    bullets: [
      'Frequency capped at 3–5 ads per day to avoid caller intrusion',
      'Supports instant rewards like 1 min free talktime for a 30-sec ad or reward points',
      'Plays full-screen HD video smoothly across Android, Symbian, BlackBerry & Java—even on 2G',
    ],
    brands: [
      { label: 'HTC One (67% Recall)', cid: 'htc' },
      { label: 'Star Gold Bol Bachchan', cid: 'bol-bachchan' },
      { label: 'Google GOSF (70k+ Views)', cid: 'gosf' },
      { label: 'Fastrack Explorer', cid: 'fastrack' },
      { label: 'Star Movies FF6', cid: 'ff6' },
      { label: 'Sony Pix RoboCop', cid: 'robocop' },
    ],
    flowTitle: 'MAd-PreCall — 7-Step Interactive Flow',
    stepItems: [
      { title: 'Dial Any Number', detail: 'Opted-in subscriber opens their mobile dialer and dials an outgoing number as usual.' },
      { title: 'Opt-In Prompt', detail: 'Before the call connects, a clean bottom sheet offers rewards for watching a short HD ad.' },
      { title: 'HD Video Ad (2G Ready)', detail: 'Consented commercial streams full-screen smoothly even on congested 2G networks, with a 10s Skip control.' },
      { title: 'Reward Credited', detail: 'Instant +25 Reward Points or free talktime (e.g., 1 min for a 30s ad) credit straight into wallet.' },
      { title: 'Call Connects', detail: 'Voice call connects immediately with crisp caller UI, live timer, and full call controls.' },
      { title: 'Call Ends', detail: 'Brief post-call toast banner confirms the earned points are safely added to the wallet.' },
      { title: 'Post-Call Brand Page (CPVV)', detail: 'Interactive mini landing page invites the caller to explore the offer or tap Claim / Book Now.' },
    ],
  },
  preapp: {
    key: 'preapp',
    tabTitle: 'MAd-PreApp / m-Ad App Touch',
    tabSub: '5-step flow · Ad-layered apps',
    tag: 'Leisure-Moment Format · 5-Step Flow',
    title: 'MAd-PreApp / m-Ad App Touch',
    desc: 'Users select which apps, games, or social widgets to "ad-layer." Opening a chosen app triggers a full-screen video or display ad, crediting reward points before the app launches seamlessly.',
    bullets: [
      'Consumers opt in and choose exactly which apps, games, or social widgets carry ads',
      'Triggers a crisp full-screen video or display ad right when a chosen app opens',
      'Credits reward points immediately before handing control back to the launched app',
    ],
    brands: [
      { label: 'KFC Fab 5 / Rice Bowl', cid: 'kfc' },
      { label: 'Reliance Trends', cid: 'trends' },
      { label: 'Goibibo App Install', cid: 'goibibo' },
    ],
    flowTitle: 'MAd-PreApp — 5-Step Interactive Flow',
    stepItems: [
      { title: 'Tap Chosen App/Game', detail: 'User taps a favorite game, travel, or utility app they consented to ad-layer on their home screen.' },
      { title: 'Pre-App Opt-In', detail: 'Clean consent card invites a 15s HD brand ad view to unlock rewards before launching.' },
      { title: 'Full-Screen Pre-App Ad', detail: 'High-impact video ad plays cleanly with mute control and live countdown timer.' },
      { title: 'Instant Reward Drop', detail: 'Bonus reward points or brand discount voucher drops immediately into the user’s wallet.' },
      { title: 'App Launches Seamlessly', detail: 'Selected app opens smoothly for immediate use topped with a subtle reward confirmation pill.' },
    ],
  },
  inapp: {
    key: 'inapp',
    tabTitle: 'm-AdCall App, MAd-InApp & Hub',
    tabSub: 'Wallet & System Architecture · GET & MAD',
    tag: 'App & Hub Ecosystem · 4-Step Flow',
    title: 'm-AdCall App, MAd-InApp & Architecture',
    desc: 'Standalone mobile application (co-branded as GET on Tata DoCoMo and MAD on Micromax), in-app ad inventory (MAd-InApp), and reward redemption hub for consumers to track and redeem earned benefits.',
    bullets: [
      'Standalone mobile consumer hub to track wallet balance and redeem earned talktime, VAS & gifts',
      'MAd-InApp inventory natively integrated inside partner experiences (e.g., Tata DoCoMo GET & Micromax)',
      'Paired with Ad & Reward Architecture modeling CPV, CPVV, CPC & Rewards settlement',
    ],
    appBadges: [
      { name: 'GET (Tata DoCoMo)', icon: '/assets/logos/get-app.png' },
      { name: 'MAD (Micromax)', icon: '/assets/logos/mad-app.png' },
    ],
    brands: [
      { label: 'YRF Films Mardaani', cid: 'yrf' },
      { label: 'MWC 2015 Exhibition', cid: 'mwc' },
      { label: 'Goibibo App Drive', cid: 'goibibo' },
    ],
    flowTitle: 'm-AdCall App & Architecture — 4-Step Ecosystem',
    stepItems: [
      { title: 'Daily Rewards Hub (m-AdCall App)', detail: 'Dashboard displays wallet balance, daily ad cap progress (2 / 5 today), and featured brand video cards.' },
      { title: 'Native In-App Placement (MAd-InApp)', detail: 'Partner apps seamlessly embed sponsored video cards directly inside their content feeds.' },
      { title: 'Instant Redemption Catalog', detail: 'Users redeem accumulated balance for Free Talktime, Discount Coupons, Brand Gifts & Free Trials.' },
      { title: 'Architecture Analytics & Outcomes', detail: 'Historical campaigns structured via CPV / CPVV / CPC models with verified recall, impressions, geo & age splits.' },
    ],
  },
};

export const LANE_ORDER: LaneKey[] = ['precall', 'preapp', 'inapp'];
