import {
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  Gamepad2,
  Gift,
  Grid3x3,
  Menu,
  MessageCircle,
  MicOff,
  Music,
  Newspaper,
  Phone,
  PhoneCall,
  PhoneOff,
  Plane,
  Play,
  Sparkles,
  Tag,
  Ticket,
  Volume2,
  Wifi,
} from 'lucide-react';
import type { LaneKey } from '../data/types';

interface ProductPhoneMockupProps {
  laneKey: LaneKey;
  stepIdx: number;
}

export function ProductPhoneMockup({ laneKey, stepIdx }: ProductPhoneMockupProps) {
  const renderScreen = () => {
    if (laneKey === 'precall') {
      switch (stepIdx) {
        case 0:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#111F2C] p-3 text-paper">
              <div className="text-center pt-1">
                <span className="font-mono text-[9px] uppercase tracking-wider text-tangerine">
                  Step 01 · Mobile Dialer
                </span>
                <p className="mt-2 font-mono text-base font-bold tracking-wide text-white tabular-nums">
                  +91 98260 44108
                </p>
                <p className="text-[10px] text-limePulse">Aarav Sharma · Mobile</p>
              </div>
              <div className="grid grid-cols-3 gap-1.5 my-2">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map((d) => (
                  <div
                    key={d}
                    className="flex h-8 items-center justify-center rounded-lg bg-white/[0.07] font-display text-xs font-bold text-white/90"
                  >
                    {d}
                  </div>
                ))}
              </div>
              <div className="flex justify-center pb-1">
                <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg ring-4 ring-emerald-500/25">
                  <Phone className="h-5 w-5 fill-current" />
                </span>
              </div>
            </div>
          );
        case 1:
          return (
            <div className="prod-screen-enter relative flex flex-1 flex-col justify-end rounded-2xl bg-[#0D1822] p-2.5 text-paper">
              <div className="mb-auto pt-3 text-center opacity-40">
                <p className="font-mono text-sm font-bold">+91 98260 44108</p>
                <p className="text-[10px]">Dialing...</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-[#172836] p-3.5 shadow-xl">
                <div className="flex items-center justify-between text-[9px] font-mono">
                  <span className="rounded bg-tangerine/20 px-2 py-0.5 font-bold text-tangerine">OPT-IN OFFER</span>
                  <span className="rounded bg-limePulse px-1.5 py-0.5 font-bold text-ink">+25 Pts</span>
                </div>
                <h5 className="mt-2.5 font-serif text-sm font-bold leading-snug text-white">
                  Watch a short HD ad before your call?
                </h5>
                <p className="mt-1 text-[10px] text-paper/70">Pre-cached · Smooth 2G playback</p>
                <div className="mt-3 space-y-1.5">
                  <div className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-tangerine py-2 font-display text-[11px] font-bold text-ink">
                    <Play className="h-3 w-3 fill-current" />
                    <span>Watch &amp; Earn +25 Pts</span>
                  </div>
                  <div className="w-full rounded-lg border border-white/20 py-1.5 text-center font-sans text-[10px] text-paper/80">
                    Skip to Call
                  </div>
                </div>
              </div>
            </div>
          );
        case 2:
          return (
            <div className="prod-screen-enter relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#1B2B3A] via-[#0F1B26] to-black p-3 text-paper">
              <div className="flex items-center justify-between text-[9px] font-mono">
                <span className="inline-flex items-center gap-1 rounded bg-limePulse/20 px-2 py-0.5 font-bold text-limePulse">
                  <Wifi className="h-2.5 w-2.5" /> 2G Smooth Stream
                </span>
                <span className="rounded bg-black/60 px-2 py-0.5 text-white tabular-nums">0:15</span>
              </div>
              <div className="my-auto overflow-hidden rounded-xl border border-white/15 bg-black/50 shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src="/assets/campaigns/rexton.jpg"
                    alt="Mahindra SsangYong Rexton SUV"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                  <span className="absolute left-2 top-2 rounded-full bg-charcoal/90 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-wider text-limePulse shadow ring-1 ring-white/15">
                    MAHINDRA &amp; MAHINDRA
                  </span>
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded border border-white/35 bg-black/80 px-2 py-0.5 font-mono text-[9px] font-semibold text-white">
                    Skip in 10s
                  </span>
                </div>
                <div className="px-3 py-2.5 text-center">
                  <p className="font-serif text-base font-bold leading-tight text-white">SsangYong Rexton</p>
                  <p className="mt-0.5 text-[10px] text-paper/75">Full-Screen HD Brand Story</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between font-mono text-[9px] text-paper/75">
                  <span>PLAYING AD</span>
                  <span>68%</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-2/3 rounded-full bg-limePulse" />
                </div>
              </div>
            </div>
          );
        case 3:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col items-center justify-center rounded-2xl bg-[#0F202D] p-4 text-center text-paper">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-limePulse text-ink shadow-lg ring-8 ring-limePulse/15">
                <Check className="h-7 w-7" />
              </div>
              <span className="mt-4 rounded-full bg-limePulse/15 px-3 py-0.5 font-mono text-[9px] font-bold text-limePulse">
                INSTANT REWARD
              </span>
              <h5 className="mt-2 font-serif text-lg font-bold text-white">+25 Reward Points</h5>
              <p className="mt-1 text-[11px] leading-snug text-paper/75">or 1 Min Free Talktime Credited to Wallet</p>
              <div className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 p-3 font-mono text-[10px]">
                <div className="flex justify-between text-paper/70">
                  <span>Wallet Balance</span>
                  <span className="font-bold text-limePulse">145 pts</span>
                </div>
                <div className="mt-1 flex justify-between text-paper/70">
                  <span>Daily Cap</span>
                  <span>2 / 5 used</span>
                </div>
              </div>
            </div>
          );
        case 4:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-b from-[#132939] to-[#0B151D] p-4 text-center text-paper">
              <div className="pt-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> CALL CONNECTED
                </span>
                <div className="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-tangerine/60 bg-cobalt/40 font-display text-lg font-bold text-white">
                  AS
                </div>
                <h5 className="mt-2.5 font-display text-sm font-bold text-white">Aarav Sharma</h5>
                <p className="font-mono text-sm font-bold text-limePulse tabular-nums">00:42</p>
              </div>
              <div className="grid grid-cols-3 gap-2 py-2">
                <div className="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2">
                  <MicOff className="h-3.5 w-3.5" />
                  <span className="text-[9px]">Mute</span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2">
                  <Grid3x3 className="h-3.5 w-3.5" />
                  <span className="text-[9px]">Keypad</span>
                </div>
                <div className="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2">
                  <Volume2 className="h-3.5 w-3.5" />
                  <span className="text-[9px]">Speaker</span>
                </div>
              </div>
              <div className="flex justify-center pb-1">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
                  <PhoneOff className="h-5 w-5" />
                </span>
              </div>
            </div>
          );
        case 5:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#0F1B24] p-3.5 text-paper">
              <div className="rounded-xl border border-limePulse/40 bg-limePulse/15 p-3">
                <div className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-limePulse text-ink">
                    <Check className="h-3 w-3" />
                  </span>
                  <div className="text-left">
                    <p className="font-display text-[11px] font-bold text-white">Call ended · +25 pts added to wallet.</p>
                    <p className="mt-0.5 font-mono text-[9px] text-limePulse">Duration 01:18 · Balance: 145 pts</p>
                  </div>
                </div>
              </div>
              <div className="my-auto text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-tangerine">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="mt-2 font-display text-xs font-semibold text-white">Loading Brand Experience...</p>
                <p className="mt-1 text-[10px] text-paper/60">Opening post-call interactive offer page</p>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-tangerine" />
              </div>
            </div>
          );
        default:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
              <div>
                <div className="flex items-center justify-between border-b hairline pb-2">
                  <span className="font-display text-[11px] font-bold text-cobalt">Mahindra Rexton</span>
                  <span className="rounded bg-[#E4F4F8] px-1.5 py-0.5 font-mono text-[8px] font-bold text-cobalt">
                    CPVV PAGE
                  </span>
                </div>
                <div className="mt-2.5 rounded-xl bg-gradient-to-br from-charcoal to-[#264656] p-3 text-white">
                  <span className="font-mono text-[8px] uppercase text-limePulse">Interactive Showcase</span>
                  <h5 className="mt-1 font-serif text-sm font-bold leading-tight">Drive the Flagship Rexton SUV</h5>
                  <p className="mt-1 text-[9.5px] text-white/75">Explore specs or schedule a priority test drive near you.</p>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[9.5px]">
                  <div className="rounded-lg border hairline bg-sageMain p-2 font-semibold text-ink">Dealer Locator</div>
                  <div className="rounded-lg border hairline bg-sageMain p-2 font-semibold text-ink">E-Brochure PDF</div>
                </div>
              </div>
              <div className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-cobalt py-2.5 font-display text-[11px] font-bold text-white shadow-sm">
                <span>Claim Offer / Book Now</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </div>
          );
      }
    }

    if (laneKey === 'preapp') {
      switch (stepIdx) {
        case 0:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-b from-[#13222E] to-[#0B151D] p-3 text-paper">
              <div className="text-center pt-1">
                <span className="font-mono text-[9px] text-tangerine uppercase">Home Grid · Tap Opt-In App</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 my-auto px-1">
                {[
                  { name: 'News', Icon: Newspaper, active: false },
                  { name: 'Music', Icon: Music, active: false },
                  { name: 'Travel', Icon: Plane, active: true },
                  { name: 'Chat', Icon: MessageCircle, active: false },
                  { name: 'Deals', Icon: Tag, active: false },
                  { name: 'Games', Icon: Gamepad2, active: false },
                ].map(({ name, Icon, active }) => (
                  <div key={name} className="flex flex-col items-center gap-1">
                    <div
                      className={`relative flex h-11 w-11 items-center justify-center rounded-xl ${
                        active ? 'bg-tangerine text-ink ring-4 ring-tangerine/35 shadow-lg' : 'bg-white/10 text-paper/85'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {active && (
                        <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-limePulse ring-2 ring-[#0B151D]" />
                      )}
                    </div>
                    <span className={`text-[9px] ${active ? 'font-bold text-limePulse' : 'text-paper/70'}`}>{name}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-center font-mono text-[9px] text-paper/75">
                Ad-Layered: Travel &amp; Games
              </div>
            </div>
          );
        case 1:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-center rounded-2xl bg-[#101E29] p-3.5 text-paper">
              <div className="rounded-2xl border border-white/15 bg-[#192D3C] p-4 shadow-xl">
                <div className="flex items-center justify-between text-[9px] font-mono">
                  <span className="text-limePulse font-bold">SPONSORED BY BRAND</span>
                  <span className="rounded bg-limePulse px-1.5 py-0.5 font-bold text-ink">+25 Pts</span>
                </div>
                <div className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-tangerine/20 text-tangerine">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h5 className="mt-2.5 font-serif text-sm font-bold leading-snug text-white">
                  Watch 15s HD ad to earn rewards before launching.
                </h5>
                <p className="mt-1 text-[10px] text-paper/65">App opens immediately right after viewing.</p>
                <div className="mt-3.5 space-y-1.5">
                  <div className="flex w-full items-center justify-center gap-1 rounded-lg bg-tangerine py-2 font-display text-[11px] font-bold text-ink">
                    <Play className="h-3 w-3 fill-current" /> Watch &amp; Launch
                  </div>
                  <div className="rounded-lg border border-white/20 py-1.5 text-center text-[10px] text-paper/75">
                    Open App Without Reward
                  </div>
                </div>
              </div>
            </div>
          );
        case 2:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-br from-rose-950 via-red-900 to-[#0B151D] p-3 text-paper">
              <div className="flex items-center justify-between font-mono text-[9px]">
                <span className="rounded bg-black/55 px-2 py-0.5 text-limePulse">PRE-APP VIDEO</span>
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-black/55 text-white">
                    <Volume2 className="h-3 w-3" />
                  </span>
                  <span className="rounded bg-black/55 px-2 py-0.5 font-bold text-white tabular-nums">0:08</span>
                </div>
              </div>
              <div className="my-auto overflow-hidden rounded-xl border border-white/15 bg-black/45 shadow-lg">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img
                    src="/assets/campaigns/kfc.jpg"
                    alt="KFC Rice Bowl's Fab 5"
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
                  <span className="absolute left-2 top-2 rounded-full bg-red-600/95 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-wider text-white shadow">
                    KFC INDIA
                  </span>
                </div>
                <div className="px-3 py-2.5 text-center">
                  <h5 className="font-serif text-base font-bold leading-tight text-white">Rice Bowl's Fab 5</h5>
                  <p className="mt-0.5 text-[10px] text-white/80">Starting from ₹55 before meal hours</p>
                </div>
              </div>
              <div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-3/4 rounded-full bg-limePulse" />
                </div>
                <p className="mt-1.5 text-center font-mono text-[9px] text-paper/75">Launching app shortly...</p>
              </div>
            </div>
          );
        case 3:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col items-center justify-center rounded-2xl bg-[#0F202C] p-4 text-center text-paper">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-limePulse to-tangerine text-ink shadow-xl ring-4 ring-limePulse/20">
                <Gift className="h-7 w-7" />
              </span>
              <span className="mt-3 font-mono text-[9px] font-bold uppercase tracking-wider text-limePulse">
                Instant Reward Drop
              </span>
              <h5 className="mt-1 font-serif text-lg font-bold text-white">Coupon + Points Unlocked</h5>
              <div className="mt-3 w-full rounded-xl border border-dashed border-limePulse/60 bg-limePulse/10 p-3 font-mono text-[10px]">
                <p className="font-bold text-limePulse">CODE: MADPREAPP25</p>
                <p className="mt-0.5 text-paper/75">+25 Reward Pts Added</p>
              </div>
            </div>
          );
        default:
          return (
            <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
              <div>
                <div className="flex items-center justify-center gap-1.5 rounded-full bg-[#E2F7EE] px-2.5 py-1 font-mono text-[9px] font-bold text-cobalt">
                  <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  <span>+25 pts credited · Enjoy your app</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <h5 className="font-display text-xs font-bold text-ink">Travel Booking App</h5>
                  <Menu className="h-3.5 w-3.5 text-inkMuted" />
                </div>
                <div className="mt-2 rounded-lg border hairline bg-sageMain p-2 text-[10px] text-inkMuted">
                  Where to next? Flights · Hotels · Buses
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="rounded-lg border hairline p-2.5">
                    <p className="font-display text-[10px] font-bold text-ink">Mumbai → Bengaluru</p>
                    <p className="text-[9px] text-cobalt">Member reward fare available</p>
                  </div>
                  <div className="rounded-lg border hairline p-2.5">
                    <p className="font-display text-[10px] font-bold text-ink">Delhi → Jaipur Express</p>
                    <p className="text-[9px] text-inkMuted">Ready to book seamlessly</p>
                  </div>
                </div>
              </div>
              <div className="rounded-lg bg-charcoal py-1.5 text-center font-mono text-[9px] text-limePulse">
                App Launched Seamlessly
              </div>
            </div>
          );
      }
    }

    // inapp lane (0..3)
    switch (stepIdx) {
      case 0:
        return (
          <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#101F2B] p-3 text-paper">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-white">m-AdCall Hub</span>
                <span className="rounded bg-tangerine/20 px-2 py-0.5 font-mono text-[8.5px] font-bold text-tangerine">
                  GET / MAD
                </span>
              </div>
              <div className="mt-2.5 rounded-xl bg-gradient-to-br from-cobalt to-[#11394A] p-3 shadow-md">
                <p className="font-mono text-[9px] text-white/75">TOTAL BALANCE</p>
                <p className="mt-0.5 font-serif text-xl font-bold text-white tabular-nums">1,240 pts</p>
                <div className="mt-2 flex justify-between font-mono text-[9px] text-limePulse">
                  <span>Daily Cap</span>
                  <span>2 / 5 today</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/30">
                  <div className="h-full w-2/5 rounded-full bg-limePulse" />
                </div>
              </div>
              <p className="mt-3 font-mono text-[9px] uppercase text-paper/65">Featured Brand Reels</p>
              <div className="mt-1.5 space-y-1.5">
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-2">
                  <div>
                    <p className="font-display text-[10px] font-bold text-white">YRF — Mardaani</p>
                    <p className="text-[8.5px] text-paper/65">30s HD Trailer</p>
                  </div>
                  <span className="rounded bg-limePulse px-1.5 py-0.5 font-mono text-[9px] font-bold text-ink">+25 pts</span>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-2">
                  <div>
                    <p className="font-display text-[10px] font-bold text-white">HTC One Showcase</p>
                    <p className="text-[8.5px] text-paper/65">Interactive Video</p>
                  </div>
                  <span className="rounded bg-limePulse px-1.5 py-0.5 font-mono text-[9px] font-bold text-ink">+25 pts</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
            <div>
              <div className="flex items-center justify-between border-b hairline pb-2">
                <span className="font-display text-xs font-bold text-ink">Partner Content Feed</span>
                <Bell className="h-3.5 w-3.5 text-inkMuted" />
              </div>
              <div className="mt-2.5 rounded-lg border hairline bg-sageMain p-2.5">
                <span className="font-mono text-[8px] text-inkMuted">TOP STORY</span>
                <p className="mt-0.5 font-display text-[10.5px] font-bold text-ink">Cricket &amp; Entertainment Updates</p>
              </div>
              <div className="mt-2.5 rounded-xl border-2 border-cobalt/35 bg-[#EBF7FA] p-2.5">
                <div className="flex items-center justify-between font-mono text-[8px]">
                  <span className="font-bold text-cobalt">SPONSORED · MAd-InApp</span>
                  <span className="rounded bg-limePulse px-1.5 py-0.5 font-bold text-ink">+25 pts</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-charcoal text-limePulse">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[10.5px] font-bold text-ink">Goibibo App Drive</p>
                    <p className="text-[9px] text-inkMuted">Watch natively inside feed</p>
                  </div>
                </div>
              </div>
              <div className="mt-2.5 rounded-lg border hairline bg-sageMain p-2.5 opacity-75">
                <p className="font-display text-[10px] font-semibold text-ink">Tech Launches This Week</p>
              </div>
            </div>
            <p className="text-center font-mono text-[9px] text-inkMuted">Seamless Partner Feed Integration</p>
          </div>
        );
      case 2:
        return (
          <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#101F2B] p-3 text-paper">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-bold text-white">Redeem Rewards</span>
                <span className="font-mono text-[9.5px] font-bold text-limePulse">1,240 pts</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { label: 'Free Talktime', sub: 'Mobile Recharge', Icon: PhoneCall },
                  { label: 'Discount Coupons', sub: 'Brand Vouchers', Icon: Ticket },
                  { label: 'Brand Gifts', sub: 'Merch & Perks', Icon: Gift },
                  { label: 'Free Trials', sub: 'App & VAS Packs', Icon: Sparkles },
                ].map(({ label, sub, Icon }) => (
                  <div
                    key={label}
                    className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-2.5"
                  >
                    <div>
                      <Icon className="h-4 w-4 text-tangerine" />
                      <p className="mt-1.5 font-display text-[10px] font-bold text-white leading-tight">{label}</p>
                      <p className="text-[8.5px] text-paper/65">{sub}</p>
                    </div>
                    <span className="mt-2 rounded bg-limePulse py-1 text-center font-mono text-[9px] font-bold text-ink">
                      Redeem
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-center font-mono text-[9px] text-paper/65">Instant Online &amp; Offline Claims</p>
          </div>
        );
      default:
        return (
          <div className="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
            <div>
              <div className="flex items-center justify-between border-b hairline pb-2">
                <span className="font-display text-xs font-bold text-ink">Architecture Analytics</span>
                <span className="rounded bg-charcoal px-2 py-0.5 font-mono text-[8px] font-bold text-limePulse">
                  SYSTEM LOG
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1">
                <span className="rounded bg-sageMain px-1.5 py-0.5 font-mono text-[8px] text-inkMuted">CPV</span>
                <span className="rounded bg-cobalt px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">CPVV</span>
                <span className="rounded bg-sageMain px-1.5 py-0.5 font-mono text-[8px] text-inkMuted">CPC</span>
                <span className="rounded bg-sageMain px-1.5 py-0.5 font-mono text-[8px] text-inkMuted">Rewards</span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                <div className="rounded-lg border hairline bg-sageMain p-2">
                  <p className="font-display text-sm font-bold text-cobalt">67%</p>
                  <p className="text-[8.5px] text-inkMuted">HTC One Recall</p>
                </div>
                <div className="rounded-lg border hairline bg-sageMain p-2">
                  <p className="font-display text-sm font-bold text-ink">70K+</p>
                  <p className="text-[8.5px] text-inkMuted">GOSF Views</p>
                </div>
              </div>
              <div className="mt-2.5 space-y-2 rounded-lg border hairline bg-sageMain p-2.5">
                <p className="font-mono text-[8px] font-bold uppercase text-cobalt">Geo &amp; Demographic Split</p>
                <div>
                  <div className="flex justify-between text-[8.5px] font-medium">
                    <span>Metros (DL / MH / KA)</span>
                    <span>High</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full rounded-full bg-sageBorder">
                    <div className="h-full w-4/5 rounded-full bg-cobalt" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[8.5px] font-medium">
                    <span>Age 18–35 Youth</span>
                    <span>Core</span>
                  </div>
                  <div className="mt-0.5 h-1.5 w-full rounded-full bg-sageBorder">
                    <div className="h-full w-3/4 rounded-full bg-limePulse" />
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center font-mono text-[8.5px] text-inkMuted">Historical &amp; Post-Campaign Insights</p>
          </div>
        );
    }
  };

  return (
    <div className="w-full max-w-[280px] rounded-[2.4rem] border-[3px] border-charcoalCard bg-charcoal p-2.5 shadow-2xl sm:max-w-[292px]">
      <div className="relative flex aspect-[9/17] w-full flex-col overflow-hidden rounded-[1.85rem] bg-[#0B161F] text-paper">
        <div className="pointer-events-none mx-auto mt-2 h-3.5 w-20 shrink-0 rounded-full bg-black/80 ring-1 ring-white/10" />

        {/* Smartphone Status Bar */}
        <div className="flex shrink-0 items-center justify-between px-4 py-1.5 font-mono text-[10px] text-paper/85">
          <span className="font-semibold tabular-nums">9:41</span>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-end gap-[1.5px]">
              <span className="h-1 w-[2px] rounded-xs bg-limePulse" />
              <span className="h-1.5 w-[2px] rounded-xs bg-limePulse" />
              <span className="h-2 w-[2px] rounded-xs bg-limePulse" />
              <span className="h-2.5 w-[2px] rounded-xs bg-paper/35" />
            </span>
            <span className="text-[9px] font-bold text-tangerine">2G/4G</span>
            <span className="inline-flex h-2.5 w-4 items-center rounded-[3px] border border-paper/55 p-[1px]">
              <span className="h-full w-2.5 rounded-[1px] bg-limePulse" />
            </span>
          </div>
        </div>

        <div key={`${laneKey}-${stepIdx}`} className="relative flex flex-1 flex-col overflow-hidden px-3 pb-3 pt-1">
          {renderScreen()}
        </div>

        <div className="mx-auto mb-1.5 h-1 w-24 shrink-0 rounded-full bg-white/25" />
      </div>
    </div>
  );
}
