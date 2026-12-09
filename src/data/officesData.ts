import type { OfficeKey, OfficeLocation } from './types';

export const OFFICES: Record<OfficeKey, OfficeLocation> = {
  indore: {
    key: 'indore',
    tabLabel: 'Indore HQ',
    tag: 'Registered & Head Office · India',
    name: 'M-AdCall Digital Media Private Limited',
    addr: 'First Floor, 88, Jaora Compound, Indore, Madhya Pradesh – 452001',
    phone: '+91 731 2706500 · +91 731 2705900',
    mail: 'support@m-adcall.com',
    cin: 'CIN: U74300MP2012PTC028068',
    coords: '22.71178° N, 75.87525° E · Indore, MP',
    mapUrl: 'https://www.google.com/maps?q=22.71178,75.87525',
  },
  mumbai: {
    key: 'mumbai',
    tabLabel: 'Mumbai Sales',
    tag: 'Sales Office · India',
    name: 'M-AdCall Digital Media Private Limited',
    addr: 'Regus Times Square Unit 1, Level 2, B-Wing, Andheri Kurla Link Road, Andheri East, Mumbai 400059, India',
    phone: '+91 731 2706500 (Arpit Desk)',
    mail: 'support@m-adcall.com',
    cin: 'CIN: U74300MP2012PTC028068',
  },
  riyadh: {
    key: 'riyadh',
    tabLabel: 'Riyadh KSA',
    tag: 'Middle East · Saudi Arabia',
    name: 'M-AdCall Digital Media · Riyadh & Alquiyadia Tie-Up',
    addr: 'P.O. Box 231444, Riyadh 11321, Saudi Arabia',
    phone: '+966 11 2885990 / 2885991 (Fax Ext. 18)',
    mail: 'm.alajmi@m-adcallmina.com',
  },
  dubai: {
    key: 'dubai',
    tabLabel: 'Dubai UAE',
    tag: 'Middle East · UAE',
    name: 'M-AdCall DWC-LLC Dubai',
    addr: 'Business Center Logistics City, Dubai Aviation City, P.O. Box: 390667, Dubai, U.A.E.',
    phone: '+966 55 5555214',
    mail: 'support@m-adcall.com',
  },
};

export const OFFICE_ORDER: OfficeKey[] = ['indore', 'mumbai', 'riyadh', 'dubai'];

export const INQUIRY_AREAS: { value: string; label: string }[] = [
  { value: 'IP & Architecture Licensing', label: 'IP, Patent & Architecture Licensing' },
  { value: 'MAd-PreCall / PreApp Archive Dossier', label: 'MAd-PreCall / PreApp Technical Dossier' },
  { value: 'Ad & Reward Architecture Spec', label: 'Ad & Reward Architecture (CPV / CPVV / CPC / Rewards)' },
  { value: 'Specific Case Study Request', label: 'Request Archived Case Study' },
  { value: 'Telco / OEM Partnership', label: 'Founder & Historical Partnerships Desk' },
  { value: 'Press & Archival Materials Request', label: 'Press & Archival Materials Request' },
  { value: 'Zerva AI Collaboration & Early Access', label: 'What’s New — Zerva AI Collaborations' },
];
