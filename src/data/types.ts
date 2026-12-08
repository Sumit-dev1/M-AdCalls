export type PageKey =
  | 'home'
  | 'products'
  | 'adcart'
  | 'partners'
  | 'about'
  | 'whats-new'
  | 'media'
  | 'mwc'
  | 'contact'
  | 'not-found';

export type SimBrandKey = 'rexton' | 'kfc' | 'yrf' | 'goibibo';

export interface SimCampaignItem {
  key: SimBrandKey;
  selectorTitle: string;
  selectorSub: string;
  brand: string;
  title: string;
  headline: string;
  desc: string;
  postTitle: string;
  postDesc: string;
  cta: string;
  img: string;
  video: string;
  skipAfterSec: number;
  durationFallbackSec: number;
  bg: string;
}

export type LaneKey = 'precall' | 'preapp' | 'inapp';

export interface LaneStepItem {
  title: string;
  detail: string;
}

export interface ProductLaneData {
  key: LaneKey;
  tabTitle: string;
  tabSub: string;
  tag: string;
  title: string;
  desc: string;
  bullets: string[];
  appBadges?: { name: string; icon: string }[];
  brands: { label: string; cid: string }[];
  flowTitle: string;
  stepItems: LaneStepItem[];
}

export interface TouchpointCardGroup {
  title: string;
  icon: 'phone-call' | 'radio' | 'smartphone';
  accentClass: string;
  iconBgClass: string;
  pills: string[];
}

export interface EcosystemPartnerCard {
  title: string;
  era: string;
  icon: 'radio' | 'smartphone' | 'globe';
  accent: string;
  iconBg: string;
  pills: string[];
}

export interface BrandPartner {
  name: string;
  logo?: string;
  monogram?: string;
  cat: string;
  tag?: string;
}

export type CampaignCategory = 'all' | 'entertainment' | 'automotive' | 'retail' | 'tech' | 'events';

export interface CampaignItem {
  id: string;
  num: string;
  brand: string;
  title: string;
  cat: Exclude<CampaignCategory, 'all'>;
  product: 'MAd-PreCall' | 'MAd-PreApp' | 'm-AdCall App';
  logo: string;
  photo: string;
  poster: string;
  summary: string;
  client: string;
  objective: string;
  segmentation: string;
  innovation: string;
  result: string;
  delivery: string;
  source: string;
  videoUrl?: string;
  quote?: {
    text: string;
    author: string;
  };
}

export interface PersonProfile {
  id: 'jay' | 'vijay';
  name: string;
  role: string;
  din: string;
  appointed: string;
  photo: string;
  accent: string;
  shortBio: string;
  fullBio: string[];
  socials: { label: string; url: string; icon: 'linkedin' | 'facebook' }[];
}

export interface DirectorRecord {
  name: string;
  role: string;
  din: string;
  appointed: string;
}

export type PressTag = 'all' | 'awards' | 'milestones' | 'industry';

export interface PressItem {
  outlet: string;
  tag: Exclude<PressTag, 'all'>;
  headline: string;
  url: string;
  date: string;
  summary: string;
}

export type ModelKey = 'CPV' | 'CPVV' | 'CPC' | 'Reward Points';

export interface BuyingModelOption {
  key: ModelKey;
  badgeLabel: string;
  goal: string;
  title: string;
  desc: string;
}

export interface CheckableSpecOption {
  value: string;
  title: string;
  desc: string;
  defaultChecked: boolean;
}

export type OfficeKey = 'indore' | 'mumbai' | 'riyadh' | 'dubai';

export interface OfficeLocation {
  key: OfficeKey;
  tabLabel: string;
  tag: string;
  name: string;
  addr: string;
  phone: string;
  mail: string;
  cin?: string;
  coords?: string;
  mapUrl?: string;
}

export interface ZervaCapability {
  index: string;
  tag: string;
  title: string;
  description: string;
  highlightMetric: string;
}

export interface ZervaOverviewHighlight {
  label: string;
  title: string;
  detail: string;
}

export interface ZervaWorkflowStep {
  id: string;
  index: string;
  title: string;
  summary: string;
  badge: string;
  ctaLabel?: string;
  ctaUrl?: string;
  highlights?: ZervaOverviewHighlight[];
  targetUrl?: string;
  screenshotUrl?: string;
}

export interface ZervaContent {
  projectName: string;
  liveUrl: string;
  eyebrow: string;
  statusBadge: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  subcopy: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  heroPreview: {
    urlLabel: string;
    statusText: string;
    targetUrl: string;
    screenshotUrl: string;
    fallbackTitle: string;
    fallbackSubtitle: string;
  };
  capabilitiesEyebrow: string;
  capabilitiesTitle: string;
  capabilitiesIntro: string;
  capabilities: ZervaCapability[];
  workflowEyebrow: string;
  workflowTitle: string;
  workflowSubtitle: string;
  workflowBadge: string;
  defaultScreenshotUrl: string;
  workflowSteps: ZervaWorkflowStep[];
  continuityEyebrow: string;
  continuityTitle: string;
  continuityIntro: string;
  continuityComparison: {
    legacyTitle: string;
    legacySubtitle: string;
    legacyPoints: string[];
    currentTitle: string;
    currentSubtitle: string;
    currentPoints: string[];
  };
  closingEyebrow: string;
  closingTitle: string;
  closingCopy: string;
  closingPrimaryCta: string;
  closingSecondaryCta: string;
}
