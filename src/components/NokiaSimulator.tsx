import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Phone, PhoneOff, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { DEFAULT_DIALER_NUM, SIM_BRAND_KEYS, SIM_CAMPAIGNS } from '../data/simulatorData';
import type { SimBrandKey } from '../data/types';

type LcdScreen = 'screenDial' | 'screenConsent' | 'screenPlaying' | 'screenPostCall';

interface NokiaSimulatorProps {
  isActivePage: boolean;
  consentTriggerTick: number;
  playbackTriggerTick?: number;
  onContactZerva?: () => void;
  onNotify: (title: string, msg: string) => void;
  darkTheme?: boolean;
  embedded?: boolean;
}

const PRECALL_STEPS = [
  { step: 1, short: 'Dialer', full: 'Dial Any Number' },
  { step: 2, short: 'Opt-In', full: 'Opt-In Consent' },
  { step: 3, short: 'HD Ad', full: 'HD Ad Playback' },
  { step: 4, short: 'Reward', full: 'Instant Reward' },
  { step: 5, short: 'Call', full: 'Call Connects' },
  { step: 6, short: 'Ends', full: 'Call Ends' },
  { step: 7, short: 'Landing', full: 'Post-Call Landing' },
];

const T9_KEYS: { ch: string; sub: string; boldLarge?: boolean }[] = [
  { ch: '1', sub: 'oo' },
  { ch: '2', sub: 'ABC' },
  { ch: '3', sub: 'DEF' },
  { ch: '4', sub: 'GHI' },
  { ch: '5', sub: 'JKL' },
  { ch: '6', sub: 'MNO' },
  { ch: '7', sub: 'PQRS' },
  { ch: '8', sub: 'TUV' },
  { ch: '9', sub: 'WXYZ' },
  { ch: '*', sub: '+', boldLarge: true },
  { ch: '0', sub: '␣' },
  { ch: '#', sub: '⇧' },
];

