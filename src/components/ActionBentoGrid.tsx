import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  PhoneIncoming,
  Play,
  Sparkles,
  Trophy,
  Volume2,
  Wand2,
} from 'lucide-react';

interface ActionBentoGridProps {
  onTriggerCallAd: () => void;
  onOpenAwards: () => void;
  onOpenExplainer: () => void;
}

type PresetKey = 'sneaker' | 'kfc' | 'phone';
type LangKey = 'Hinglish' | 'Hindi' | 'English' | 'Tamil';

const SANDBOX_PRESETS: Record<
  PresetKey,
  {
    chipLabel: string;
    inputValue: string;
    hookTitle: string;
    hookScript: string;
    meta: string;
  }
> = {
  sneaker: {
    chipLabel: '👟 Sneaker',
    inputValue: 'https://d2c-store.in/cloud-runner-sneaker',
    hookTitle: '15s Hinglish Creator Hook · Sneakers',
    hookScript:
      '“Boring white kicks chhodo! Ye 999g featherlight sneaker reels pe viral ho raha hai—tap now for flat 20% off!”',
    meta: '9:16 Reels · Creator Priya · Auto-Captions',
  },
  kfc: {
    chipLabel: '🍔 KFC Meal',
    inputValue: 'KFC Smoky Rice Bowl · Lunch Combo ₹149',
    hookTitle: '15s Hinglish Creator Hook · Food & QSR',
    hookScript:
      '“2 PM hunger alarm baj gaya? Hot crunchy KFC Rice Bowl sirf ₹149 mein—order karo abhi aur bite into crunch!”',
    meta: '9:16 + 4:5 Feed · Aarav Voice · Sound On',
  },
  phone: {
    chipLabel: '📱 Phone',
    inputValue: 'https://store.example/5g-pocket-flagship',
    hookTitle: '15s Hinglish Creator Hook · Smartphone',
    hookScript:
      '“Budget phone mein flagship camera? 100ms shutter test dekho—is Diwali sabke haath mein yahi phone hoga!”',
    meta: '1080p HD · Tech Reviewer AI · No Watermark',
  },
};

const REEL_SCENES: Array<{
  sceneTag: string;
  visualTint: string;
  badge: string;
}> = [
  {
    sceneTag: 'Scene 01 · 3s Scroll Stopper',
    visualTint: 'from-[#14353C] via-[#0F282D] to-[#0A1C20]',
    badge: 'Creator Hook',
  },
  {
    sceneTag: 'Scene 02 · Product Close-Up',
    visualTint: 'from-[#163B42] via-[#0F282D] to-[#09191D]',
    badge: '1-Photo AI Pan',
  },
  {
    sceneTag: 'Scene 03 · Direct Offer CTA',
    visualTint: 'from-[#126B72]/55 via-[#0F282D] to-[#0A1C20]',
    badge: 'Shop Now · 9:16',
  },
];

const REEL_SCRIPTS: Record<LangKey, { voiceLabel: string; line: string }> = {
  Hinglish: {
    voiceLabel: 'Aarav · Hinglish AI Voice',
    line: '“Sirf ek product photo upload karo aur 15s studio reel paao—zero shoot cost!”',
  },
  Hindi: {
    voiceLabel: 'Diya · Hindi Studio Voice',
    line: '“सिर्फ एक फोटो से कुछ ही मिनटों में शानदार हिंदी वीडियो विज्ञापन तैयार करें।”',
  },
  English: {
    voiceLabel: 'Maya · Global EN Voice',
    line: '“Turn one product link into crisp creator video ads ready for Meta & Reels.”',
  },
  Tamil: {
    voiceLabel: 'Karthik · Tamil AI Voice',
    line: '“ஒரே ஒரு புகைப்படத்தில் சில நிமிடங்களில் உங்கள் பிராண்ட் வீடியோ விளம்பரம் தயார்!”',
  },
};

interface BrandMarqueeItem {
  name: string;
  logo?: string;
  isStarGold?: boolean;
  isWordmark?: boolean;
  imgClass?: string;
}

