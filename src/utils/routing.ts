import type { PageKey } from '../data/types';

export interface RouteMeta {
  key: Exclude<PageKey, 'not-found'>;
  path: string;
  hash: string;
  title: string;
  description: string;
}

export const ROUTE_TABLE: Record<Exclude<PageKey, 'not-found'>, RouteMeta> = {
  home: {
    key: 'home',
    path: '/',
    hash: '#home',
    title: 'm-AdCall — India’s Opt-In Mobile Video AdTech Pioneer & Zerva AI',
    description:
      'Bootstrapped in Indore in 2012, m-AdCall pioneered opt-in, pre-call mobile video advertising across 2G networks (7.6M+ users, 100M+ HD ads). Explore the archive and Chapter II: Zerva AI.',
  },
  products: {
    key: 'products',
    path: '/technology',
    hash: '#products',
    title: 'Technology & Touchpoints · m-AdCall Archive',
    description:
      'MAd-PreCall, MAd-PreApp, and m-AdCall App flows engineered for pre-4G Android, Symbian, BlackBerry, and Java handsets.',
  },
  adcart: {
    key: 'adcart',
    path: '/architecture',
    hash: '#adcart',
    title: 'Ad & Reward Architecture · m-AdCall Archive',
    description:
      'Interactive explorer of CPV, CPVV, CPC, and Reward Points settlement with 3–5 ads/day caller frequency capping.',
  },
  partners: {
    key: 'partners',
    path: '/campaigns',
    hash: '#partners',
    title: 'Campaigns & Partners (15 Cases) · m-AdCall Archive',
    description:
      '15 verified 2012–2015 campaign dossiers across Tata DoCoMo, MTS, Idea, Micromax, HTC, Google GOSF, KFC, YRF, and Mahindra Rexton.',
  },
  about: {
    key: 'about',
    path: '/about',
    hash: '#about',
    title: 'About, Founders & MCA Governance · m-AdCall',
    description:
      'Founded by Jay Kumar Jain and Vijay Kumar Jain (CIN: U74300MP2012PTC028068), bootstrapped in Indore with Astute Systems roots.',
  },
  'whats-new': {
    key: 'whats-new',
    path: '/whats-new',
    hash: '#whats-new',
    title: 'What’s New — Zerva AI (Chapter II) · m-AdCall',
    description:
      'Introducing Zerva AI (zerva-ai.pages.dev): browser-native AI video ad creation in 20+ languages built by the founding team behind m-AdCall.',
  },
  media: {
    key: 'media',
    path: '/press',
    hash: '#media',
    title: 'Press Room (16 Clippings) · m-AdCall Archive',
    description:
      'Sixteen documented national business features covering IAMAI Digital Startup of the Year 2015, carrier rollouts, and 100M+ video ads.',
  },
  mwc: {
    key: 'mwc',
    path: '/mwc-2015',
    hash: '#mwc',
    title: 'MWC 2015 Barcelona Archive · m-AdCall',
    description:
      'm-AdCall at Mobile World Congress 2015 (Hall 8, Booth D25) announcing Gulf & UAE expansion alongside Alquiyadia Advertising Group.',
  },
  contact: {
    key: 'contact',
    path: '/contact',
    hash: '#contact',
    title: 'Licensing & Contact · m-AdCall & Zerva AI',
    description:
      'Connect with the founding desk, request archived case study decks, or inquire about IP licensing and Zerva AI collaborations.',
  },
};

const ALIAS_TO_PAGE: Record<string, PageKey> = {
  '': 'home',
  home: 'home',
  index: 'home',
  'index.html': 'home',
  products: 'products',
  technology: 'products',
  touchpoints: 'products',
  adcart: 'adcart',
  'ad-cart': 'adcart',
  architecture: 'adcart',
  partners: 'partners',
  campaigns: 'partners',
  about: 'about',
  'mca-registry': 'about',
  governance: 'about',
  'whats-new': 'whats-new',
  whatsnew: 'whats-new',
  zerva: 'whats-new',
  'zerva-ai': 'whats-new',
  media: 'media',
  press: 'media',
  mwc: 'mwc',
  'mwc-2015': 'mwc',
  'mwc-15': 'mwc',
  contact: 'contact',
};

function normalizeToken(raw: string): string {
  return raw.replace(/^#/, '').replace(/^\/+|\/+$/g, '').toLowerCase();
}

export function resolveCurrentRoute(pathname: string, hash: string): PageKey {
  const cleanHash = normalizeToken(hash);
  if (cleanHash && ALIAS_TO_PAGE[cleanHash]) {
    return ALIAS_TO_PAGE[cleanHash];
  }
  const cleanPath = normalizeToken(pathname);
  if (cleanPath in ALIAS_TO_PAGE) {
    return ALIAS_TO_PAGE[cleanPath];
  }
  return 'not-found';
}

export function syncBrowserUrlAndMeta(page: PageKey, explicitHash?: string): void {
  if (page === 'not-found') {
    document.title = 'Page Not Found (404) · m-AdCall';
    return;
  }

  const meta = ROUTE_TABLE[page];
  document.title = meta.title;

  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) descEl.setAttribute('content', meta.description);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', meta.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', meta.description);

  try {
    const cleanExplicit = explicitHash ? `#${explicitHash.replace(/^#/, '')}` : '';
    const preservedHash =
      cleanExplicit || (window.location.pathname === meta.path && window.location.hash ? window.location.hash : '');
    const nextUrl = `${meta.path}${preservedHash}`;
    if (window.location.protocol !== 'file:' && `${window.location.pathname}${window.location.hash}` !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }
  } catch {
    // Ignore history restriction on file:// origins
  }
}
