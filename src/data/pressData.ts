import type { PressItem, PressTag } from './types';

export const PRESS_OUTLETS_STRIP: string[] = [
  'The Economic Times',
  'Exchange4Media',
  'NDTV Gadgets',
  'Mint',
  'Business Wire India',
  'PTI News',
  'Firstpost',
  'India Infoline',
  'Deccan Herald',
  'DNA',
  'Zee Business',
  'AdGully',
];

export const PRESS_FILTERS: { key: PressTag; label: string; count: number }[] = [
  { key: 'all', label: 'All', count: 16 },
  { key: 'awards', label: 'Awards', count: 3 },
  { key: 'milestones', label: 'Milestones', count: 7 },
  { key: 'industry', label: 'Industry', count: 6 },
];

export const PRESS_ITEMS: PressItem[] = [
  {
    outlet: 'The Economic Times',
    tag: 'awards',
    headline: 'm-AdCall wins Digital Startup of the Year at 5th India Digital Awards (1M+ regular users & 25M+ monthly ads)',
    url: 'https://m.economictimes.com/small-biz/startups/m-adcall-wins-digital-startup-of-the-year-award/articleshow/45967322.cms',
    date: 'Jan 2015',
    summary:
      'Awarded top Startup honors during the IAMAI India Digital Summit, crediting partners Micromax and Tata DoCoMo across 1M+ regular active users and 25M+ monthly ads.',
  },
  {
    outlet: 'Business Wire India',
    tag: 'awards',
    headline: "M-AdCall Wins Digital Startup of the Year Award at IAMAI's 5th India Digital Awards",
    url: 'https://www.businesswireindia.com/news/news-details/m-adcall-wins-digital-startup-year-atiamais-5th-india-digital-aw/42326',
    date: 'Jan 2015',
    summary:
      'National wire announcement covering m-AdCall Digital Media winning Digital Startup of the Year at the 5th India Digital Awards.',
  },
  {
    outlet: 'Mint',
    tag: 'awards',
    headline: 'MadCall wins StartUp of the Year at IAMAI Digital Awards',
    url: '',
    date: 'Jan 2015',
    summary:
      'Print business edition spotlighting the Indore-bootstrapped mobile adtech venture winning StartUp of the Year at the IAMAI Digital Awards.',
  },
  {
    outlet: 'Eye of Riyadh',
    tag: 'milestones',
    headline:
      'MWC 2015 Barcelona: m-AdCall agrees to partnership with Alquiyadia Advertising Group for Gulf/UAE expansion (3M users & 45M monthly ad views)',
    url: 'https://m.eyeofriyadh.com/news/details/m-adcalldigitalco-agreed-to-a-partnership-with-alquiyadia-advertising-group-coto-enter-gulf-markets',
    date: 'Mar 2015',
    summary:
      'MWC Barcelona Booth D25 partnership announcement with Saudi Arabia’s Alquiyadia Advertising Group, citing 3M active users and 45M monthly ad views.',
  },
  {
    outlet: 'PTI News',
    tag: 'milestones',
    headline: 'M-AdCall Served Over 100 Million Seamless HD Quality Mobile Video Ads to Customers',
    url: 'http://www.ptinews.com/pressrelease/12385_press-subM-AdCall-Served-Over-100-Million-Seamless-HD-Quality-Mobile-Video-Ads-to-Customers',
    date: '2014 · Milestone',
    summary:
      'Syndicated milestone release highlighting over 100 million full-screen HD mobile video ads delivered smoothly across Indian wireless networks.',
  },
  {
    outlet: 'Exchange4Media',
    tag: 'milestones',
    headline: "Star Gold's mobile advertising buzz for Bol Bachchan TV premiere (Nov 2012) on MTS & Tata DoCoMo",
    url: 'https://www.exchange4media.com/industry-briefing-news/star-golds-mobile-advertising-buzz-for-bol-bachchan-48802.html',
    date: 'Nov 2012',
    summary:
      'Landmark pre-telecast mobile ad deployment across MTS and Tata DoCoMo subscribers giving 1 min free talktime for watching a 30s spot.',
  },
  {
    outlet: 'NDTV Gadgets',
    tag: 'milestones',
    headline: 'Tata Teleservices to offer free voice minutes for viewing mobile ads (Nov 2013)',
    url: 'https://www.ndtv.com/topic/docomo-tata',
    date: 'Nov 2013',
    summary:
      'Operator partnership announcement covering Tata Teleservices’ GET platform rewarding subscribers with free voice minutes for viewing mobile ads.',
  },
  {
    outlet: 'Firstpost',
    tag: 'milestones',
    headline: 'New MTS MAd service lets you make free calls by watching ads',
    url: 'http://tech.firstpost.com/news-analysis/new-mts-mad-service-lets-you-make-free-calls-by-watching-ads-45796.html',
    date: 'Carrier Rollout',
    summary: 'Product feature detailing MTS MAd opt-in pre-call monetization where subscribers watch brand ads to earn free talktime.',
  },
  {
    outlet: 'India Infoline',
    tag: 'milestones',
    headline: '"We will be seeking funding of US$5 million in the months ahead"',
    url: 'http://www.indiainfoline.com/article/news-top-story/jay-jain-director-and-co-founder-m-adcall-114093000122_1.html',
    date: 'Sep 2014',
    summary:
      'Co-founder Jay Kumar Jain executive interview covering bootstrapped cash-flow discipline, telco tie-ups, and US$5M expansion goals.',
  },
  {
    outlet: 'Exchange4Media',
    tag: 'industry',
    headline: 'What will move the digital needle in 2015?',
    url: 'http://www.exchange4media.com/58674_what-will-move-the-digital-needle-in-2015.html',
    date: '2015 Outlook',
    summary: 'Digital marketing leadership commentary examining opt-in mobile video and reward ecosystems shaping 2015 brand budgets.',
  },
  {
    outlet: 'First Report',
    tag: 'milestones',
    headline: 'HD Quality Mobile Video Ads Served — Over 100 Million Seamless Ads',
    url: 'http://firstreport.in/m-adcall-served-over-100-million-seamless-hd-quality-mobile-video-ads-to-customers/',
    date: '2014 · Milestone',
    summary: 'Coverage profiling how m-AdCall delivered over 100 million seamless HD video ads even across congested 2G subscriber handsets.',
  },
  {
    outlet: 'DNA',
    tag: 'industry',
    headline: '5 ways to choose the mobile platform wisely for your brand.',
    url: '',
    date: 'Editorial Feature',
    summary: 'Five practical criteria for marketers evaluating opt-in mobile video reach across smartphones and Java/Symbian feature phones.',
  },
  {
    outlet: 'Zee Business',
    tag: 'industry',
    headline: 'The growing trend of Mobile Advertising',
    url: 'https://www.youtube.com/watch?v=L1Dzp1cSlRI',
    date: 'Broadcast Feature',
    summary: 'Televised business news segment showcasing rising consumer adoption of reward-backed mobile video advertising in India.',
  },
  {
    outlet: 'NDTV Gadgets',
    tag: 'industry',
    headline: 'Mobile Advertising Gathers Steam this festive season',
    url: 'http://gadgets.ndtv.com/mobiles/news/mobile-advertising-gathering-steam-this-festive-season-610695',
    date: 'Oct 2014',
    summary: 'Festive season industry trend piece highlighting high-attention mobile video formats over passive banner display ads.',
  },
  {
    outlet: 'AdGully',
    tag: 'industry',
    headline: "Exclusive: Mobile Advertising has a positive road ahead — M-adCall's Jay Jain",
    url: 'http://www.adgully.com/exclusive-mobile-advertising-has-a-positive-road-ahead-m-adcall-s-jay-jain-58840.html',
    date: 'Industry Interview',
    summary: 'Detailed interview with Jay Jain explaining daily 3–5 ad frequency caps and consensual mindshare for enterprise advertisers.',
  },
  {
    outlet: 'Deccan Herald',
    tag: 'industry',
    headline: 'Mobile Advertising expected to touch $70 million in 2014.',
    url: 'http://www.deccanherald.com/content/437347/mobile-advertising-gathering-steam-festive.html',
    date: '2014 Outlook',
    summary: 'National market report projecting Indian mobile advertising toward $70M fueled by video storytelling and regional telco reach.',
  },
];