const MARQUEE_ROW_TOP: BrandMarqueeItem[] = [
  { name: 'Mahindra', isWordmark: true },
  { name: 'KFC', logo: '/assets/logos/kfc.png' },
  { name: 'YRF Films', logo: '/assets/logos/yrf.png' },
  { name: 'Goibibo', logo: '/assets/logos/goibibo.png' },
  { name: 'HTC', logo: '/assets/logos/htc.png' },
  { name: 'Google', logo: '/assets/logos/google.png' },
];

const MARQUEE_ROW_BOTTOM: BrandMarqueeItem[] = [
  { name: 'Star Gold', isStarGold: true },
  { name: 'Tata DoCoMo', logo: '/assets/logos/tata-docomo.png' },
  { name: 'Idea', logo: '/assets/logos/idea.png' },
  { name: 'MTS', logo: '/assets/logos/mts.png' },
  {
    name: 'Micromax',
    logo: '/assets/logos/micromax.png',
    imgClass: 'h-9 w-auto max-w-[110px] scale-115 object-contain mix-blend-multiply',
  },
];

function MarqueeBrandPill({ item }: { item: BrandMarqueeItem }) {
  if (item.isStarGold) {
    return (
      <div className="group/brand flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[#E6E3DC] bg-[#F7F6F2] px-3.5 grayscale opacity-75 transition duration-200 hover:border-[#126B72] hover:bg-[#3B1306] hover:grayscale-0 hover:opacity-100">
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M12 2l2.7 5.8 6.3.8-4.7 4.4 1.2 6.3L12 16.2l-5.5 3.1 1.2-6.3L3 8.6l6.3-.8L12 2z"
            fill="#FBBF24"
          />
        </svg>
        <span className="font-display text-xs font-extrabold tracking-wider text-amber-700 group-hover/brand:text-amber-300">
          STAR GOLD
        </span>
      </div>
    );
  }

  if (item.isWordmark) {
    return (
      <div className="group/brand flex h-10 shrink-0 items-center rounded-lg border border-[#E6E3DC] bg-[#F7F6F2] px-4 grayscale opacity-75 transition duration-200 hover:border-red-300 hover:bg-red-50 hover:grayscale-0 hover:opacity-100">
        <span className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-red-700">
          {item.name}
        </span>
      </div>
    );
  }

  return (
    <div className="group/brand flex h-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E6E3DC] bg-[#F7F6F2] px-3.5 grayscale opacity-75 transition duration-200 hover:border-[#126B72]/50 hover:bg-white hover:grayscale-0 hover:opacity-100">
      <img
        src={item.logo}
        alt={item.name}
        loading="lazy"
        className={item.imgClass ?? 'h-5 w-auto max-w-[92px] object-contain mix-blend-multiply'}
      />
    </div>
  );
}

/**
 * 7-Card Asymmetrical Interactive Action Bento Grid styled in the warm editorial cream & teal palette.
 */