export function NokiaSimulator({
  isActivePage,
  consentTriggerTick,
  playbackTriggerTick = 0,
  onContactZerva,
  onNotify,
  darkTheme = false,
  embedded = false,
}: NokiaSimulatorProps) {
  const [activeBrand, setActiveBrand] = useState<SimBrandKey>('rexton');
  const [poorNet, setPoorNet] = useState(false);
  const [pts, setPts] = useState(120);
  const [dailyCount, setDailyCount] = useState(1);
  const [currentScreen, setCurrentScreen] = useState<LcdScreen>('screenDial');
  const [flowStep, setFlowStep] = useState<number>(1);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [customDialDigits, setCustomDialDigits] = useState('');
  const [consentFocusIdx, setConsentFocusIdx] = useState<0 | 1>(0);
  const [postFocusIdx, setPostFocusIdx] = useState<0 | 1>(0);
  const [postStatusLabel, setPostStatusLabel] = useState('Call ended · +25 pts credited');
  const [adMuted, setAdMuted] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);

  const [adProgressPct, setAdProgressPct] = useState(0);
  const [countdownSec, setCountdownSec] = useState(47);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [useVideoStage, setUseVideoStage] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const playTimerRef = useRef<number | null>(null);
  const campaign = SIM_CAMPAIGNS[activeBrand];

  const stopAdMedia = () => {
    if (playTimerRef.current !== null) {
      window.clearInterval(playTimerRef.current);
      window.clearTimeout(playTimerRef.current);
      playTimerRef.current = null;
    }
    const vid = videoRef.current;
    if (vid) {
      try {
        vid.pause();
        vid.currentTime = 0;
      } catch {
        // Ignore pause error
      }
    }
    setUseVideoStage(false);
    setVideoPaused(false);
  };

  useEffect(() => {
    if (!isActivePage) stopAdMedia();
    return () => stopAdMedia();
  }, [isActivePage]);

  useEffect(() => {
    if (consentTriggerTick > 0) {
      stopAdMedia();
      setHasInteracted(true);
      setConsentFocusIdx(0);
      setCurrentScreen('screenConsent');
      setFlowStep(2);
    }
  }, [consentTriggerTick]);

  useEffect(() => {
    if (playbackTriggerTick > 0) {
      runAdPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playbackTriggerTick]);

  const showScreen = (screen: LcdScreen, explicitStep?: number) => {
    setCurrentScreen(screen);
    if (explicitStep) {
      setFlowStep(explicitStep);
    } else if (screen === 'screenDial') {
      setFlowStep(1);
    } else if (screen === 'screenConsent') {
      setFlowStep(2);
    } else if (screen === 'screenPlaying') {
      setFlowStep(3);
    } else if (screen === 'screenPostCall') {
      setFlowStep(7);
    }
    if (screen === 'screenConsent') setConsentFocusIdx(0);
    if (screen === 'screenPostCall') setPostFocusIdx(0);
  };

  const completeAdPlayback = (statusMsg?: string) => {
    stopAdMedia();
    setPts((prev) => prev + 25);
    setDailyCount((prev) => Math.min(5, prev + 1));
    setPostStatusLabel(statusMsg || 'Call ended · +25 pts credited');
    showScreen('screenPostCall', 7);
  };

  const skipToDirectCall = () => {
    stopAdMedia();
    setPostStatusLabel('Call connected directly');
    showScreen('screenPostCall', 5);
  };

  const runAdPlayback = () => {
    stopAdMedia();
    setHasInteracted(true);
    showScreen('screenPlaying', 3);
    setAdProgressPct(0);
    setElapsedSec(0);
    setCountdownSec(campaign.durationFallbackSec || 40);

    if (campaign.video) {
      setUseVideoStage(true);
      window.requestAnimationFrame(() => {
        const vid = videoRef.current;
        if (!vid) return;
        const encodedSrc = encodeURI(campaign.video);
        if (vid.getAttribute('src') !== encodedSrc) {
          vid.setAttribute('src', encodedSrc);
          vid.load();
        }
        vid.currentTime = 0;
        vid.muted = adMuted;
        vid.play().catch(() => {
          vid.muted = true;
          setAdMuted(true);
          vid.play().catch(() => {});
        });
      });
      return;
    }

    // Visual preview fallback when video path is omitted
    const durMs = 3600;
    let ms = 0;
    setCountdownSec(4);
    playTimerRef.current = window.setInterval(() => {
      ms += 50;
      const ratio = Math.min(ms / durMs, 1);
      const pct = Math.round(ratio * 100);
      setAdProgressPct(pct);
      setCountdownSec(Math.max(1, Math.ceil((durMs - ms) / 1000)));
      if (pct >= 80 && ratio < 1) setFlowStep(4);
      if (ratio >= 1) completeAdPlayback('Call ended · +25 pts credited');
    }, 50);
  };

  const handleJumpToStep = (step: number) => {
    setHasInteracted(true);
    if (step === 1) {
      stopAdMedia();
      showScreen('screenDial', 1);
      return;
    }
    if (step === 2) {
      stopAdMedia();
      showScreen('screenConsent', 2);
      return;
    }
    if (step === 3) {
      runAdPlayback();
      return;
    }
    stopAdMedia();
    if (step === 4) {
      setPts((prev) => prev + 25);
      setDailyCount((prev) => Math.min(5, prev + 1));
      setPostStatusLabel('Reward credited · +25 pts');
      showScreen('screenPostCall', 4);
      return;
    }
    if (step === 5) {
      setPostStatusLabel('Voice call connected · 00:42');
      showScreen('screenPostCall', 5);
      return;
    }
    if (step === 6) {
      setPostStatusLabel('Call ended · Wallet updated');
      showScreen('screenPostCall', 6);
      return;
    }
    setPostStatusLabel('Call ended · +25 pts credited');
    showScreen('screenPostCall', 7);
  };

  const toggleAudioMute = () => {
    const next = !adMuted;
    setAdMuted(next);
    if (videoRef.current) videoRef.current.muted = next;
    onNotify(next ? 'Audio Muted' : 'Audio On', next ? 'Ad audio muted via Soft Key.' : 'Ad audio active.');
  };

  const cycleSimBrand = (delta: number) => {
    const idx = SIM_BRAND_KEYS.indexOf(activeBrand);
    const nextKey = SIM_BRAND_KEYS[(idx + delta + SIM_BRAND_KEYS.length) % SIM_BRAND_KEYS.length];
    setActiveBrand(nextKey);
    const nextItem = SIM_CAMPAIGNS[nextKey];
    onNotify('Campaign Selected', `${nextItem.brand} — ${nextItem.title}`);
  };

  const triggerPostCardCta = () => {
    onNotify(campaign.brand, `Post-call CPVV action triggered: ${campaign.cta}`);
  };

  const skipAfterSec = campaign.skipAfterSec || 10;
  const remainingToSkip = Math.max(0, Math.ceil(skipAfterSec - elapsedSec));
  const canSkip = remainingToSkip === 0;

  const handleSkipAdTrigger = (source: 'soft' | 'end') => {
    if (currentScreen === 'screenPlaying') {
      if (useVideoStage) {
        if (canSkip) {
          completeAdPlayback('Ad skipped after 10s · +25 pts credited');
        } else {
          onNotify('Please Wait', `Skip ad in ${remainingToSkip}.`);
        }
      } else {
        completeAdPlayback('Ad skipped · +25 pts credited');
      }
      return;
    }
    if (currentScreen === 'screenConsent') {
      if (source === 'end') {
        stopAdMedia();
        showScreen('screenDial');
      } else {
        skipToDirectCall();
      }
      return;
    }
    if (currentScreen === 'screenPostCall') {
      stopAdMedia();
      showScreen('screenDial');
      return;
    }
    if (currentScreen === 'screenDial') {
      setCustomDialDigits('');
    }
  };

  const handleOkOrCallKey = (source: 'ok' | 'call') => {
    setHasInteracted(true);
    if (currentScreen === 'screenDial') {
      stopAdMedia();
      showScreen('screenConsent');
      return;
    }
    if (currentScreen === 'screenConsent') {
      if (source === 'call' || consentFocusIdx === 0) runAdPlayback();
      else skipToDirectCall();
      return;
    }
    if (currentScreen === 'screenPlaying') {
      const vid = videoRef.current;
      if (vid && useVideoStage) {
        if (source === 'call' || vid.paused) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
      return;
    }
    if (currentScreen === 'screenPostCall') {
      if (source === 'call' || postFocusIdx === 1) {
        stopAdMedia();
        showScreen('screenDial');
      } else {
        triggerPostCardCta();
      }
    }
  };

  const handleDpadDirection = (dir: 'up' | 'down' | 'left' | 'right') => {
    setHasInteracted(true);
    if (dir === 'up' || dir === 'down') {
      if (currentScreen === 'screenConsent') {
        setConsentFocusIdx((prev) => (prev === 0 ? 1 : 0));
      } else if (currentScreen === 'screenPostCall') {
        setPostFocusIdx((prev) => (prev === 0 ? 1 : 0));
      } else if (currentScreen === 'screenDial') {
        cycleSimBrand(dir === 'up' ? -1 : 1);
      }
      return;
    }

    if (currentScreen === 'screenDial' || currentScreen === 'screenConsent') {
      cycleSimBrand(dir === 'left' ? -1 : 1);
    } else if (currentScreen === 'screenPlaying' && dir === 'left') {
      const vid = videoRef.current;
      if (vid && useVideoStage) {
        vid.currentTime = Math.max(0, (vid.currentTime || 0) - 3);
      }
    }
  };

  const handleT9Click = (ch: string) => {
    setHasInteracted(true);
    if (currentScreen === 'screenDial') {
      setCustomDialDigits((prev) => (ch === '#' ? '' : prev.length < 13 ? prev + ch : prev));
      return;
    }
    if (currentScreen === 'screenConsent') {
      if (ch === '1') runAdPlayback();
      else if (ch === '2') skipToDirectCall();
      else if (ch === '#') showScreen('screenDial');
      return;
    }
    if (currentScreen === 'screenPlaying') {
      if (ch === '0') toggleAudioMute();
      else if (ch === '5') handleOkOrCallKey('ok');
      return;
    }
    if (currentScreen === 'screenPostCall') {
      if (ch === '1') triggerPostCardCta();
      else if (ch === '2' || ch === '#') {
        stopAdMedia();
        showScreen('screenDial');
      }
    }
  };

  const softCenterLabel =
    currentScreen === 'screenDial'
      ? 'Call'
      : currentScreen === 'screenConsent'
      ? consentFocusIdx === 0
        ? 'Watch'
        : 'Skip'
      : currentScreen === 'screenPlaying'
      ? videoPaused
        ? 'Play'
        : 'Pause'
      : postFocusIdx === 0
      ? 'Claim'
      : 'New Call';

  const softRightLabel =
    currentScreen === 'screenDial'
      ? customDialDigits
        ? 'Clear'
        : 'Reset'
      : currentScreen === 'screenConsent'
      ? 'Skip'
      : currentScreen === 'screenPlaying'
      ? useVideoStage && !canSkip
        ? `Skip ${remainingToSkip}`
        : 'Skip Ad'
      : 'End';

  return (
    <div
      id="s40Exhibit"
      className={
        embedded
          ? 'grid gap-6 p-4 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-7'
          : `grid gap-8 border-b py-7 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-9 ${
              darkTheme ? 'border-white/10' : 'border-[#E6E3DC]'
            }`
      }
    >
      {/* COL 1: ARCHIVED CAMPAIGN SELECTOR & 2G NETWORK SIMULATION */}
      <div className="flex min-w-0 flex-col lg:col-span-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={`text-xs font-semibold ${darkTheme ? 'text-[#FF5E3A]' : 'text-[#126B72]'}`}>
              Interactive Archive Exhibit · Opt-In System Demo
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                darkTheme
                  ? 'border-[#FF5E3A]/35 bg-[#FF5E3A]/15 text-[#FF8A6F]'
                  : 'border-[#E6E3DC] bg-white text-[#126B72]'
              }`}
            >
              Engineered for Pre-4G India
            </span>
          </div>
          <h2 className={`mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl ${darkTheme ? 'text-white' : 'text-[#111A1D]'}`}>
            Experience the 7-Step PreCall Flow
          </h2>
          <p className={`mt-2 text-sm leading-relaxed ${darkTheme ? 'text-white/70' : 'text-inkMuted'}`}>
            {darkTheme ? (
              <>
                Select a campaign, toggle <strong className="text-white">2G EDGE</strong>, and press{' '}
                <strong className="text-white">Call</strong> to test playback.
              </>
            ) : (
              <>
                Select a documented 2012–2015 campaign, toggle <strong>2G EDGE</strong> compression mode, and press the
                green <strong>Call</strong> key or <strong>Place Call</strong> to inspect how HD commercials played
                before outgoing calls.
              </>
            )}
          </p>

          {/* Brand Selector List */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {SIM_BRAND_KEYS.map((key) => {
              const item = SIM_CAMPAIGNS[key];
              const isSel = key === activeBrand;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    const wasPlaying = currentScreen === 'screenPlaying';
                    const shouldResetFlow = wasPlaying || flowStep === 7 || currentScreen === 'screenPostCall';
                    setHasInteracted(true);
                    stopAdMedia();
                    setActiveBrand(key);
                    if (shouldResetFlow) showScreen('screenDial', 1);
                  }}
                  className={
                    isSel
                      ? darkTheme
                        ? 'sim-brand-btn flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-[#FF5E3A] bg-[#FF5E3A]/15 px-3.5 py-2.5 text-left text-white shadow-[0_0_24px_-10px_rgba(255,94,58,0.45)] transition'
                        : 'sim-brand-btn flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-[#126B72] bg-[#126B72] px-3.5 py-2.5 text-left text-white shadow-xs transition'
                      : darkTheme
                      ? 'sim-brand-btn flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left text-white backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.08]'
                      : 'sim-brand-btn flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-[#E6E3DC] bg-white px-3.5 py-2.5 text-left text-[#111A1D] shadow-xs transition hover:border-[#126B72]/60'
                  }
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <img
                      src={item.img}
                      alt={item.selectorTitle}
                      className={`h-11 w-14 shrink-0 rounded-lg object-cover object-center ring-1 ${
                        isSel ? 'ring-white/25' : darkTheme ? 'ring-white/15' : 'ring-black/10'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block whitespace-normal font-display text-sm font-semibold leading-snug line-clamp-2">
                        {item.selectorTitle}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs ${
                          isSel
                            ? darkTheme
                              ? 'text-white/80'
                              : 'text-white/85'
                            : darkTheme
                            ? 'text-white/60'
                            : 'text-[#526066]'
                        }`}
                      >
                        {item.selectorSub}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 text-xs ${
                      isSel
                        ? darkTheme
                          ? 'font-semibold text-[#FF5E3A]'
                          : 'font-semibold text-white'
                        : darkTheme
                        ? 'font-medium text-white/60'
                        : 'font-medium text-[#526066]'
                    }`}
                  >
                    {isSel ? 'Active' : 'Preview'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Network Switcher Box */}
        <div
          className={
            darkTheme
              ? 'relative z-10 mt-5 rounded-xl border border-white/12 bg-white/[0.04] p-4 backdrop-blur-md'
              : poorNet
              ? 'relative z-10 mt-5 rounded-xl border border-[#126B72] bg-[#EAF6F9] p-4 shadow-xs transition-colors'
              : 'relative z-10 mt-5 rounded-xl border border-[#E6E3DC] bg-white p-4 shadow-xs transition-colors'
          }
        >
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className={`text-xs font-medium ${darkTheme ? 'text-white/60' : 'text-[#526066]'}`}>
                  Network Simulation
                </p>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold ${
                    darkTheme
                      ? 'bg-[#00F5D4]/15 text-[#00F5D4]'
                      : poorNet
                      ? 'bg-[#126B72] text-white'
                      : 'bg-[#F7F6F2] text-[#126B72]'
                  }`}
                >
                  {poorNet ? '2G EDGE ACTIVE' : 'Symbian · Java · S40'}
                </span>
              </div>
              <p
                className={`mt-0.5 font-display text-sm font-semibold ${
                  darkTheme ? 'text-white' : poorNet ? 'text-[#126B72]' : 'text-[#111A1D]'
                }`}
              >
                {poorNet ? '2G Poor Signal — Low Bandwidth Mode' : '4G LTE — Standard Network'}
              </p>
            </div>
            <button
              type="button"
              aria-pressed={poorNet}
              onClick={() => setPoorNet((prev) => !prev)}
              className={
                darkTheme
                  ? 'relative z-10 min-h-[44px] w-full shrink-0 cursor-pointer touch-manipulation rounded-lg border border-white/20 bg-white/[0.07] px-3.5 py-2 text-xs font-semibold text-white transition active:scale-[0.98] hover:border-[#FF5E3A] hover:bg-[#FF5E3A] hover:text-white sm:w-auto md:min-h-0'
                  : poorNet
                  ? 'relative z-10 min-h-[44px] w-full shrink-0 cursor-pointer touch-manipulation rounded-lg bg-[#126B72] px-3.5 py-2 text-xs font-bold text-white transition active:scale-[0.98] hover:bg-[#0D555B] sm:w-auto md:min-h-0'
                  : 'relative z-10 min-h-[44px] w-full shrink-0 cursor-pointer touch-manipulation rounded-lg border border-[#E6E3DC] bg-[#F7F6F2] px-3.5 py-2 text-xs font-semibold text-[#111A1D] transition active:scale-[0.98] hover:border-[#126B72] hover:bg-[#126B72] hover:text-white sm:w-auto md:min-h-0'
              }
            >
              {poorNet ? 'Switch to 4G' : 'Switch to 2G'}
            </button>
          </div>
        </div>

        {/* Post-Demo Completion Conversion Card (Step 7 only) */}
        {flowStep === 7 && (
          <div
            className={
              darkTheme
                ? 'prod-screen-enter mt-4 w-full rounded-xl border border-[#00F5D4]/35 bg-[#0A1F26]/90 p-4 backdrop-blur-md shadow-[0_20px_44px_-16px_rgba(0,245,212,0.28)] sm:p-5'
                : 'prod-screen-enter mt-4 w-full rounded-xl border border-[#E6E3DC] bg-white p-4 shadow-xs sm:p-5'
            }
          >
            <div className="flex items-start justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                  darkTheme
                    ? 'border-[#00F5D4]/35 bg-[#00F5D4]/15 text-[#00F5D4]'
                    : 'border-[#E6E3DC] bg-[#F7F6F2] text-[#126B72]'
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${darkTheme ? 'bg-[#00F5D4]' : 'bg-[#126B72]'}`} />
                Step 7/7 Complete · Chapter I → II
              </span>
            </div>
            <p className={`mt-2 font-display text-sm font-bold leading-snug sm:text-[15px] ${darkTheme ? 'text-white' : 'text-[#111A1D]'}`}>
              Engineered for 2G networks in 2012. See what we’re building next with Zerva AI →
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
              <a
                href="https://zerva-ai.pages.dev"
                target="_blank"
                rel="noopener noreferrer"
                className={
                  darkTheme
                    ? 'inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#00F5D4] px-4 py-2 font-display text-xs font-bold text-[#061116] transition hover:bg-[#3BFCE2] sm:flex-none'
                    : 'inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#126B72] px-4 py-2 font-display text-xs font-semibold text-white transition hover:bg-[#0D555B] sm:flex-none'
                }
              >
                <span>Explore Zerva AI</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={runAdPlayback}
                className={
                  darkTheme
                    ? 'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.07] px-3.5 py-2 font-display text-xs font-semibold text-white transition hover:border-[#FF5E3A] hover:text-[#FF5E3A]'
                    : 'inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#E6E3DC] bg-[#F7F6F2] px-3.5 py-2 font-display text-xs font-semibold text-[#111A1D] transition hover:border-[#126B72] hover:text-[#126B72]'
                }
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Demo</span>
              </button>
              {onContactZerva && (
                <button
                  type="button"
                  onClick={onContactZerva}
                  className={`inline-flex min-h-[40px] items-center gap-1 px-1.5 font-display text-xs font-semibold transition hover:underline ${
                    darkTheme ? 'text-[#00F5D4]' : 'text-[#126B72]'
                  }`}
                >
                  <span>IP / Contact</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* COL 2: INTERACTIVE NOKIA S40 FEATURE PHONE + STEP JUMPER */}
      <div className="flex min-w-0 flex-col items-center justify-center lg:col-span-6">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold ${
              darkTheme
                ? 'border-[#FFB703]/35 bg-[#FFB703]/12 text-[#FFB703]'
                : 'border-[#E6E3DC] bg-white text-[#126B72]'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${darkTheme ? 'bg-[#FFB703]' : 'bg-[#126B72]'}`} />
            Interactive Artifact · Pre-Jio 2G Era (2012–2015)
          </span>
        </div>

        {/* Mobile Horizontal / Tablet-Desktop Wrapped Step Jumper (< xl) */}
        <div
          className="mb-3.5 flex w-full flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-wrap md:justify-center md:overflow-visible md:pb-0 xl:hidden"
          role="tablist"
          aria-label="PreCall 7-Step Flow Progress"
        >
          {PRECALL_STEPS.map((item) => {
            const active = flowStep === item.step;
            const isMintReward = item.step === 4 || item.step === 7;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleJumpToStep(item.step)}
                className={
                  active
                    ? darkTheme
                      ? isMintReward
                        ? 'inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#00F5D4] bg-[#00F5D4] px-2.5 py-1 font-mono text-[10.5px] font-bold text-[#061116] shadow-[0_0_16px_-4px_rgba(0,245,212,0.65)] transition'
                        : 'inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#FF5E3A] bg-[#FF5E3A] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white shadow-[0_0_16px_-4px_rgba(255,94,58,0.6)] transition'
                      : 'inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#126B72] bg-[#126B72] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white shadow-xs transition'
                    : darkTheme
                    ? 'inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[10.5px] font-medium text-white/75 transition hover:border-[#FF5E3A] hover:text-white'
                    : 'inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E6E3DC] bg-white px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#526066] transition hover:border-[#126B72] hover:text-[#126B72]'
                }
              >
                <span className="font-bold">{item.step}</span>
                <span>{item.short}</span>
              </button>
            );
          })}
        </div>

        <div className="flex w-full flex-col items-center justify-center gap-5 xl:flex-row xl:items-start">
          {/* Desktop Vertical Step 1 -> 7 Rail (xl and above) */}
          <div
            className="hidden w-44 shrink-0 flex-col gap-1.5 pt-2 xl:flex"
            role="tablist"
            aria-label="PreCall 7-Step Desktop Navigator"
          >
            <span
              className={`px-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                darkTheme ? 'text-white/55' : 'text-[#526066]'
              }`}
            >
              Jump Step 1 → 7
            </span>
            {PRECALL_STEPS.map((item) => {
              const active = flowStep === item.step;
              const isMintReward = item.step === 4 || item.step === 7;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleJumpToStep(item.step)}
                  className={
                    active
                      ? darkTheme
                        ? isMintReward
                          ? 'flex items-center gap-2.5 rounded-xl border border-[#00F5D4] bg-[#00F5D4]/15 px-3 py-2 text-left shadow-[0_0_20px_-8px_rgba(0,245,212,0.5)] transition'
                          : 'flex items-center gap-2.5 rounded-xl border border-[#FF5E3A] bg-[#FF5E3A]/15 px-3 py-2 text-left shadow-[0_0_20px_-8px_rgba(255,94,58,0.5)] transition'
                        : 'flex items-center gap-2.5 rounded-xl border border-[#126B72] bg-white px-3 py-2 text-left shadow-xs transition'
                      : darkTheme
                      ? 'flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left transition hover:border-white/25 hover:bg-white/[0.08]'
                      : 'flex items-center gap-2.5 rounded-xl border border-[#E6E3DC] bg-white/90 px-3 py-2 text-left transition hover:border-[#126B72]/60 hover:bg-white'
                  }
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[10px] font-bold ${
                      active
                        ? darkTheme
                          ? isMintReward
                            ? 'bg-[#00F5D4] text-[#061116]'
                            : 'bg-[#FF5E3A] text-white'
                          : 'bg-[#126B72] text-white'
                        : darkTheme
                        ? 'bg-white/10 text-white/65'
                        : 'bg-[#F7F6F2] text-[#526066]'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    className={`truncate font-display text-xs ${
                      active
                        ? darkTheme
                          ? 'font-bold text-white'
                          : 'font-bold text-[#111A1D]'
                        : darkTheme
                        ? 'font-medium text-white/70'
                        : 'font-medium text-[#526066]'
                    }`}
                  >
                    {item.short}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="nokia-chassis relative mx-auto w-full max-w-[324px] rounded-t-[2.25rem] rounded-b-[2.75rem] border border-[#4b5463]/70 px-3.5 pt-3.5 pb-4 text-paper xl:mx-0">
          <div className="pointer-events-none absolute inset-1.5 rounded-t-[2rem] rounded-b-[2.45rem] border border-white/[0.07]" />

          {/* Top Earpiece & Emblem */}
          <div className="relative z-10 flex flex-col items-center pb-2.5">
            <div className="flex items-center gap-1.5 rounded-full bg-[#0c0f14] px-3 py-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.9)]">
              <span className="h-1 w-2 rounded-full bg-[#363d47]" />
              <span className="h-1 w-2.5 rounded-full bg-[#363d47]" />
              <span className="h-1 w-2.5 rounded-full bg-[#363d47]" />
              <span className="h-1 w-2 rounded-full bg-[#363d47]" />
            </div>
            <div className="mt-2 flex w-full items-center justify-center">
              <span className="rounded px-2 py-0.5 font-display text-[10px] font-bold tracking-[0.22em] text-[#cfd7e3] drop-shadow-[0_1px_1px_rgba(0,0,0,0.85)]">
                m-AdCall
              </span>
            </div>
          </div>

          {/* Recessed TFT LCD Screen */}
          <div className="nokia-chrome-bezel rounded-xl p-[2px]">
            <div className="pointer-events-none select-none cursor-default relative flex h-[282px] flex-col overflow-hidden rounded-[10px] border-2 border-[#0b0e12] bg-[#0a131b] text-paper shadow-[inset_0_2px_10px_rgba(0,0,0,0.9)]">
              <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />
              <div className="nokia-lcd-scanlines pointer-events-none absolute inset-0 z-30" />

              {/* Status Bar */}
              <div className="z-20 flex h-6 shrink-0 items-center justify-between border-b border-white/15 bg-[#10212e] px-2.5 font-mono text-[9.5px]">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-end gap-[1.5px]" aria-label="Signal Strength">
                    <span className="h-1 w-[2.5px] bg-limePulse" />
                    <span className="h-1.5 w-[2.5px] bg-limePulse" />
                    <span className={`h-2 w-[2.5px] ${poorNet ? 'bg-white/20' : 'bg-limePulse'}`} />
                    <span className={`h-2.5 w-[2.5px] ${poorNet ? 'bg-white/20' : 'bg-limePulse'}`} />
                  </span>
                  <span
                    className={
                      poorNet
                        ? 'rounded-[3px] bg-tangerine/25 px-1.5 py-[1px] font-bold tracking-tight text-tangerine'
                        : 'rounded-[3px] bg-limePulse/20 px-1.5 py-[1px] font-bold tracking-tight text-limePulse'
                    }
                  >
                    {poorNet ? '2G · GPRS' : '2G · EDGE'}
                  </span>
                </div>
                <span className="font-semibold tracking-wider text-paper/75">S40</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-limePulse tabular-nums">{pts} pts</span>
                  <span className="inline-flex items-center" title="Battery Full">
                    <span className="inline-flex gap-[1px] rounded-[2px] border border-paper/55 bg-black/40 p-[1px]">
                      <span className="h-1.5 w-1 bg-limePulse" />
                      <span className="h-1.5 w-1 bg-limePulse" />
                      <span className="h-1.5 w-1 bg-limePulse" />
                    </span>
                    <span className="h-1.5 w-[2px] rounded-r-[1px] bg-paper/55" />
                  </span>
                </div>
              </div>

              {/* Screen 1: Dialer */}
              {currentScreen === 'screenDial' && (
                <div className="flex flex-1 flex-col justify-between p-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-tangerine">
                      Step 1/7 · Dialer
                    </span>
                    <span className="font-mono text-[9px] text-paper/55">T9 Ready</span>
                  </div>

                  <div className="my-auto flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-tangerine/40 bg-cobalt/35 font-display text-sm font-bold text-white">
                      AS
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-sm font-bold text-white">Aarav Sharma</h3>
                      <p className="truncate font-mono text-[11px] text-limePulse">
                        {customDialDigits || DEFAULT_DIALER_NUM}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5">
                      <div className="flex justify-between font-mono text-[9px]">
                        <span className="text-paper/65">Daily Cap</span>
                        <span className="font-semibold text-limePulse">{dailyCount} / 5 today</span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-[2px] bg-white/10">
                        <div className="segmented-fill h-full transition-all duration-300" style={{ width: `${dailyCount * 20}%` }} />
                      </div>
                    </div>

                    <div className="flex w-full items-center justify-center gap-1.5 rounded-md bg-tangerine py-1.5 font-display text-[10.5px] font-bold text-ink">
                      <Phone className="h-3.5 w-3.5 fill-current" />
                      <span>Press Green Call or OK Key</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Screen 2: Opt-In Consent */}
              {currentScreen === 'screenConsent' && (
                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <span className="inline-block rounded bg-tangerine px-2 py-0.5 font-mono text-[9px] font-bold text-ink">
                      Step 2/7 · Opt-In Menu
                    </span>
                    <h3 className="mt-1.5 font-display text-[13px] font-bold leading-snug text-white">
                      Watch short ad before your call connects?
                    </h3>
                  </div>

                  <div className="rounded-md border border-limePulse/35 bg-limePulse/10 p-2.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                      <span className="truncate font-bold text-paper">{campaign.brand}</span>
                      <span className="shrink-0 rounded bg-limePulse px-1.5 py-0.5 font-bold text-ink">+25 pts</span>
                    </div>
                    <p className="mt-1 truncate font-display text-xs font-bold text-white">{campaign.title}</p>
                    <p className="mt-0.5 font-mono text-[9.5px] text-limePulse">
                      {poorNet ? '2G GPRS Weak Signal · Still Zero Buffer' : '2G EDGE Pre-Cached · Zero Buffer'}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div
                      className={
                        consentFocusIdx === 0
                          ? 'flex w-full items-center justify-between rounded-md bg-tangerine px-2.5 py-1.5 font-display text-[10.5px] font-bold text-ink ring-1 ring-white/85'
                          : 'flex w-full items-center justify-between rounded-md border border-tangerine/50 px-2.5 py-1.5 font-display text-[10.5px] font-semibold text-tangerine'
                      }
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Play className="h-3 w-3 fill-current" /> 1 · Watch HD &amp; Earn +25 Pts
                      </span>
                      <span className="font-mono text-[9px]">OK</span>
                    </div>
                    <div
                      className={
                        consentFocusIdx === 1
                          ? 'flex w-full items-center justify-between rounded-md bg-tangerine px-2.5 py-1 font-sans text-[10px] font-bold text-ink ring-1 ring-white/85'
                          : 'flex w-full items-center justify-between rounded-md border border-white/25 px-2.5 py-1 font-sans text-[10px] font-medium text-paper/80'
                      }
                    >
                      <span>2 · Skip to Call Directly</span>
                      <span className="font-mono text-[9px] opacity-60">▲▼</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Screen 3: Playing */}
              <div
                className={`${
                  currentScreen === 'screenPlaying' ? 'flex' : 'hidden'
                } relative flex-1 flex-col justify-between overflow-hidden bg-[#060c11]`}
              >
                <div
                  className={
                    useVideoStage
                      ? 'pointer-events-none absolute inset-0 bg-black'
                      : `scan-sweep pointer-events-none absolute inset-0 bg-gradient-to-br ${campaign.bg}`
                  }
                >
                  {!useVideoStage && campaign.img && (
                    <img src={campaign.img} alt={campaign.brand} className="h-full w-full object-cover opacity-85" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/50" />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-2 bg-black/80 px-2.5 py-1 font-mono text-[9.5px]">
                  <span className="font-semibold text-limePulse">2G Smooth Stream</span>
                  <div className="flex items-center gap-1.5">
                    {useVideoStage && (
                      <div className="inline-flex h-4 w-5 items-center justify-center rounded bg-white/10 text-white">
                        {adMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                      </div>
                    )}
                    <span className="rounded bg-white/15 px-1.5 py-[1px] font-bold text-white tabular-nums">
                      {countdownSec}s
                    </span>
                  </div>
                </div>

                <div
                  className={`${
                    useVideoStage ? 'flex' : 'hidden'
                  } relative z-10 flex-1 items-center justify-center overflow-hidden bg-black`}
                >
                  <video
                    ref={videoRef}
                    playsInline
                    preload="metadata"
                    poster={campaign.img}
                    onLoadedMetadata={() => {
                      const vid = videoRef.current;
                      if (!vid) return;
                      const dur = vid.duration && isFinite(vid.duration) ? vid.duration : campaign.durationFallbackSec;
                      setCountdownSec(Math.max(0, Math.ceil(dur - (vid.currentTime || 0))));
                    }}
                    onTimeUpdate={() => {
                      const vid = videoRef.current;
                      if (!vid) return;
                      const cur = vid.currentTime || 0;
                      const dur = vid.duration && isFinite(vid.duration) ? vid.duration : campaign.durationFallbackSec;
                      const pct = Math.min(100, Math.round((cur / dur) * 100));
                      setElapsedSec(cur);
                      setAdProgressPct(pct);
                      setCountdownSec(Math.max(0, Math.ceil(dur - cur)));
                      if (pct >= 80 && flowStep !== 4) setFlowStep(4);
                    }}
                    onPlay={() => setVideoPaused(false)}
                    onPause={() => setVideoPaused(true)}
                    onEnded={() => completeAdPlayback('Ad completed · +25 pts credited')}
                    onError={() => {
                      onNotify('Playback Fallback', 'Video stream unavailable; switching to preview mode.');
                      stopAdMedia();
                      playTimerRef.current = window.setTimeout(
                        () => completeAdPlayback('Preview ended · +25 pts credited'),
                        1500
                      );
                    }}
                    className="h-full max-h-[126px] w-full bg-black object-contain"
                  />

                  {useVideoStage && (
                    <div
                      className={
                        canSkip
                          ? 'inline-flex absolute bottom-1.5 right-0 z-20 items-center gap-1 rounded-l border border-r-0 border-white bg-surfaceWhite px-3 py-1 font-sans text-[10px] font-bold text-ink shadow-xl'
                          : 'inline-flex absolute bottom-1.5 right-0 z-20 items-center gap-1 rounded-l border border-r-0 border-white/30 bg-black/85 px-2.5 py-1 font-sans text-[10px] font-semibold text-paper/95 shadow backdrop-blur-sm'
                      }
                    >
                      <span className="tabular-nums">{canSkip ? 'Skip Ad' : `Skip ad in ${remainingToSkip}`}</span>
                      {canSkip && <SkipForward className="h-3 w-3" />}
                    </div>
                  )}
                </div>

                <div className="relative z-10 bg-black/90 px-2.5 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[9px] font-bold uppercase tracking-wider text-limePulse">
                      {campaign.brand}
                    </span>
                  </div>
                  <h4 className="truncate font-display text-xs font-bold leading-tight text-white">{campaign.headline}</h4>
                  <p className="truncate text-[9.5px] text-paper/70">{campaign.desc}</p>
                  <div className="mt-1.5">
                    <div className="flex justify-between font-mono text-[8.5px] text-paper/80">
                      <span>CREDITING REWARD POINTS</span>
                      <span className="font-bold text-limePulse tabular-nums">{adProgressPct}%</span>
                    </div>
                    <div className="mt-0.5 h-2 w-full overflow-hidden rounded-[2px] border border-white/15 bg-[#0d1922] p-[1px]">
                      <div className="segmented-fill h-full transition-all duration-100" style={{ width: `${adProgressPct}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Screen 4: Post-Call Card */}
              {currentScreen === 'screenPostCall' && (
                <div className="flex flex-1 flex-col justify-between p-3">
                  <div>
                    <div className="flex items-center justify-between rounded border border-limePulse/35 bg-limePulse/10 px-2 py-1 font-mono text-[9px] text-limePulse">
                      <span className="truncate">{postStatusLabel}</span>
                      <span className="shrink-0 pl-1">01:18</span>
                    </div>
                    <div className="mt-2 rounded-md border border-white/15 bg-white/[0.04] p-2.5">
                      <span className="font-mono text-[9px] font-semibold text-tangerine">
                        Step {flowStep >= 4 ? flowStep : 7}/7 ·{' '}
                        {flowStep === 4
                          ? 'Instant Reward'
                          : flowStep === 5
                          ? 'Call Connects'
                          : flowStep === 6
                          ? 'Call Ends'
                          : 'Post-Call CPVV'}
                      </span>
                      <h4 className="mt-0.5 truncate font-display text-xs font-bold text-white">{campaign.postTitle}</h4>
                      <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-paper/75">{campaign.postDesc}</p>
                      <div
                        className={
                          postFocusIdx === 0
                            ? 'mt-2 flex w-full items-center justify-between rounded bg-surfaceWhite px-2.5 py-1.5 font-display text-[10.5px] font-bold text-ink ring-2 ring-limePulse'
                            : 'mt-2 flex w-full items-center justify-between rounded bg-white/15 px-2.5 py-1.5 font-display text-[10.5px] font-semibold text-white'
                        }
                      >
                        <span>{campaign.cta}</span>
                        <span className="font-mono text-[9px] text-cobalt">OK</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className={
                      postFocusIdx === 1
                        ? 'flex w-full items-center justify-between rounded bg-tangerine px-2.5 py-1 text-[10px] font-bold text-ink ring-1 ring-white'
                        : 'flex w-full items-center justify-between rounded border border-white/20 px-2.5 py-1 text-[10px] font-medium text-paper/80'
                    }
                  >
                    <span>2 · New Call</span>
                    <span className="font-mono text-[9px] opacity-60">Red Key</span>
                  </div>
                </div>
              )}

              {/* Soft-Key Footer */}
              <div className="z-20 flex h-5 shrink-0 items-center justify-between border-t border-white/15 bg-[#0f2130] px-2.5 font-mono text-[9.5px] font-bold">
                <span className="w-16 truncate text-left text-tangerine">{adMuted ? 'Sound' : 'Mute'}</span>
                <span className="text-center text-white">{softCenterLabel}</span>
                <span className="w-16 truncate text-right text-limePulse">{softRightLabel}</span>
              </div>
            </div>
          </div>

          {/* Physical Hardware Cluster */}
          <div className="relative z-10 mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-1">
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                title="Left Soft Key — Toggle Mute / Sound"
                aria-label="Left Soft Key"
                onClick={toggleAudioMute}
                className="flex h-9 items-center justify-center rounded-t-md rounded-b-lg border border-white/20 bg-gradient-to-b from-[#4c5563] to-[#262c35] shadow-md transition active:translate-y-[1px] md:h-6"
              >
                <span className="h-[2.5px] w-7 rounded-full bg-[#b8c6d8]" />
              </button>
              <div className="relative">
                {!hasInteracted && currentScreen === 'screenDial' && (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1 rounded-lg border-2 border-emerald-400/80 animate-ping"
                    />
                    <div
                      role="status"
                      className="pointer-events-none absolute -top-9 left-0 z-30 whitespace-nowrap rounded-md border border-emerald-300/60 bg-charcoal px-2 py-1 font-mono text-[9.5px] font-semibold text-limePulse shadow-lg"
                    >
                      Tap Call to test 2G playback
                      <span className="absolute -bottom-1 left-4 h-2 w-2 rotate-45 border-r border-b border-emerald-300/60 bg-charcoal" />
                    </div>
                  </>
                )}
                <button
                  type="button"
                  title="Call Key — Start / Watch / Play"
                  aria-label="Green Call Key"
                  onClick={() => handleOkOrCallKey('call')}
                  className="relative z-10 flex h-11 w-full items-center justify-center rounded-md border border-emerald-300/40 bg-gradient-to-b from-emerald-500 to-emerald-700 text-white shadow-md transition hover:brightness-110 active:translate-y-[1px] md:h-7"
                >
                  <Phone className="h-3.5 w-3.5 fill-current" />
                </button>
              </div>
            </div>

            <div className="nokia-dpad-ring relative flex h-20 w-20 items-center justify-center rounded-[18px] md:h-16 md:w-16 md:rounded-[16px]">
              <button
                type="button"
                title="D-Pad Up"
                aria-label="D-Pad Up"
                onClick={() => handleDpadDirection('up')}
                className="absolute top-0 left-1/2 flex h-5 w-8 -translate-x-1/2 items-center justify-center rounded-t-md text-[8px] font-bold text-[#141a22] transition hover:text-white md:h-4 md:w-7"
              >
                ▲
              </button>
              <button
                type="button"
                title="D-Pad Down"
                aria-label="D-Pad Down"
                onClick={() => handleDpadDirection('down')}
                className="absolute bottom-0 left-1/2 flex h-5 w-8 -translate-x-1/2 items-center justify-center rounded-b-md text-[8px] font-bold text-[#141a22] transition hover:text-white md:h-4 md:w-7"
              >
                ▼
              </button>
              <button
                type="button"
                title="D-Pad Left — Previous Campaign"
                aria-label="D-Pad Left"
                onClick={() => handleDpadDirection('left')}
                className="absolute left-0 top-1/2 flex h-8 w-5 -translate-y-1/2 items-center justify-center rounded-l-md text-[8px] font-bold text-[#141a22] transition hover:text-white md:h-7 md:w-4"
              >
                ◀
              </button>
              <button
                type="button"
                title="D-Pad Right — Next Campaign"
                aria-label="D-Pad Right"
                onClick={() => handleDpadDirection('right')}
                className="absolute right-0 top-1/2 flex h-8 w-5 -translate-y-1/2 items-center justify-center rounded-r-md text-[8px] font-bold text-[#141a22] transition hover:text-white md:h-7 md:w-4"
              >
                ▶
              </button>
              <button
                type="button"
                title="Center OK Key"
                aria-label="Center OK Key"
                onClick={() => handleOkOrCallKey('ok')}
                className="relative z-10 flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/25 bg-gradient-to-b from-[#495260] to-[#232830] font-mono text-[9px] font-bold text-[#e2ecf8] shadow-inner transition hover:brightness-125 active:translate-y-[1px] md:h-8 md:w-8 md:rounded-[9px]"
              >
                OK
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                title="Right Soft Key — Skip Ad / Cancel"
                aria-label="Right Soft Key"
                onClick={() => handleSkipAdTrigger('soft')}
                className="flex h-9 items-center justify-center rounded-t-md rounded-b-lg border border-white/20 bg-gradient-to-b from-[#4c5563] to-[#262c35] shadow-md transition active:translate-y-[1px] md:h-6"
              >
                <span className="h-[2.5px] w-7 rounded-full bg-[#b8c6d8]" />
              </button>
              <button
                type="button"
                title="Red End Key — Skip Ad / End Call"
                aria-label="Red End Key"
                onClick={() => handleSkipAdTrigger('end')}
                className="flex h-11 items-center justify-center rounded-md border border-red-300/40 bg-gradient-to-b from-red-500 to-red-700 text-white shadow-md transition hover:brightness-110 active:translate-y-[1px] md:h-7"
              >
                <PhoneOff className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* T9 Numeric Keypad */}
          <div className="relative z-10 mt-2.5 rounded-t-xl rounded-b-[2rem] border border-[#0f141a] bg-[#0e151f] p-2 shadow-[inset_0_2px_6px_rgba(0,0,0,0.8)]">
            <div className="grid grid-cols-3 gap-1.5">
              {T9_KEYS.map((k) => (
                <button
                  key={k.ch}
                  type="button"
                  onClick={() => handleT9Click(k.ch)}
                  aria-label={`Key ${k.ch}`}
                  className="nokia-dome-key flex h-11 items-baseline justify-center gap-1 rounded-[9px] border border-[#4a5a70]/45 px-2 transition active:translate-y-[1px] md:h-8"
                >
                  <span className={`font-display ${k.boldLarge ? 'text-sm' : 'text-xs'} font-bold text-[#e4f0ff]`}>
                    {k.ch}
                  </span>
                  <span className="font-mono text-[7.5px] tracking-tight text-[#7ebcf2]/80">{k.sub}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
