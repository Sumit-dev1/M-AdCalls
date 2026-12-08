import type { BuyingModelOption, CheckableSpecOption, ModelKey } from './types';

export const MODEL_NAMES: Record<ModelKey, string> = {
  CPV: 'CPV — Cost Per Video',
  CPVV: 'CPVV — Cost Per Video & Visit',
  CPC: 'CPC — Cost Per Click',
  'Reward Points': 'Reward Points Engagement',
};

export const BUYING_MODELS: BuyingModelOption[] = [
  {
    key: 'CPV',
    badgeLabel: '1 · CPV',
    goal: 'Brand Recall',
    title: 'Cost Per Video',
    desc: "We show your brand's advert and customers watch it in HD. Also includes m-AdCall Digital Media buzzer notifications.",
  },
  {
    key: 'CPVV',
    badgeLabel: '2 · CPVV',
    goal: 'Leads & App Installs',
    title: 'Cost Per Video & Visit',
    desc: 'Customer watches your video and lands on a dedicated interactive page to respond, engage, or download. Includes Digital Media buzzer.',
  },
  {
    key: 'CPC',
    badgeLabel: '3 · CPC',
    goal: 'Direct Traffic',
    title: 'Cost Per Click',
    desc: "Customer clicks directly on your brand's hyperlink—driving traffic straight to your Facebook page, website, or app download.",
  },
  {
    key: 'Reward Points',
    badgeLabel: '4 · Rewards',
    goal: 'Trial & Retention',
    title: 'Reward Points Engagement',
    desc: 'Engage customers with reward coupons, discounts, gifts, or free trials redeemable across your online or offline brand presence.',
  },
];

export const INVENTORY_PLACEMENTS: CheckableSpecOption[] = [
  {
    value: 'MAd-PreCall',
    title: 'MAd-PreCall (Pre-Call HD)',
    desc: 'Full-screen HD video before outgoing calls',
    defaultChecked: true,
  },
  {
    value: 'MAd-PreApp',
    title: 'MAd-PreApp (Pre-App / Game)',
    desc: 'Opt-in video before user-chosen apps & games',
    defaultChecked: false,
  },
  {
    value: 'm-AdCall App (GET/MAD)',
    title: 'm-AdCall App (Daily Rewards Hub)',
    desc: 'Dedicated reward hub & daily ad showcase',
    defaultChecked: false,
  },
];

export const TELEMETRY_BUNDLES: CheckableSpecOption[] = [
  {
    value: 'Historical Case Studies',
    title: 'Historical Case Studies',
    desc: 'Category benchmarks & verified campaign records',
    defaultChecked: true,
  },
  {
    value: 'Post-Analysis & Segmentation Studies',
    title: 'Post-Analysis & Segmentation',
    desc: 'Completion rates, geo & demographic breakdown',
    defaultChecked: true,
  },
  {
    value: 'Ongoing Trends & Digital Media Buzzer',
    title: 'Ongoing Trends + Digital Buzzer',
    desc: 'Live campaign pacing & notification alerts',
    defaultChecked: false,
  },
];

export const AD_CART_PORTFOLIO_EXAMPLES: {
  id: string;
  label: string;
  models: ModelKey[];
  tagText: string;
}[] = [
  { id: 'yrf', label: 'YRF Films (Mardaani)', models: ['CPV'], tagText: 'CPV Match' },
  { id: 'trends', label: 'Reliance Trends (LIFW)', models: ['Reward Points'], tagText: 'Rewards Match' },
  { id: 'goibibo', label: 'Goibibo App Drive', models: ['CPVV', 'CPC'], tagText: 'Match' },
];