export function ActionBentoGrid({ onTriggerCallAd, onOpenAwards, onOpenExplainer }: ActionBentoGridProps) {
  const [activePreset, setActivePreset] = useState<PresetKey | null>('sneaker');
  const [sandboxInput, setSandboxInput] = useState(SANDBOX_PRESETS.sneaker.inputValue);

  const [activeLang, setActiveLang] = useState<LangKey>('Hinglish');
  const [sceneIdx, setSceneIdx] = useState(0);

  const tickerRef = useRef<HTMLDivElement>(null);
  const [adsCount, setAdsCount] = useState(100);
  const [usersCount, setUsersCount] = useState(7.6);
  const hasAnimatedTicker = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % REEL_SCENES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const node = tickerRef.current;
    if (!node) return;

    const startRoll = () => {
      if (hasAnimatedTicker.current) return;
      hasAnimatedTicker.current = true;
      const start = performance.now();
      const dur = 1150;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        setAdsCount(Math.max(12, Math.round(eased * 100)));
        setUsersCount(Number(Math.max(0.8, eased * 7.6).toFixed(1)));
        if (t < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      startRoll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startRoll();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handleSelectPreset = (key: PresetKey) => {
    setActivePreset(key);
    setSandboxInput(SANDBOX_PRESETS[key].inputValue);
  };

  const handleInputChange = (val: string) => {
    setSandboxInput(val);
    setActivePreset(null);
  };

  const presetData = activePreset ? SANDBOX_PRESETS[activePreset] : null;
  const cleanedSubject = sandboxInput
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .split(/[/?#]/)[0]
    .trim();
  const dynamicHookTitle = presetData
    ? presetData.hookTitle
    : '15s Hinglish Creator Hook · Custom Brief';
  const dynamicHookScript = presetData
    ? presetData.hookScript
    : sandboxInput.trim()
    ? `“Check out ${cleanedSubject || sandboxInput.trim()}—sirf 15 second mein ready-to-launch Hinglish AI creator reel!”`
    : '“Koi bhi URL ya product name daalein—Zerva AI turant 15s Hinglish hook script banata hai!”';

  const currentScene = REEL_SCENES[sceneIdx];
  const currentScript = REEL_SCRIPTS[activeLang];

  return (
    <div className="border-t border-[#E6E3DC] bg-[#F7F6F2] py-8 sm:py-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(160px,auto)]">
          {/* CARD 1 (2x2): Instant Zerva AI Sandbox */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6E3DC] bg-white p-5 shadow-xs sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#126B72]">
                  <Sparkles className="h-3 w-3" />
                  <span>01 · Instant Zerva AI Sandbox</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#126B72]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#126B72]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>20 Credits · Verified</span>
                </span>
              </div>

              <p className="mt-2 font-sans text-xs text-[#526066] sm:text-sm">
                Drop a link or preset for instant 15s Hinglish hooks.
              </p>

              {/* Working URL / Product Input */}
              <div className="mt-3.5">
                <label htmlFor="zervaSandboxInput" className="sr-only">
                  Product URL or description
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-2 focus-within:border-[#126B72] focus-within:bg-white">
                  <Wand2 className="h-4 w-4 shrink-0 text-[#126B72]" />
                  <input
                    id="zervaSandboxInput"
                    type="text"
                    value={sandboxInput}
                    onChange={(e) => handleInputChange(e.target.value)}
                    placeholder="Paste product URL or describe product..."
                    className="w-full min-w-0 bg-transparent font-mono text-xs text-[#111A1D] placeholder:text-[#526066]/60 focus:outline-none sm:text-[13px]"
                  />
                </div>
              </div>

              {/* 3 One-Tap Preset Chips */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {(Object.keys(SANDBOX_PRESETS) as PresetKey[]).map((key) => {
                  const isActive = activePreset === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectPreset(key)}
                      className={
                        isActive
                          ? 'inline-flex items-center gap-1.5 rounded-full bg-[#126B72] px-3 py-1 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]'
                          : 'inline-flex items-center gap-1.5 rounded-full border border-[#E6E3DC] bg-[#F7F6F2] px-3 py-1 font-display text-xs font-semibold text-[#111A1D] transition hover:border-[#126B72] hover:text-[#126B72]'
                      }
                    >
                      {SANDBOX_PRESETS[key].chipLabel}
                    </button>
                  );
                })}
              </div>

              {/* Generated Live Mock 15-Second Hinglish Video Hook Output */}
              <div className="mt-4 rounded-xl border border-[#E6E3DC] bg-[#F7F6F2] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                    {dynamicHookTitle}
                  </span>
                  <span className="font-mono text-[10px] text-[#526066]">15s Cut</span>
                </div>
                <p className="mt-1.5 font-sans text-xs font-medium leading-relaxed text-[#111A1D] sm:text-sm">
                  {dynamicHookScript}
                </p>
                <p className="mt-2 font-mono text-[10px] text-[#526066]">
                  {presetData ? presetData.meta : '9:16 Reels + 4:5 Feed · Instant AI Render'}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
              <a
                href="https://zerva-ai.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#126B72] px-4 py-2.5 font-display text-xs font-bold text-white transition hover:bg-[#0D555B] sm:w-auto sm:text-sm"
              >
                <span>Generate Live on Zerva AI</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <span className="font-mono text-[10px] text-[#526066]">Free planning · Zero retainer</span>
            </div>
          </div>

          {/* CARD 2 (1x2 Tall Vertical): Auto-Playing 9:16 AI Reel Showcase (Deep Forest Teal #0F282D Phone Preview) */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6E3DC] bg-white p-4 shadow-xs lg:col-span-1 lg:row-span-2">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                  02 · 9:16 AI Reel
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#526066]">
                  <Volume2 className="h-3 w-3 text-[#126B72]" />
                  <span>{activeLang}</span>
                </span>
              </div>
              <p className="mt-1.5 font-sans text-xs text-[#526066]">
                Auto-playing 9:16 creator reels localized in seconds.
              </p>
            </div>

            {/* Deep Forest Teal (#0F282D) 9:16 Phone Preview */}
            <div className="mx-auto my-3 flex w-full max-w-[200px] flex-1 flex-col justify-between overflow-hidden rounded-[22px] border border-[#126B72]/30 bg-[#0F282D] p-3 shadow-sm">
              <div
                className={`relative flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-b ${currentScene.visualTint} p-3`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="rounded bg-[#126B72] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white">
                    {currentScene.badge}
                  </span>
                  <div className="flex items-center gap-1">
                    {REEL_SCENES.map((s, idx) => (
                      <button
                        key={s.sceneTag}
                        type="button"
                        onClick={() => setSceneIdx(idx)}
                        aria-label={`Preview reel ${s.sceneTag}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === sceneIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/35'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Creator Audio Bars + Scene Visual */}
                <div className="my-3 flex flex-col items-center text-center">
                  <div className="flex h-10 items-end gap-1" aria-hidden="true">
                    <span className="h-4 w-1 animate-pulse rounded-full bg-white/80" />
                    <span className="h-8 w-1 animate-pulse rounded-full bg-[#B8E1E4] [animation-delay:150ms]" />
                    <span className="h-6 w-1 animate-pulse rounded-full bg-white/80 [animation-delay:300ms]" />
                    <span className="h-9 w-1 animate-pulse rounded-full bg-[#B8E1E4] [animation-delay:450ms]" />
                    <span className="h-5 w-1 animate-pulse rounded-full bg-white/80 [animation-delay:600ms]" />
                  </div>
                  <span className="mt-2 font-mono text-[9.5px] uppercase tracking-wider text-white/75">
                    {currentScene.sceneTag}
                  </span>
                </div>

                {/* Live Voiceover Caption Box */}
                <div className="rounded-xl border border-white/15 bg-black/35 p-2.5 backdrop-blur-xs">
                  <p className="font-mono text-[9px] font-semibold text-[#B8E1E4]">{currentScript.voiceLabel}</p>
                  <p className="mt-1 text-[11px] font-medium leading-snug text-white">{currentScript.line}</p>
                </div>
              </div>
            </div>

            {/* Clickable Language Pills */}
            <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Reel caption language">
              {(Object.keys(REEL_SCRIPTS) as LangKey[]).map((lang) => {
                const isSelected = activeLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setActiveLang(lang)}
                    className={
                      isSelected
                        ? 'rounded-full bg-[#126B72] px-2.5 py-1 font-mono text-[10px] font-bold text-white transition hover:bg-[#0D555B]'
                        : 'rounded-full border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-1 font-mono text-[10px] font-medium text-[#111A1D] transition hover:border-[#126B72] hover:text-[#126B72]'
                    }
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CARD 3 (1x1): "Incoming 2G Call" Trigger Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E6E3DC] bg-white p-4 shadow-xs">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#126B72]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#126B72]" />
                  <span>● 2G EDGE LIVE</span>
                </span>
                <div className="relative flex h-8 w-8 items-center justify-center">
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#126B72]/10 text-[#126B72]">
                    <PhoneIncoming className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <h3 className="mt-2.5 font-display text-sm font-bold text-[#111A1D]">Incoming 2G Call</h3>
              <p className="mt-1 font-sans text-xs text-[#526066]">
                Pre-call video ads triggered live before calls connect.
              </p>
            </div>

            <button
              type="button"
              onClick={onTriggerCallAd}
              className="mt-3 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#126B72] px-3 py-2 font-display text-xs font-bold text-white transition hover:bg-[#0D555B]"
            >
              <span>Answer &amp; Test 2G Ad ▶</span>
            </button>
          </div>

          {/* CARD 4 (1x1): Animated Rolling Metric Ticker */}
          <div
            ref={tickerRef}
            className="flex flex-col justify-between rounded-2xl border border-[#E6E3DC] bg-white p-4 shadow-xs"
          >
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                04 · Verified Scale
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div>
                  <p className="tabular-nums font-display text-2xl font-extrabold tracking-tight text-[#111A1D]">
                    {adsCount}M+
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#526066]">HD Ads</p>
                </div>
                <div>
                  <p className="tabular-nums font-display text-2xl font-extrabold tracking-tight text-[#126B72]">
                    {usersCount}M+
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#526066]">Users</p>
                </div>
              </div>
            </div>

            <div className="mt-3">
              <div className="mb-2 flex h-7 items-end gap-1.5" aria-hidden="true">
                <span className="h-3 w-full rounded-t bg-[#126B72]/20" />
                <span className="h-4 w-full rounded-t bg-[#126B72]/35" />
                <span className="h-5 w-full rounded-t bg-[#126B72]/55" />
                <span className="h-6 w-full rounded-t bg-[#126B72]/75" />
                <span className="h-7 w-full rounded-t bg-[#126B72]" />
              </div>
              <p className="font-sans text-xs text-[#526066]">
                Verified campaign scale achieved across pre-4G networks.
              </p>
            </div>
          </div>

          {/* CARD 5 (1x1): Awards & Global Stage Card */}
          <button
            type="button"
            onClick={onOpenAwards}
            className="group flex flex-col justify-between rounded-2xl border border-[#E6E3DC] bg-white p-4 text-left shadow-xs transition hover:border-[#126B72] lg:col-span-1 lg:row-span-1 lg:order-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E3DC] bg-[#F7F6F2] px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#126B72]">
                  <Trophy className="h-3 w-3" />
                  <span>05 · Prestige</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#126B72] transition-transform group-hover:translate-x-0.5" />
              </div>

              <p className="mt-2.5 font-display text-xs font-bold leading-snug text-[#111A1D] sm:text-[13px]">
                🏆 IAMAI Startup of the Year 2015
              </p>
              <p className="mt-1 font-mono text-[10px] font-semibold text-[#126B72]">
                MWC Barcelona · Hall 8 D25
              </p>
            </div>

            <p className="mt-2 font-sans text-xs text-[#526066]">
              Honored from India Digital Awards to Barcelona.
            </p>
          </button>

          {/* CARD 6 (Full-Width 4x1 Strip — lg:order-7): Dual-Row Kinetic Brand Marquee */}
          <div className="marquee-group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E6E3DC] bg-white py-4 shadow-xs sm:col-span-2 lg:col-span-4 lg:order-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                06 · Documented Ecosystem &amp; Carrier Network
              </span>
              <span className="font-sans text-xs text-[#526066]">
                Trusted by 30+ national brands and telecom networks.
              </span>
            </div>

            <div className="space-y-2.5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
              <div className="flex w-max items-center gap-3 animate-marquee-left">
                {[...MARQUEE_ROW_TOP, ...MARQUEE_ROW_TOP].map((item, idx) => (
                  <MarqueeBrandPill key={`row1-${item.name}-${idx}`} item={item} />
                ))}
              </div>

              <div className="flex w-max items-center gap-3 animate-marquee-right">
                {[...MARQUEE_ROW_BOTTOM, ...MARQUEE_ROW_BOTTOM].map((item, idx) => (
                  <MarqueeBrandPill key={`row2-${item.name}-${idx}`} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* CARD 7 (Cinema Poster — Deep Forest Teal #0F282D, lg:order-6): 90-Second Archival Film */}
          <button
            type="button"
            onClick={onOpenExplainer}
            className="group relative flex min-h-[168px] w-full items-center justify-center overflow-hidden rounded-2xl border border-[#0F282D] bg-[#0F282D] text-center shadow-xs sm:col-span-2 lg:col-span-3 lg:row-span-1 lg:order-6"
            aria-label="2014 Film — Watch in 90s"
          >
            <img
              src="/assets/banners/flow-precall.jpg"
              alt="2014 m-AdCall Archival Film Poster"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-45 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F282D]/90 via-[#0F282D]/45 to-[#0F282D]/90" />

            <div className="relative z-10 flex flex-col items-center gap-3 px-4 py-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-[#126B72] text-white shadow-md transition duration-200 group-hover:scale-105 group-hover:bg-[#0D555B]">
                <Play className="ml-0.5 h-6 w-6 fill-current" />
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0F282D]/90 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-white">
                2014 Film · Watch in 90s ▶
              </span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
