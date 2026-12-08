import type { DirectorRecord, PersonProfile } from './types';

export const PEOPLE_DATA: PersonProfile[] = [
  {
    id: 'jay',
    name: 'Jay Kumar Jain',
    role: 'Co-Founder & CEO',
    din: '00054343',
    appointed: '26 Mar 2012',
    photo: '/assets/people/jay-jain.jpg',
    accent: 'border-t-cobalt',
    shortBio:
      'Postgraduate in finance; began in family business before co-founding Astute Systems, m-AdCall Digital Media, m-apps training, m-appsLab, and m-design guru. Led operations, business planning, financial strategy, and telco/brand alliances.',
    fullBio: [
      'Jay Kumar Jain is Co-Founder & Chief Executive Officer (Director, DIN 00054343) of M-AdCall Digital Media Private Limited, appointed at incorporation on March 26, 2012.',
      'A postgraduate in finance who began his career in his family business, Jay went on to co-found Astute Systems Technology Pvt. Ltd. alongside sister ventures m-AdCall Digital Media, m-apps training, m-appsLab, and m-design guru.',
      'At m-AdCall, he steered company operations, business planning, financial strategy, and strategic alliances across telecom operators, handset OEMs, media agencies, and enterprise advertisers.',
    ],
    socials: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/profile/view?id=5759677', icon: 'linkedin' },
      { label: 'Facebook', url: 'https://www.facebook.com/jay.jain1979', icon: 'facebook' },
    ],
  },
  {
    id: 'vijay',
    name: 'Vijay Kumar Jain',
    role: 'Co-Founder & CTO',
    din: '00054324',
    appointed: '26 Mar 2012',
    photo: '/assets/people/vijay-jain.jpg',
    accent: 'border-t-limePulse',
    shortBio:
      "Engineering graduate with Master's in Advanced Computing; formerly at NTT DoCoMo (IAP Tokyo). Serial entrepreneur who architected the technical platforms behind Astute Systems, m-apps, and m-AdCall's mobile video delivery engine.",
    fullBio: [
      'Vijay Kumar Jain is Co-Founder & Chief Technology Officer (Director, DIN 00054324) of M-AdCall Digital Media Private Limited, appointed at incorporation on March 26, 2012.',
      "An engineering graduate with a Master's in Advanced Computing who previously worked at NTT DoCoMo (IAP Tokyo) in Japan, Vijay is a serial entrepreneur behind the technology architecture of Astute Systems, m-apps, and m-AdCall.",
      "He engineered m-AdCall's low-bandwidth-resilient full-screen HD mobile video engine capable of running smoothly across Android, Symbian, BlackBerry, and Java feature phones—even on congested 2G networks.",
    ],
    socials: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/profile/view?id=4394268', icon: 'linkedin' },
      { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=100004356192344', icon: 'facebook' },
    ],
  },
];

export const FOUNDER_DIRECTORS: DirectorRecord[] = [
  { name: 'Jay Kumar Jain', role: 'Co-Founder & CEO (Director)', din: '00054343', appointed: '26 Mar 2012' },
  { name: 'Vijay Kumar Jain', role: 'Co-Founder & CTO (Director)', din: '00054324', appointed: '26 Mar 2012' },
];

export const MWC_DATA = {
  banner: '/assets/banners/mwc-banner.png',
  venueCaption: '2–5 March 2015 · Fiera Gran Via, Barcelona',
  boothPill: 'Hall 8 · Booth D25',
  metrics: [
    { value: '3M+', label: 'Users Cited', accentClass: 'text-teal-300' },
    { value: '45M/mo', label: 'Monthly Ad Views', accentClass: 'text-tangerine' },
    { value: 'GCC & UAE', label: 'Alquiyadia Alliance', accentClass: 'text-white' },
  ],
  reportUrl:
    'https://m.eyeofriyadh.com/news/details/m-adcalldigitalco-agreed-to-a-partnership-with-alquiyadia-advertising-group-coto-enter-gulf-markets',
  contacts: [
    {
      deskLabel: 'FOUNDER DESK · MWC 2015',
      initials: 'JJ',
      name: 'Jay Jain',
      role: 'Co-Founder & CEO',
      phone: '+34 634 195 004',
      phoneHref: 'tel:+34634195004',
      email: 'Jay@m-adcall.com',
      emailHref: 'mailto:Jay@m-adcall.com',
    },
    {
      deskLabel: 'PRODUCT & TECH DESK · MWC 2015',
      initials: 'VJ',
      name: 'Vijay Jain',
      role: 'Co-Founder & CTO',
      phone: '+34 634 195 002',
      phoneHref: 'tel:+34634195002',
      venue: 'Hall 8, Booth D25 · Barcelona',
    },
  ],
};
