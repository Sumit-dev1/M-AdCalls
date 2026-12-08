(() => {
  const DATA = window.M_ADCALL_DATA;
  if (!DATA) return;

  const {
    SIM_DATA,
    HOME_BANNERS,
    EXPLAINER_VIDEO,
    LANES,
    STRATEGIC_PARTNER_GROUPS,
    BRAND_PARTNERS,
    ADDITIONAL_ADVERTISERS,
    CAMPAIGNS,
    PEOPLE_DATA,
    CORPORATE_GOVERNANCE,
    PRESS_OUTLETS_STRIP,
    PRESS,
    OFFICES,
    MODEL_NAMES
  } = DATA;

  const VALID_PAGES = new Set(['home', 'products', 'adcart', 'partners', 'about', 'whats-new', 'media', 'mwc', 'contact']);
  function normalizeRouteKey(raw) {
    const clean = String(raw || '').replace(/^#/, '').replace(/^\/+|\/+$/g, '').toLowerCase();
    if (clean === 'whats-new' || clean === 'whatsnew' || clean === 'zerva' || clean === 'zerva-ai') return 'whats-new';
    return VALID_PAGES.has(clean) ? clean : '';
  }
  let currentPage = 'home';
  let activeBrand = 'rexton';
  let poorNet = false;
  let pts = 120;
  let dailyCount = 1;
  let playTimer = null;
  let slideIdx = 0;
  let slideInterval = null;
  let activeModel = 'CPV';
  let campFilter = 'all';
  let pressFilter = 'all';
  let activeDossier = null;
  let activeWnStep = 0;
  let toastTimeout = null;

  function notify(title, msg) {
    const titleEl = document.getElementById('toastTitle');
    const msgEl = document.getElementById('toastMsg');
    const t = document.getElementById('toast');
    if (!titleEl || !msgEl || !t) return;
    titleEl.textContent = title;
    msgEl.textContent = msg;
    t.classList.remove('hidden');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => t.classList.add('hidden'), 3600);
  }

  // ---- MULTI-PAGE NAVIGATION CONTROLLER ----
  function switchPage(pageKey, opts = {}) {
    currentPage = VALID_PAGES.has(pageKey) ? pageKey : 'home';
    const sections = document.querySelectorAll('[data-page-section]');
    sections.forEach(sec => {
      sec.classList.toggle('hidden', sec.dataset.pageSection !== currentPage);
    });

    // Sync hash cleanly without triggering scroll jumps or file:// security warnings
    try {
      if (window.history && window.history.replaceState && window.location.hash !== `#${currentPage}`) {
        window.history.replaceState(null, '', `#${currentPage}`);
      }
    } catch (_) { }

    // Update desktop nav active indicators
    document.querySelectorAll('.page-nav-btn').forEach(btn => {
      const p = btn.dataset.page;
      const groupList = (btn.dataset.navGroup || p || '').split(',').map(x => x.trim());
      const hasChevron = Boolean(btn.querySelector('svg, [data-lucide]'));
      const hasDot = Boolean(btn.querySelector('[data-nav-dot]'));
      const active = groupList.includes(currentPage);
      const baseLayout = hasChevron
        ? ' inline-flex items-center gap-1'
        : (hasDot ? ' inline-flex items-center gap-1.5' : '');
      btn.className = active
        ? `page-nav-btn${baseLayout} border-b-2 border-cobalt pb-1 font-semibold text-ink transition-colors`
        : `page-nav-btn${baseLayout} border-b-2 border-transparent pb-1 hover:text-cobalt transition-colors`;
    });

    // Update mobile nav highlight
    document.querySelectorAll('.mobile-page-btn').forEach(btn => {
      if (btn.dataset.page === 'contact' || btn.dataset.page === 'partners' && btn.classList.contains('bg-tangerine')) return;
      const active = btn.dataset.page === currentPage;
      btn.classList.toggle('text-cobalt', active);
    });

    // Stop playing ad video or product stepper auto-play if navigating away
    if (currentPage !== 'home') stopAdMedia();
    if (currentPage !== 'products' && typeof stopProdAutoPlay === 'function') stopProdAutoPlay();
    if (currentPage === 'whats-new' && typeof syncAllScaledIframes === 'function') {
      requestAnimationFrame(syncAllScaledIframes);
    }

    if (opts.scrollToId) {
      const target = document.getElementById(opts.scrollToId);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (!opts.skipScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (window.lucide) lucide.createIcons();
  }
  window.switchPage = switchPage;

  function navigateToSection(sectionKey, sectionId) {
    switchPage(sectionKey, { scrollToId: sectionId });
  }

  // ---- SIMULATOR ----
  let currentScreen = 'screenDial';
  const DEFAULT_DIALER_NUM = '+91 98260 44108';
  let customDialDigits = '';
  let consentFocusIdx = 0; // 0 = Watch HD, 1 = Skip Directly
  let postFocusIdx = 0;    // 0 = Brand CTA, 1 = New Call

  function getScreenSoftCenterLabel() {
    if (currentScreen === 'screenDial') return 'Call';
    if (currentScreen === 'screenConsent') return consentFocusIdx === 0 ? 'Watch' : 'Skip';
    if (currentScreen === 'screenPlaying') {
      const video = document.getElementById('adVideoPlayer');
      return video && video.paused ? 'Play' : 'Pause';
    }
    return postFocusIdx === 0 ? 'Claim' : 'New Call';
  }

  function syncLcdMenuHighlights() {
    const acceptEl = document.getElementById('acceptWatchBtn');
    const skipEl = document.getElementById('skipWatchBtn');
    if (acceptEl && skipEl) {
      if (consentFocusIdx === 0) {
        acceptEl.className = 'flex w-full items-center justify-between rounded-md bg-tangerine px-2.5 py-1.5 font-display text-[10.5px] font-bold text-ink ring-1 ring-white/85';
        skipEl.className = 'flex w-full items-center justify-between rounded-md border border-white/25 px-2.5 py-1 font-sans text-[10px] font-medium text-paper/80';
      } else {
        acceptEl.className = 'flex w-full items-center justify-between rounded-md border border-tangerine/50 px-2.5 py-1.5 font-display text-[10.5px] font-semibold text-tangerine';
        skipEl.className = 'flex w-full items-center justify-between rounded-md bg-tangerine px-2.5 py-1 font-sans text-[10px] font-bold text-ink ring-1 ring-white/85';
      }
    }

    const ctaEl = document.getElementById('postCardCtaBtn');
    const resetEl = document.getElementById('resetSimBtn');
    if (ctaEl && resetEl) {
      if (postFocusIdx === 0) {
        ctaEl.className = 'mt-2 flex w-full items-center justify-between rounded bg-surfaceWhite px-2.5 py-1.5 font-display text-[10.5px] font-bold text-ink ring-2 ring-limePulse';
        resetEl.className = 'flex w-full items-center justify-between rounded border border-white/20 px-2.5 py-1 text-[10px] font-medium text-paper/80';
      } else {
        ctaEl.className = 'mt-2 flex w-full items-center justify-between rounded bg-white/15 px-2.5 py-1.5 font-display text-[10.5px] font-semibold text-white';
        resetEl.className = 'flex w-full items-center justify-between rounded bg-tangerine px-2.5 py-1 text-[10px] font-bold text-ink ring-1 ring-white';
      }
    }
  }

  function syncSoftKeyLabels() {
    const left = document.getElementById('softLeftLabel');
    const center = document.getElementById('softCenterLabel');
    const right = document.getElementById('softRightLabel');
    if (left) left.textContent = adMuted ? 'Sound' : 'Mute';
    if (center) center.textContent = getScreenSoftCenterLabel();
    if (right) {
      if (currentScreen === 'screenDial') right.textContent = customDialDigits ? 'Clear' : 'Reset';
      else if (currentScreen === 'screenConsent') right.textContent = 'Skip';
      else if (currentScreen === 'screenPlaying') {
        const skipBtn = document.getElementById('skipAdBtn');
        const skipTxt = document.getElementById('skipAdBtnText');
        if (skipBtn && !skipBtn.classList.contains('hidden')) {
          right.textContent = skipBtn.disabled && skipTxt ? skipTxt.textContent.replace('Skip ad in ', 'Skip ') : 'Skip Ad';
        } else {
          right.textContent = 'Skip Ad';
        }
      } else {
        right.textContent = 'End';
      }
    }
  }

  function showScreen(id) {
    currentScreen = id;
    if (id === 'screenConsent') consentFocusIdx = 0;
    if (id === 'screenPostCall') postFocusIdx = 0;
    ['screenDial', 'screenConsent', 'screenPlaying', 'screenPostCall'].forEach(s => {
      const el = document.getElementById(s);
      if (!el) return;
      if (s === id) { el.classList.remove('hidden'); el.classList.add('flex'); }
      else { el.classList.add('hidden'); el.classList.remove('flex'); }
    });
    syncLcdMenuHighlights();
    syncSoftKeyLabels();
  }

  function syncSimBrand() {
    const b = SIM_DATA[activeBrand];
    if (!b) return;
    document.getElementById('consentBrand').textContent = b.brand;
    document.getElementById('consentTitle').textContent = b.title;
    document.getElementById('playingBrand').textContent = b.brand;
    document.getElementById('playingTitle').textContent = b.headline;
    document.getElementById('playingDesc').textContent = b.desc;
    document.getElementById('postCardTitle').textContent = b.postTitle;
    document.getElementById('postCardDesc').textContent = b.postDesc;
    document.getElementById('postCardCtaText').textContent = b.cta;

    const img = document.getElementById('videoFrameImg');
    const backdrop = document.getElementById('videoBackdrop');
    if (b.img) { img.src = b.img; img.classList.remove('hidden'); }
    else { img.classList.add('hidden'); }
    backdrop.className = 'scan-sweep absolute inset-0 bg-gradient-to-br ' + b.bg;

    document.querySelectorAll('.sim-brand-btn').forEach(btn => {
      const isSel = btn.dataset.brand === activeBrand;
      const badge = btn.querySelector('.brand-status');
      const sub = btn.querySelector('.brand-sub');
      if (isSel) {
        btn.className = 'sim-brand-btn flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-charcoal bg-charcoal px-3.5 py-2.5 text-left text-paper card-soft transition';
        badge.textContent = 'Active';
        badge.className = 'brand-status shrink-0 text-xs font-semibold text-limePulse';
        sub.className = 'brand-sub mt-0.5 block text-xs text-paper/70';
      } else {
        btn.className = 'sim-brand-btn flex min-h-[44px] w-full min-w-0 items-center justify-between gap-3 rounded-xl border hairline bg-surfaceWhite px-3.5 py-2.5 text-left text-ink card-soft card-soft-hover';
        badge.textContent = 'Preview';
        badge.className = 'brand-status shrink-0 text-xs font-medium text-inkMuted';
        sub.className = 'brand-sub mt-0.5 block text-xs text-inkMuted';
      }
    });
  }

  function syncNetUI() {
    const desc = document.getElementById('netStatusDesc');
    const btn = document.getElementById('networkToggleBtn');
    const pill = document.getElementById('phoneNetPill');
    const note = document.getElementById('consentNetNote');
    const tag = document.getElementById('streamQualityTag');
    const sig3 = document.getElementById('sigBar3');
    const sig4 = document.getElementById('sigBar4');
    if (poorNet) {
      desc.textContent = '2G Poor Signal — Low Bandwidth Mode';
      btn.textContent = 'Switch to 4G';
      pill.textContent = '2G · GPRS';
      pill.className = 'rounded-[3px] bg-tangerine/25 px-1.5 py-[1px] font-bold tracking-tight text-tangerine';
      if (sig3) sig3.className = 'h-2 w-[2.5px] bg-white/20';
      if (sig4) sig4.className = 'h-2.5 w-[2.5px] bg-white/20';
      note.textContent = '2G GPRS Weak Signal · Still Zero Buffer';
      tag.textContent = '2G Smooth Stream';
    } else {
      desc.textContent = '4G LTE — Standard Network';
      btn.textContent = 'Switch to 2G';
      pill.textContent = '2G · EDGE';
      pill.className = 'rounded-[3px] bg-limePulse/20 px-1.5 py-[1px] font-bold tracking-tight text-limePulse';
      if (sig3) sig3.className = 'h-2 w-[2.5px] bg-limePulse';
      if (sig4) sig4.className = 'h-2.5 w-[2.5px] bg-limePulse';
      note.textContent = '2G EDGE Pre-Cached · Zero Buffer';
      tag.textContent = '2G Smooth Stream';
    }
  }

  let adMuted = false;

  function syncAudioIcon() {
    const btn = document.getElementById('adAudioToggleBtn');
    if (!btn) return;
    btn.innerHTML = `<i data-lucide="${adMuted ? 'volume-x' : 'volume-2'}" class="h-3 w-3"></i>`;
    btn.setAttribute('aria-label', adMuted ? 'Unmute ad sound' : 'Mute ad sound');
    syncSoftKeyLabels();
    if (window.lucide) lucide.createIcons();
  }

  function toggleAudioMute() {
    const video = document.getElementById('adVideoPlayer');
    adMuted = !adMuted;
    if (video) video.muted = adMuted;
    syncAudioIcon();
    notify(adMuted ? 'Audio Muted' : 'Audio On', adMuted ? 'Ad audio muted via Soft Key.' : 'Ad audio active.');
  }

  function stopAdMedia() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    const video = document.getElementById('adVideoPlayer');
    const stage = document.getElementById('adVideoStage');
    const skipBtn = document.getElementById('skipAdBtn');
    const audioBtn = document.getElementById('adAudioToggleBtn');
    if (video) {
      video.onended = null;
      video.ontimeupdate = null;
      video.onerror = null;
      try {
        video.pause();
        video.currentTime = 0;
      } catch (_) { }
      video.classList.add('hidden');
    }
    if (stage) { stage.classList.add('hidden'); stage.classList.remove('flex'); }
    if (skipBtn) { skipBtn.classList.add('hidden'); skipBtn.classList.remove('inline-flex'); }
    if (audioBtn) { audioBtn.classList.add('hidden'); audioBtn.classList.remove('inline-flex'); }
  }

  function completeAdPlayback(statusMsg) {
    stopAdMedia();
    pts += 25;
    dailyCount = Math.min(5, dailyCount + 1);
    document.getElementById('walletPts').textContent = String(pts);
    document.getElementById('capLabel').textContent = dailyCount + ' / 5 today';
    document.getElementById('capBar').style.width = (dailyCount * 20) + '%';
    document.getElementById('postStatusLabel').textContent = statusMsg || 'Call ended · +25 pts credited';
    showScreen('screenPostCall');
  }

  function updateSkipButtonUI(elapsedSec, skipAfterSec) {
    const skipBtn = document.getElementById('skipAdBtn');
    const skipTxt = document.getElementById('skipAdBtnText');
    const skipIcon = document.getElementById('skipAdIcon');
    if (!skipBtn || !skipTxt) return;

    const remainingToSkip = Math.max(0, Math.ceil(skipAfterSec - elapsedSec));
    skipBtn.classList.remove('hidden');
    if (remainingToSkip > 0) {
      skipBtn.disabled = true;
      skipBtn.className = 'inline-flex absolute bottom-1.5 right-0 z-20 items-center gap-1 rounded-l border border-r-0 border-white/30 bg-black/85 px-2.5 py-1 font-sans text-[10px] font-semibold text-paper/95 shadow backdrop-blur-sm transition disabled:cursor-default';
      skipTxt.textContent = `Skip ad in ${remainingToSkip}`;
      if (skipIcon) skipIcon.classList.add('hidden');
    } else {
      skipBtn.disabled = false;
      skipBtn.className = 'inline-flex absolute bottom-1.5 right-0 z-20 cursor-pointer items-center gap-1 rounded-l border border-r-0 border-white bg-surfaceWhite px-3 py-1 font-sans text-[10px] font-bold text-ink shadow-xl transition hover:bg-tangerine';
      skipTxt.textContent = 'Skip Ad';
      if (skipIcon) skipIcon.classList.remove('hidden');
    }
    syncSoftKeyLabels();
  }

  function cycleSimBrand(delta) {
    const keys = Object.keys(SIM_DATA);
    const idx = keys.indexOf(activeBrand);
    const nextIdx = (idx + delta + keys.length) % keys.length;
    activeBrand = keys[nextIdx];
    syncSimBrand();
    notify('Campaign Selected', SIM_DATA[activeBrand].brand + ' — ' + SIM_DATA[activeBrand].title);
  }

  function skipToDirectCall() {
    stopAdMedia();
    document.getElementById('postStatusLabel').textContent = 'Call connected directly';
    showScreen('screenPostCall');
  }

  function triggerPostCardCta() {
    const b = SIM_DATA[activeBrand];
    if (b) notify(b.brand, 'Post-call CPVV action triggered: ' + b.cta);
  }

  function handleDpadDirection(dir) {
    if (dir === 'up' || dir === 'down') {
      if (currentScreen === 'screenConsent') {
        consentFocusIdx = consentFocusIdx === 0 ? 1 : 0;
        syncLcdMenuHighlights();
        syncSoftKeyLabels();
      } else if (currentScreen === 'screenPostCall') {
        postFocusIdx = postFocusIdx === 0 ? 1 : 0;
        syncLcdMenuHighlights();
        syncSoftKeyLabels();
      } else if (currentScreen === 'screenDial') {
        cycleSimBrand(dir === 'up' ? -1 : 1);
      }
      return;
    }

    if (dir === 'left' || dir === 'right') {
      if (currentScreen === 'screenDial' || currentScreen === 'screenConsent') {
        cycleSimBrand(dir === 'left' ? -1 : 1);
      } else if (currentScreen === 'screenPlaying') {
        const video = document.getElementById('adVideoPlayer');
        if (video && !video.classList.contains('hidden') && dir === 'left') {
          video.currentTime = Math.max(0, (video.currentTime || 0) - 3);
        }
      }
    }
  }

  function handleSkipAdTrigger(source) {
    if (currentScreen === 'screenPlaying') {
      const btn = document.getElementById('skipAdBtn');
      if (btn && !btn.classList.contains('hidden')) {
        if (!btn.disabled) {
          completeAdPlayback('Ad skipped after 10s · +25 pts credited');
        } else {
          const skipTxt = document.getElementById('skipAdBtnText');
          notify('Please Wait', (skipTxt ? skipTxt.textContent : 'Skip ad unlocks after 10s') + '.');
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
      customDialDigits = '';
      const numEl = document.getElementById('dialerNum');
      if (numEl) numEl.textContent = DEFAULT_DIALER_NUM;
      syncSoftKeyLabels();
    }
  }

  function handleOkOrCallKey(source) {
    if (currentScreen === 'screenDial') {
      stopAdMedia();
      syncSimBrand();
      showScreen('screenConsent');
      return;
    }
    if (currentScreen === 'screenConsent') {
      if (source === 'call' || consentFocusIdx === 0) {
        runAdPlayback();
      } else {
        skipToDirectCall();
      }
      return;
    }
    if (currentScreen === 'screenPlaying') {
      const video = document.getElementById('adVideoPlayer');
      if (video && !video.classList.contains('hidden')) {
        if (source === 'call') {
          if (video.paused) video.play().catch(() => { });
        } else if (video.paused) {
          video.play().catch(() => { });
        } else {
          video.pause();
        }
        syncSoftKeyLabels();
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
  }

  function runAdPlayback() {
    stopAdMedia();
    syncSimBrand();
    showScreen('screenPlaying');

    const b = SIM_DATA[activeBrand];
    const fill = document.getElementById('adProgressFill');
    const txt = document.getElementById('adProgressTxt');
    const cd = document.getElementById('adCountdown');
    const backdrop = document.getElementById('videoBackdrop');
    const img = document.getElementById('videoFrameImg');
    const video = document.getElementById('adVideoPlayer');
    const stage = document.getElementById('adVideoStage');
    const audioBtn = document.getElementById('adAudioToggleBtn');

    fill.style.width = '0%';
    txt.textContent = '0%';

    // Real MP4 playback path (e.g. SsangYong Rexton with 10s YouTube-style Skip Ad)
    if (b && b.video && video && stage) {
      const skipDelay = b.skipAfterSec || 10;
      if (backdrop) backdrop.className = 'pointer-events-none absolute inset-0 bg-black';
      if (img) img.classList.add('hidden');
      stage.classList.remove('hidden');
      stage.classList.add('flex');
      if (audioBtn) {
        audioBtn.classList.remove('hidden');
        audioBtn.classList.add('inline-flex');
      }

      const encodedSrc = encodeURI(b.video);
      video.poster = b.img || '';
      if (video.getAttribute('src') !== encodedSrc) {
        video.setAttribute('src', encodedSrc);
        if (typeof video.load === 'function') video.load();
      }
      video.currentTime = 0;
      video.muted = adMuted;
      video.classList.remove('hidden');
      syncAudioIcon();

      const updateVideoHud = () => {
        const cur = video.currentTime || 0;
        const dur = (video.duration && isFinite(video.duration)) ? video.duration : (b.durationFallbackSec || 40);
        const pct = Math.min(100, Math.round((cur / dur) * 100));
        fill.style.width = pct + '%';
        txt.textContent = pct + '%';
        cd.textContent = Math.max(0, Math.ceil(dur - cur)) + 's';
        updateSkipButtonUI(cur, skipDelay);
      };

      updateVideoHud();
      if (window.lucide) lucide.createIcons();

      video.onloadedmetadata = updateVideoHud;
      video.ontimeupdate = updateVideoHud;
      video.onplay = syncSoftKeyLabels;
      video.onpause = syncSoftKeyLabels;
      video.onended = () => completeAdPlayback('Ad completed · +25 pts credited');
      video.onerror = () => {
        notify('Playback Fallback', 'Video stream unavailable; switching to preview mode.');
        stopAdMedia();
        if (img && b.img) { img.src = b.img; img.classList.remove('hidden'); }
        playTimer = setTimeout(() => completeAdPlayback('Preview ended · +25 pts credited'), 1500);
      };

      playTimer = setInterval(updateVideoHud, 200);

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Browsers that block unmuted play fall back seamlessly to muted
          video.muted = true;
          adMuted = true;
          syncAudioIcon();
          video.play().catch(() => { });
        });
      }
      return;
    }

    // Visual preview fallback for non-video campaigns (KFC, YRF, Goibibo)
    backdrop.className = 'scan-sweep pointer-events-none absolute inset-0 bg-gradient-to-br ' + (b ? b.bg : 'from-zinc-900 to-black');
    if (img && b && b.img) { img.src = b.img; img.classList.remove('hidden'); }
    let ms = 0;
    const dur = 3600;
    cd.textContent = '4s';

    playTimer = setInterval(() => {
      ms += 50;
      const r = Math.min(ms / dur, 1);
      fill.style.width = Math.round(r * 100) + '%';
      txt.textContent = Math.round(r * 100) + '%';
      cd.textContent = Math.max(1, Math.ceil((dur - ms) / 1000)) + 's';
      if (r >= 1) {
        completeAdPlayback('Call ended · +25 pts credited');
      }
    }, 50);
  }

  // ---- HOME HIGHLIGHTS CAROUSEL (Legacy Guard) ----
  function renderSlide(idx) {
    if (!document.getElementById('slideBadge')) return;
    slideIdx = (idx + HOME_BANNERS.length) % HOME_BANNERS.length;
    const s = HOME_BANNERS[slideIdx];
    document.getElementById('slideBadge').textContent = s.badge;
    document.getElementById('slideImg').src = s.img;
    document.getElementById('slideImg').alt = s.title;
    document.getElementById('slideTitle').textContent = s.title;
    document.getElementById('slideDesc').textContent = s.desc;
    document.getElementById('slideActionBtn').textContent = s.actionLabel;

    document.getElementById('slideDots').innerHTML = HOME_BANNERS.map((b, i) => `
      <button type="button" data-slide-dot="${i}" aria-label="Show highlight ${i + 1}: ${b.title}"
        class="inline-flex min-h-[44px] min-w-[28px] items-center justify-center md:min-h-0 md:min-w-0">
        <span class="block h-2 rounded-full transition-all ${i === slideIdx ? 'w-6 bg-cobalt' : 'w-2 bg-sageBorder hover:bg-inkMuted'}"></span>
      </button>
    `).join('');

    document.querySelectorAll('[data-slide-dot]').forEach(dot => {
      dot.addEventListener('click', () => {
        if (slideInterval) clearInterval(slideInterval);
        renderSlide(Number(dot.dataset.slideDot));
      });
    });
  }

  // ---- PRODUCT LANES & 16-SCREEN STEP-SYNCED PHONE MOCKUP ----
  let activeLaneKey = 'precall';
  let activeStepIdx = 0;
  let prodAutoPlayTimer = null;

  function stopProdAutoPlay() {
    if (prodAutoPlayTimer) {
      clearInterval(prodAutoPlayTimer);
      prodAutoPlayTimer = null;
    }
    const btn = document.getElementById('autoPlayStepsBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      btn.className = 'inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border hairline bg-surfaceWhite px-3.5 font-mono text-[11px] font-semibold text-cobalt transition hover:border-cobalt md:min-h-0 md:h-8 md:px-3';
      btn.innerHTML = '<i data-lucide="play" class="h-3 w-3"></i><span>Auto-Play</span>';
      if (window.lucide) lucide.createIcons();
    }
  }

  function startProdAutoPlay() {
    stopProdAutoPlay();
    const btn = document.getElementById('autoPlayStepsBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', 'true');
      btn.className = 'inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cobalt bg-cobalt px-3.5 font-mono text-[11px] font-semibold text-white transition md:min-h-0 md:h-8 md:px-3';
      btn.innerHTML = '<i data-lucide="pause" class="h-3 w-3"></i><span>Pause Demo</span>';
      if (window.lucide) lucide.createIcons();
    }

    prodAutoPlayTimer = setInterval(() => {
      activeStepIdx++;
      renderActiveStep();
    }, 2600);
  }

  function getProductPhoneScreenHtml(laneKey, stepIdx) {
    // 16 bespoke high-contrast HTML/Tailwind/Lucide/SVG screens
    if (laneKey === 'precall') {
      switch (stepIdx) {
        case 0: // Step 1: Dial Any Number
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#111F2C] p-3 text-paper">
              <div class="text-center pt-1">
                <span class="font-mono text-[9px] uppercase tracking-wider text-tangerine">Step 01 · Mobile Dialer</span>
                <p class="mt-2 font-mono text-base font-bold tracking-wide text-white tabular-nums">+91 98260 44108</p>
                <p class="text-[10px] text-limePulse">Aarav Sharma · Mobile</p>
              </div>
              <div class="grid grid-cols-3 gap-1.5 my-2">
                ${['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(d =>
            `<div class="flex h-8 items-center justify-center rounded-lg bg-white/[0.07] font-display text-xs font-bold text-white/90">${d}</div>`
          ).join('')}
              </div>
              <div class="flex justify-center pb-1">
                <span class="relative flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg ring-4 ring-emerald-500/25">
                  <i data-lucide="phone" class="h-5 w-5 fill-current"></i>
                </span>
              </div>
            </div>`;
        case 1: // Step 2: Opt-In Prompt
          return `
            <div class="prod-screen-enter relative flex flex-1 flex-col justify-end rounded-2xl bg-[#0D1822] p-2.5 text-paper">
              <div class="mb-auto pt-3 text-center opacity-40">
                <p class="font-mono text-sm font-bold">+91 98260 44108</p>
                <p class="text-[10px]">Dialing...</p>
              </div>
              <div class="rounded-2xl border border-white/15 bg-[#172836] p-3.5 shadow-xl">
                <div class="flex items-center justify-between text-[9px] font-mono">
                  <span class="rounded bg-tangerine/20 px-2 py-0.5 font-bold text-tangerine">OPT-IN OFFER</span>
                  <span class="rounded bg-limePulse px-1.5 py-0.5 font-bold text-ink">+25 Pts</span>
                </div>
                <h5 class="mt-2.5 font-serif text-sm font-bold leading-snug text-white">Watch a short HD ad before your call?</h5>
                <p class="mt-1 text-[10px] text-paper/70">Pre-cached · Smooth 2G playback</p>
                <div class="mt-3 space-y-1.5">
                  <div class="flex w-full items-center justify-center gap-1.5 rounded-lg bg-tangerine py-2 font-display text-[11px] font-bold text-ink">
                    <i data-lucide="play" class="h-3 w-3 fill-current"></i>
                    <span>Watch &amp; Earn +25 Pts</span>
                  </div>
                  <div class="w-full rounded-lg border border-white/20 py-1.5 text-center font-sans text-[10px] text-paper/80">
                    Skip to Call
                  </div>
                </div>
              </div>
            </div>`;
        case 2: // Step 3: HD Video Ad (2G Ready)
          return `
            <div class="prod-screen-enter relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#1B2B3A] via-[#0F1B26] to-black p-3 text-paper">
              <div class="flex items-center justify-between text-[9px] font-mono">
                <span class="inline-flex items-center gap-1 rounded bg-limePulse/20 px-2 py-0.5 font-bold text-limePulse">
                  <i data-lucide="wifi" class="h-2.5 w-2.5"></i> 2G Smooth Stream
                </span>
                <span class="rounded bg-black/60 px-2 py-0.5 text-white tabular-nums">0:15</span>
              </div>
              <div class="my-auto overflow-hidden rounded-xl border border-white/15 bg-black/50 shadow-lg">
                <div class="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img src="assets/campaigns/rexton.jpg" alt="Mahindra SsangYong Rexton SUV" class="h-full w-full object-cover object-center" />
                  <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"></div>
                  <span class="absolute left-2 top-2 rounded-full bg-charcoal/90 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-wider text-limePulse shadow ring-1 ring-white/15">MAHINDRA &amp; MAHINDRA</span>
                  <span class="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded border border-white/35 bg-black/80 px-2 py-0.5 font-mono text-[9px] font-semibold text-white">
                    Skip in 10s
                  </span>
                </div>
                <div class="px-3 py-2.5 text-center">
                  <p class="font-serif text-base font-bold leading-tight text-white">SsangYong Rexton</p>
                  <p class="mt-0.5 text-[10px] text-paper/75">Full-Screen HD Brand Story</p>
                </div>
              </div>
              <div>
                <div class="flex justify-between font-mono text-[9px] text-paper/75">
                  <span>PLAYING AD</span><span>68%</span>
                </div>
                <div class="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div class="h-full w-2/3 rounded-full bg-limePulse"></div>
                </div>
              </div>
            </div>`;
        case 3: // Step 4: Reward Credited
          return `
            <div class="prod-screen-enter flex flex-1 flex-col items-center justify-center rounded-2xl bg-[#0F202D] p-4 text-center text-paper">
              <div class="flex h-14 w-14 items-center justify-center rounded-full bg-limePulse text-ink shadow-lg ring-8 ring-limePulse/15">
                <i data-lucide="check" class="h-7 w-7"></i>
              </div>
              <span class="mt-4 rounded-full bg-limePulse/15 px-3 py-0.5 font-mono text-[9px] font-bold text-limePulse">INSTANT REWARD</span>
              <h5 class="mt-2 font-serif text-lg font-bold text-white">+25 Reward Points</h5>
              <p class="mt-1 text-[11px] leading-snug text-paper/75">or 1 Min Free Talktime Credited to Wallet</p>
              <div class="mt-4 w-full rounded-xl border border-white/10 bg-white/5 p-3 font-mono text-[10px]">
                <div class="flex justify-between text-paper/70"><span>Wallet Balance</span><span class="font-bold text-limePulse">145 pts</span></div>
                <div class="mt-1 flex justify-between text-paper/70"><span>Daily Cap</span><span>2 / 5 used</span></div>
              </div>
            </div>`;
        case 4: // Step 5: Call Connects
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-b from-[#132939] to-[#0B151D] p-4 text-center text-paper">
              <div class="pt-2">
                <span class="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span> CALL CONNECTED
                </span>
                <div class="mx-auto mt-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-tangerine/60 bg-cobalt/40 font-display text-lg font-bold text-white">AS</div>
                <h5 class="mt-2.5 font-display text-sm font-bold text-white">Aarav Sharma</h5>
                <p class="font-mono text-sm font-bold text-limePulse tabular-nums">00:42</p>
              </div>
              <div class="grid grid-cols-3 gap-2 py-2">
                <div class="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2">
                  <i data-lucide="mic-off" class="h-3.5 w-3.5"></i>
                  <span class="text-[9px]">Mute</span>
                </div>
                <div class="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2">
                  <i data-lucide="grid-3x3" class="h-3.5 w-3.5"></i>
                  <span class="text-[9px]">Keypad</span>
                </div>
                <div class="flex flex-col items-center gap-1 rounded-xl bg-white/10 py-2">
                  <i data-lucide="volume-2" class="h-3.5 w-3.5"></i>
                  <span class="text-[9px]">Speaker</span>
                </div>
              </div>
              <div class="flex justify-center pb-1">
                <span class="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
                  <i data-lucide="phone-off" class="h-5 w-5"></i>
                </span>
              </div>
            </div>`;
        case 5: // Step 6: Call Ends
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#0F1B24] p-3.5 text-paper">
              <div class="rounded-xl border border-limePulse/40 bg-limePulse/15 p-3">
                <div class="flex items-start gap-2.5">
                  <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-limePulse text-ink">
                    <i data-lucide="check" class="h-3 w-3"></i>
                  </span>
                  <div class="text-left">
                    <p class="font-display text-[11px] font-bold text-white">Call ended · +25 pts added to wallet.</p>
                    <p class="mt-0.5 font-mono text-[9px] text-limePulse">Duration 01:18 · Balance: 145 pts</p>
                  </div>
                </div>
              </div>
              <div class="my-auto text-center">
                <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-tangerine">
                  <i data-lucide="sparkles" class="h-5 w-5"></i>
                </div>
                <p class="mt-2 font-display text-xs font-semibold text-white">Loading Brand Experience...</p>
                <p class="mt-1 text-[10px] text-paper/60">Opening post-call interactive offer page</p>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div class="h-full w-4/5 rounded-full bg-tangerine"></div>
              </div>
            </div>`;
        case 6: // Step 7: Post-Call Brand Page (CPVV)
        default:
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
              <div>
                <div class="flex items-center justify-between border-b hairline pb-2">
                  <span class="font-display text-[11px] font-bold text-cobalt">Mahindra Rexton</span>
                  <span class="rounded bg-[#E4F4F8] px-1.5 py-0.5 font-mono text-[8px] font-bold text-cobalt">CPVV PAGE</span>
                </div>
                <div class="mt-2.5 rounded-xl bg-gradient-to-br from-charcoal to-[#264656] p-3 text-white">
                  <span class="font-mono text-[8px] uppercase text-limePulse">Interactive Showcase</span>
                  <h5 class="mt-1 font-serif text-sm font-bold leading-tight">Drive the Flagship Rexton SUV</h5>
                  <p class="mt-1 text-[9.5px] text-white/75">Explore specs or schedule a priority test drive near you.</p>
                </div>
                <div class="mt-2.5 grid grid-cols-2 gap-1.5 text-[9.5px]">
                  <div class="rounded-lg border hairline bg-sageMain p-2 font-semibold text-ink">Dealer Locator</div>
                  <div class="rounded-lg border hairline bg-sageMain p-2 font-semibold text-ink">E-Brochure PDF</div>
                </div>
              </div>
              <div class="flex w-full items-center justify-center gap-1.5 rounded-xl bg-cobalt py-2.5 font-display text-[11px] font-bold text-white shadow-sm">
                <span>Claim Offer / Book Now</span>
                <i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i>
              </div>
            </div>`;
      }
    }

    if (laneKey === 'preapp') {
      switch (stepIdx) {
        case 0: // Step 1: Tap Chosen App/Game
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-b from-[#13222E] to-[#0B151D] p-3 text-paper">
              <div class="text-center pt-1">
                <span class="font-mono text-[9px] text-tangerine uppercase">Home Grid · Tap Opt-In App</span>
              </div>
              <div class="grid grid-cols-3 gap-2.5 my-auto px-1">
                ${[
              { name: 'News', icon: 'newspaper', active: false },
              { name: 'Music', icon: 'music', active: false },
              { name: 'Travel', icon: 'plane', active: true },
              { name: 'Chat', icon: 'message-circle', active: false },
              { name: 'Deals', icon: 'tag', active: false },
              { name: 'Games', icon: 'gamepad-2', active: false }
            ].map(app => `
                  <div class="flex flex-col items-center gap-1">
                    <div class="relative flex h-11 w-11 items-center justify-center rounded-xl ${app.active ? 'bg-tangerine text-ink ring-4 ring-tangerine/35 shadow-lg' : 'bg-white/10 text-paper/85'}">
                      <i data-lucide="${app.icon}" class="h-5 w-5"></i>
                      ${app.active ? '<span class="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-limePulse ring-2 ring-[#0B151D]"></span>' : ''}
                    </div>
                    <span class="text-[9px] ${app.active ? 'font-bold text-limePulse' : 'text-paper/70'}">${app.name}</span>
                  </div>
                `).join('')}
              </div>
              <div class="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-center font-mono text-[9px] text-paper/75">
                Ad-Layered: Travel &amp; Games
              </div>
            </div>`;
        case 1: // Step 2: Pre-App Opt-In
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-center rounded-2xl bg-[#101E29] p-3.5 text-paper">
              <div class="rounded-2xl border border-white/15 bg-[#192D3C] p-4 shadow-xl">
                <div class="flex items-center justify-between text-[9px] font-mono">
                  <span class="text-limePulse font-bold">SPONSORED BY BRAND</span>
                  <span class="rounded bg-limePulse px-1.5 py-0.5 font-bold text-ink">+25 Pts</span>
                </div>
                <div class="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-tangerine/20 text-tangerine">
                  <i data-lucide="sparkles" class="h-5 w-5"></i>
                </div>
                <h5 class="mt-2.5 font-serif text-sm font-bold leading-snug text-white">Watch 15s HD ad to earn rewards before launching.</h5>
                <p class="mt-1 text-[10px] text-paper/65">App opens immediately right after viewing.</p>
                <div class="mt-3.5 space-y-1.5">
                  <div class="flex w-full items-center justify-center gap-1 rounded-lg bg-tangerine py-2 font-display text-[11px] font-bold text-ink">
                    <i data-lucide="play" class="h-3 w-3 fill-current"></i> Watch &amp; Launch
                  </div>
                  <div class="rounded-lg border border-white/20 py-1.5 text-center text-[10px] text-paper/75">Open App Without Reward</div>
                </div>
              </div>
            </div>`;
        case 2: // Step 3: Full-Screen Pre-App Ad
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-gradient-to-br from-rose-950 via-red-900 to-[#0B151D] p-3 text-paper">
              <div class="flex items-center justify-between font-mono text-[9px]">
                <span class="rounded bg-black/55 px-2 py-0.5 text-limePulse">PRE-APP VIDEO</span>
                <div class="flex items-center gap-1.5">
                  <span class="flex h-5 w-5 items-center justify-center rounded bg-black/55 text-white">
                    <i data-lucide="volume-2" class="h-3 w-3"></i>
                  </span>
                  <span class="rounded bg-black/55 px-2 py-0.5 font-bold text-white tabular-nums">0:08</span>
                </div>
              </div>
              <div class="my-auto overflow-hidden rounded-xl border border-white/15 bg-black/45 shadow-lg">
                <div class="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <img src="assets/campaigns/kfc.jpg" alt="KFC Rice Bowl's Fab 5" class="h-full w-full object-cover object-center" />
                  <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25"></div>
                  <span class="absolute left-2 top-2 rounded-full bg-red-600/95 px-2.5 py-0.5 font-mono text-[8px] font-bold tracking-wider text-white shadow">KFC INDIA</span>
                </div>
                <div class="px-3 py-2.5 text-center">
                  <h5 class="font-serif text-base font-bold leading-tight text-white">Rice Bowl's Fab 5</h5>
                  <p class="mt-0.5 text-[10px] text-white/80">Starting from ₹55 before meal hours</p>
                </div>
              </div>
              <div>
                <div class="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                  <div class="h-full w-3/4 rounded-full bg-limePulse"></div>
                </div>
                <p class="mt-1.5 text-center font-mono text-[9px] text-paper/75">Launching app shortly...</p>
              </div>
            </div>`;
        case 3: // Step 4: Instant Reward Drop
          return `
            <div class="prod-screen-enter flex flex-1 flex-col items-center justify-center rounded-2xl bg-[#0F202C] p-4 text-center text-paper">
              <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-limePulse to-tangerine text-ink shadow-xl ring-4 ring-limePulse/20">
                <i data-lucide="gift" class="h-7 w-7"></i>
              </span>
              <span class="mt-3 font-mono text-[9px] font-bold uppercase tracking-wider text-limePulse">Instant Reward Drop</span>
              <h5 class="mt-1 font-serif text-lg font-bold text-white">Coupon + Points Unlocked</h5>
              <div class="mt-3 w-full rounded-xl border border-dashed border-limePulse/60 bg-limePulse/10 p-3 font-mono text-[10px]">
                <p class="font-bold text-limePulse">CODE: MADPREAPP25</p>
                <p class="mt-0.5 text-paper/75">+25 Reward Pts Added</p>
              </div>
            </div>`;
        case 4: // Step 5: App Launches Seamlessly
        default:
          return `
            <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
              <div>
                <div class="flex items-center justify-center gap-1.5 rounded-full bg-[#E2F7EE] px-2.5 py-1 font-mono text-[9px] font-bold text-cobalt">
                  <i data-lucide="check-circle-2" class="h-3 w-3 text-emerald-600"></i>
                  <span>+25 pts credited · Enjoy your app</span>
                </div>
                <div class="mt-3 flex items-center justify-between">
                  <h5 class="font-display text-xs font-bold text-ink">Travel Booking App</h5>
                  <i data-lucide="menu" class="h-3.5 w-3.5 text-inkMuted"></i>
                </div>
                <div class="mt-2 rounded-lg border hairline bg-sageMain p-2 text-[10px] text-inkMuted">
                  Where to next? Flights · Hotels · Buses
                </div>
                <div class="mt-2 space-y-1.5">
                  <div class="rounded-lg border hairline p-2.5">
                    <p class="font-display text-[10px] font-bold text-ink">Mumbai → Bengaluru</p>
                    <p class="text-[9px] text-cobalt">Member reward fare available</p>
                  </div>
                  <div class="rounded-lg border hairline p-2.5">
                    <p class="font-display text-[10px] font-bold text-ink">Delhi → Jaipur Express</p>
                    <p class="text-[9px] text-inkMuted">Ready to book seamlessly</p>
                  </div>
                </div>
              </div>
              <div class="rounded-lg bg-charcoal py-1.5 text-center font-mono text-[9px] text-limePulse">
                App Launched Seamlessly
              </div>
            </div>`;
      }
    }

    // Product 3: m-AdCall App, MAd-InApp & Ad Cart (Steps 0..3)
    switch (stepIdx) {
      case 0: // Step 1: Daily Rewards Hub (m-AdCall App)
        return `
          <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#101F2B] p-3 text-paper">
            <div>
              <div class="flex items-center justify-between">
                <span class="font-display text-xs font-bold text-white">m-AdCall Hub</span>
                <span class="rounded bg-tangerine/20 px-2 py-0.5 font-mono text-[8.5px] font-bold text-tangerine">GET / MAD</span>
              </div>
              <div class="mt-2.5 rounded-xl bg-gradient-to-br from-cobalt to-[#11394A] p-3 shadow-md">
                <p class="font-mono text-[9px] text-white/75">TOTAL BALANCE</p>
                <p class="mt-0.5 font-serif text-xl font-bold text-white tabular-nums">1,240 pts</p>
                <div class="mt-2 flex justify-between font-mono text-[9px] text-limePulse">
                  <span>Daily Cap</span><span>2 / 5 today</span>
                </div>
                <div class="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-black/30">
                  <div class="h-full w-2/5 rounded-full bg-limePulse"></div>
                </div>
              </div>
              <p class="mt-3 font-mono text-[9px] uppercase text-paper/65">Featured Brand Reels</p>
              <div class="mt-1.5 space-y-1.5">
                <div class="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-2">
                  <div>
                    <p class="font-display text-[10px] font-bold text-white">YRF — Mardaani</p>
                    <p class="text-[8.5px] text-paper/65">30s HD Trailer</p>
                  </div>
                  <span class="rounded bg-limePulse px-1.5 py-0.5 font-mono text-[9px] font-bold text-ink">+25 pts</span>
                </div>
                <div class="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-2">
                  <div>
                    <p class="font-display text-[10px] font-bold text-white">HTC One Showcase</p>
                    <p class="text-[8.5px] text-paper/65">Interactive Video</p>
                  </div>
                  <span class="rounded bg-limePulse px-1.5 py-0.5 font-mono text-[9px] font-bold text-ink">+25 pts</span>
                </div>
              </div>
            </div>
          </div>`;
      case 1: // Step 2: Native In-App Placement (MAd-InApp)
        return `
          <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
            <div>
              <div class="flex items-center justify-between border-b hairline pb-2">
                <span class="font-display text-xs font-bold text-ink">Partner Content Feed</span>
                <i data-lucide="bell" class="h-3.5 w-3.5 text-inkMuted"></i>
              </div>
              <div class="mt-2.5 rounded-lg border hairline bg-sageMain p-2.5">
                <span class="font-mono text-[8px] text-inkMuted">TOP STORY</span>
                <p class="mt-0.5 font-display text-[10.5px] font-bold text-ink">Cricket &amp; Entertainment Updates</p>
              </div>
              <div class="mt-2.5 rounded-xl border-2 border-cobalt/35 bg-[#EBF7FA] p-2.5">
                <div class="flex items-center justify-between font-mono text-[8px]">
                  <span class="font-bold text-cobalt">SPONSORED · MAd-InApp</span>
                  <span class="rounded bg-limePulse px-1.5 py-0.5 font-bold text-ink">+25 pts</span>
                </div>
                <div class="mt-1.5 flex items-center gap-2.5">
                  <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-charcoal text-limePulse">
                    <i data-lucide="play" class="h-4 w-4 fill-current"></i>
                  </span>
                  <div class="min-w-0">
                    <p class="truncate font-display text-[10.5px] font-bold text-ink">Goibibo App Drive</p>
                    <p class="text-[9px] text-inkMuted">Watch natively inside feed</p>
                  </div>
                </div>
              </div>
              <div class="mt-2.5 rounded-lg border hairline bg-sageMain p-2.5 opacity-75">
                <p class="font-display text-[10px] font-semibold text-ink">Tech Launches This Week</p>
              </div>
            </div>
            <p class="text-center font-mono text-[9px] text-inkMuted">Seamless Partner Feed Integration</p>
          </div>`;
      case 2: // Step 3: Instant Redemption Catalog
        return `
          <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-[#101F2B] p-3 text-paper">
            <div>
              <div class="flex items-center justify-between">
                <span class="font-display text-xs font-bold text-white">Redeem Rewards</span>
                <span class="font-mono text-[9.5px] font-bold text-limePulse">1,240 pts</span>
              </div>
              <div class="mt-3 grid grid-cols-2 gap-2">
                ${[
            { label: 'Free Talktime', sub: 'Mobile Recharge', icon: 'phone-call' },
            { label: 'Discount Coupons', sub: 'Brand Vouchers', icon: 'ticket' },
            { label: 'Brand Gifts', sub: 'Merch &amp; Perks', icon: 'gift' },
            { label: 'Free Trials', sub: 'App &amp; VAS Packs', icon: 'sparkles' }
          ].map(cat => `
                  <div class="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-2.5">
                    <div>
                      <i data-lucide="${cat.icon}" class="h-4 w-4 text-tangerine"></i>
                      <p class="mt-1.5 font-display text-[10px] font-bold text-white leading-tight">${cat.label}</p>
                      <p class="text-[8.5px] text-paper/65">${cat.sub}</p>
                    </div>
                    <span class="mt-2 rounded bg-limePulse py-1 text-center font-mono text-[9px] font-bold text-ink">Redeem</span>
                  </div>
                `).join('')}
              </div>
            </div>
            <p class="text-center font-mono text-[9px] text-paper/65">Instant Online &amp; Offline Claims</p>
          </div>`;
      case 3: // Step 4: Brand Analytics & Ad Cart
      default:
        return `
          <div class="prod-screen-enter flex flex-1 flex-col justify-between rounded-2xl bg-surfaceWhite p-3 text-ink">
            <div>
              <div class="flex items-center justify-between border-b hairline pb-2">
                <span class="font-display text-xs font-bold text-ink">Architecture Analytics</span>
                <span class="rounded bg-charcoal px-2 py-0.5 font-mono text-[8px] font-bold text-limePulse">SYSTEM LOG</span>
              </div>
              <div class="mt-2.5 flex flex-wrap gap-1">
                <span class="rounded bg-sageMain px-1.5 py-0.5 font-mono text-[8px] text-inkMuted">CPV</span>
                <span class="rounded bg-cobalt px-1.5 py-0.5 font-mono text-[8px] font-bold text-white">CPVV</span>
                <span class="rounded bg-sageMain px-1.5 py-0.5 font-mono text-[8px] text-inkMuted">CPC</span>
                <span class="rounded bg-sageMain px-1.5 py-0.5 font-mono text-[8px] text-inkMuted">Rewards</span>
              </div>
              <div class="mt-2.5 grid grid-cols-2 gap-1.5">
                <div class="rounded-lg border hairline bg-sageMain p-2">
                  <p class="font-display text-sm font-bold text-cobalt">67%</p>
                  <p class="text-[8.5px] text-inkMuted">HTC One Recall</p>
                </div>
                <div class="rounded-lg border hairline bg-sageMain p-2">
                  <p class="font-display text-sm font-bold text-ink">70K+</p>
                  <p class="text-[8.5px] text-inkMuted">GOSF Views</p>
                </div>
              </div>
              <div class="mt-2.5 space-y-2 rounded-lg border hairline bg-sageMain p-2.5">
                <p class="font-mono text-[8px] font-bold uppercase text-cobalt">Geo &amp; Demographic Split</p>
                <div>
                  <div class="flex justify-between text-[8.5px] font-medium"><span>Metros (DL / MH / KA)</span><span>High</span></div>
                  <div class="mt-0.5 h-1.5 w-full rounded-full bg-sageBorder"><div class="h-full w-4/5 rounded-full bg-cobalt"></div></div>
                </div>
                <div>
                  <div class="flex justify-between text-[8.5px] font-medium"><span>Age 18–35 Youth</span><span>Core</span></div>
                  <div class="mt-0.5 h-1.5 w-full rounded-full bg-sageBorder"><div class="h-full w-3/4 rounded-full bg-limePulse"></div></div>
                </div>
              </div>
            </div>
            <p class="text-center font-mono text-[8.5px] text-inkMuted">Historical &amp; Post-Campaign Insights</p>
          </div>`;
    }
  }

  function renderActiveStep() {
    const l = LANES[activeLaneKey];
    if (!l || !l.stepItems || !l.stepItems.length) return;
    const total = l.stepItems.length;
    activeStepIdx = ((activeStepIdx % total) + total) % total;

    const pillCounter = document.getElementById('activeStepCounterPill');
    if (pillCounter) {
      pillCounter.textContent = `STEP ${String(activeStepIdx + 1).padStart(2, '0')} OF ${String(total).padStart(2, '0')}`;
    }

    const stepList = document.getElementById('laneStepList');
    if (stepList) {
      stepList.innerHTML = l.stepItems.map((s, i) => {
        const isSelected = i === activeStepIdx;
        const num = String(i + 1).padStart(2, '0');
        return `
          <li>
            <button type="button" role="tab" aria-selected="${isSelected}" data-step-idx="${i}"
              class="lane-step-pill flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition ${isSelected
            ? 'border-cobalt border-l-4 border-l-cobalt bg-[#EAF6F9] shadow-xs'
            : 'hairline bg-sageMain/60 hover:border-charcoal/40 hover:bg-surfaceWhite'}">
              <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${isSelected
            ? 'bg-cobalt text-white'
            : 'border hairline bg-surfaceWhite text-inkMuted'}">${num}</span>
              <div class="min-w-0 flex-1">
                <p class="font-display text-sm font-bold ${isSelected ? 'text-ink' : 'text-ink/85'}">${s.title}</p>
                <p class="mt-0.5 text-xs leading-relaxed ${isSelected ? 'text-inkMuted' : 'text-inkMuted/85'}">${s.detail}</p>
              </div>
            </button>
          </li>
        `;
      }).join('');

      stepList.querySelectorAll('.lane-step-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          stopProdAutoPlay();
          activeStepIdx = Number(pill.dataset.stepIdx);
          renderActiveStep();
        });
      });
    }

    const phoneBody = document.getElementById('productPhoneBody');
    if (phoneBody) {
      phoneBody.innerHTML = getProductPhoneScreenHtml(activeLaneKey, activeStepIdx);
    }

    const dots = document.getElementById('phoneStepDots');
    if (dots) {
      dots.innerHTML = l.stepItems.map((s, i) => `
        <button type="button" data-dot-step="${i}" aria-label="Show Step ${i + 1}: ${s.title}"
          class="phone-step-dot inline-flex min-h-[44px] min-w-[24px] items-center justify-center md:min-h-0 md:min-w-0">
          <span class="block h-2 rounded-full transition-all ${i === activeStepIdx ? 'w-5 bg-cobalt' : 'w-2 bg-sageBorder hover:bg-inkMuted'}"></span>
        </button>
      `).join('');

      dots.querySelectorAll('.phone-step-dot').forEach(dot => {
        dot.addEventListener('click', () => {
          stopProdAutoPlay();
          activeStepIdx = Number(dot.dataset.dotStep);
          renderActiveStep();
        });
      });
    }

    if (window.lucide) lucide.createIcons();
  }

  function renderLane(key) {
    const l = LANES[key];
    if (!l) return;
    stopProdAutoPlay();
    activeLaneKey = key;
    activeStepIdx = 0;

    document.getElementById('laneTag').textContent = l.tag;
    document.getElementById('laneTitle').textContent = l.title;
    document.getElementById('laneDesc').textContent = l.desc;
    document.getElementById('laneFlowTitle').textContent = l.flowTitle;

    const liveBtn = document.getElementById('testFlowLiveBtn');
    if (liveBtn) {
      liveBtn.classList.toggle('hidden', key !== 'precall');
      liveBtn.classList.toggle('inline-flex', key === 'precall');
    }

    const appWrap = document.getElementById('laneAppBadgesWrap');
    if (l.appBadges && l.appBadges.length) {
      appWrap.classList.remove('hidden');
      appWrap.classList.add('flex');
      appWrap.innerHTML = l.appBadges.map(ab => `
        <div class="flex items-center gap-2 rounded-lg border hairline bg-sageMain px-3 py-2 shadow-xs">
          <img src="${ab.icon}" alt="${ab.name}" class="h-8 w-8 rounded-md object-contain" />
          <span class="text-xs font-semibold text-ink">${ab.name}</span>
        </div>
      `).join('');
    } else {
      appWrap.classList.add('hidden');
      appWrap.classList.remove('flex');
    }

    document.getElementById('laneBullets').innerHTML = l.bullets.map(b =>
      `<li class="flex items-start gap-2.5"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tangerine"></span><span>${b}</span></li>`
    ).join('');

    document.getElementById('laneBrands').innerHTML = l.brands.map(b =>
      `<button type="button" data-open-dossier="${b.cid}" class="dossier-trigger inline-flex min-h-[44px] items-center rounded-full border border-sageBorder bg-sageMain px-3.5 py-2 text-xs font-medium text-ink shadow-xs transition hover:border-cobalt hover:bg-surfaceWhite hover:text-cobalt md:min-h-0 md:py-1.5">${b.label} ↗</button>`
    ).join('');

    renderActiveStep();

    document.querySelectorAll('.lane-btn').forEach(btn => {
      const active = btn.dataset.lane === key;
      btn.setAttribute('aria-selected', String(active));
      const dot = btn.querySelector('.lane-dot');
      const titleSpan = btn.querySelector('.font-display');
      const icon = btn.querySelector('svg, [data-lucide]');
      if (active) {
        btn.className = 'lane-btn flex min-h-[44px] items-center justify-between gap-3 border-t-[3px] border-t-cobalt bg-surfaceWhite px-4 py-3.5 text-left transition md:min-h-0 md:px-6 md:py-4';
        if (dot) dot.classList.remove('hidden');
        if (titleSpan) titleSpan.className = 'font-display text-base font-bold text-ink';
        if (icon) icon.className = 'h-4 w-4 shrink-0 text-cobalt';
      } else {
        btn.className = 'lane-btn flex min-h-[44px] items-center justify-between gap-3 border-t-[3px] border-t-transparent bg-transparent px-4 py-3.5 text-left transition hover:bg-surfaceWhite/60 md:min-h-0 md:px-6 md:py-4';
        if (dot) dot.classList.add('hidden');
        if (titleSpan) titleSpan.className = 'font-display text-base font-bold text-ink/80';
        if (icon) icon.className = 'h-4 w-4 shrink-0 text-inkMuted';
      }
    });
    if (window.lucide) lucide.createIcons();
  }

  // ---- AD CART ----
  let ticketConfirmTimer = null;
  const AD_CART_PORTFOLIO_MATCH = {
    CPV: { id: 'yrf', tag: 'CPV Match' },
    CPVV: { id: 'goibibo', tag: 'CPVV Match' },
    CPC: { id: 'goibibo', tag: 'CPC Match' },
    'Reward Points': { id: 'trends', tag: 'Rewards Match' }
  };

  function syncAdCart() {
    document.getElementById('ticketModel').textContent = MODEL_NAMES[activeModel];
    const placements = Array.from(document.querySelectorAll('.cart-placement:checked')).map(c => c.value);
    const addons = Array.from(document.querySelectorAll('.cart-addon:checked')).map(c => c.value);

    const pCountEl = document.getElementById('ticketPlacementsCount');
    if (pCountEl) pCountEl.textContent = `${placements.length} selected`;

    const aCountEl = document.getElementById('ticketAddonsCount');
    if (aCountEl) aCountEl.textContent = `${addons.length} selected`;

    const receiptPillCls = 'inline-flex items-center rounded-lg border border-teal-400/30 bg-teal-400/15 px-3 py-1.5 text-xs font-semibold text-teal-200';
    const emptyPillCls = 'inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-400';

    document.getElementById('ticketPlacements').innerHTML = placements.length
      ? placements.map(p => `<span class="${receiptPillCls}">${p}</span>`).join('')
      : `<span class="${emptyPillCls}">None selected</span>`;

    document.getElementById('ticketAddons').innerHTML = addons.length
      ? addons.map(a => `<span class="${receiptPillCls}">${a}</span>`).join('')
      : `<span class="${emptyPillCls}">Standard delivery</span>`;

    document.querySelectorAll('.cart-model').forEach(card => {
      const sel = card.dataset.model === activeModel;
      const status = card.querySelector('.cart-status');
      const badge = card.querySelector('.cart-badge');
      const goal = card.querySelector('.cart-goal');
      const radio = card.querySelector('.cart-radio');
      const radioDot = card.querySelector('.cart-radio-dot');

      card.className = sel
        ? 'cart-model flex min-w-0 flex-col justify-between rounded-xl border-2 border-limePulse bg-[#1B3B48] p-5 text-left shadow-md ring-1 ring-limePulse/30 transition'
        : 'cart-model flex min-w-0 flex-col justify-between rounded-xl border border-white/12 bg-charcoalCard/85 p-5 text-left transition hover:border-white/30 hover:bg-charcoalCard';

      if (status) {
        status.textContent = sel ? 'Selected' : 'Choose';
        status.className = sel ? 'cart-status font-semibold text-limePulse' : 'cart-status text-paper/50';
      }
      if (badge) {
        badge.className = sel
          ? 'cart-badge rounded-md bg-limePulse px-2.5 py-0.5 font-semibold text-ink'
          : 'cart-badge rounded-md bg-white/10 px-2.5 py-0.5 font-semibold text-paper';
      }
      if (goal) {
        goal.className = sel
          ? 'cart-goal rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-paper/90'
          : 'cart-goal rounded-full border border-white/12 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-paper/70';
      }
      if (radio) {
        radio.className = sel
          ? 'cart-radio flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-limePulse bg-limePulse/20'
          : 'cart-radio flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-white/35 bg-transparent';
      }
      if (radioDot) {
        radioDot.className = sel
          ? 'cart-radio-dot h-2 w-2 rounded-full bg-limePulse'
          : 'cart-radio-dot h-2 w-2 rounded-full bg-transparent';
      }
    });

    // Sync custom multi-select checkbox rows (Step 02 Placements & Step 03 Analytics)
    document.querySelectorAll('.cart-placement, .cart-addon').forEach(input => {
      const row = input.closest('.cart-check-row');
      if (!row) return;
      const isAddon = input.classList.contains('cart-addon');
      const box = row.querySelector('.cart-check-box');
      const icon = row.querySelector('.cart-check-icon');
      const checked = input.checked;

      if (checked) {
        row.className = isAddon
          ? 'cart-check-row flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-tangerine/45 bg-[#1B3B48]/70 p-3 transition hover:border-tangerine/70'
          : 'cart-check-row flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-limePulse/45 bg-[#1B3B48]/70 p-3 transition hover:border-limePulse/70';
        if (box) {
          box.className = isAddon
            ? 'cart-check-box mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-tangerine bg-tangerine text-ink transition'
            : 'cart-check-box mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-limePulse bg-limePulse text-ink transition';
        }
        if (icon) icon.classList.remove('opacity-0');
      } else {
        row.className = 'cart-check-row flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border border-white/10 bg-black/20 p-3 transition hover:border-white/30';
        if (box) box.className = 'cart-check-box mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-white/35 bg-transparent text-transparent transition';
        if (icon) icon.classList.add('opacity-0');
      }
    });

    // Dynamically highlight matching portfolio case study for active buying model
    const activeMatch = AD_CART_PORTFOLIO_MATCH[activeModel] || AD_CART_PORTFOLIO_MATCH.CPV;
    document.querySelectorAll('.adcart-portfolio-btn').forEach(btn => {
      const isMatch = btn.dataset.openDossier === activeMatch.id;
      const tag = btn.querySelector('.match-tag');
      if (isMatch) {
        btn.className = 'dossier-trigger adcart-portfolio-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-limePulse bg-limePulse/15 px-3.5 py-2 font-semibold text-limePulse ring-1 ring-limePulse/35 transition hover:border-limePulse md:min-h-0 md:px-3.5 md:py-1.5';
        if (tag) {
          tag.textContent = activeMatch.tag;
          tag.classList.remove('hidden');
        }
      } else {
        btn.className = 'dossier-trigger adcart-portfolio-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 font-medium text-paper transition hover:border-limePulse hover:text-limePulse md:min-h-0 md:px-3.5 md:py-1.5';
        if (tag) tag.classList.add('hidden');
      }
    });
  }

  // ---- PARTNERS & 15 CAMPAIGNS ----
  function renderPartners() {
    const partnerGrid = document.getElementById('telcoPartnersGrid');
    if (partnerGrid) {
      const ecosystemCards = [
        {
          title: 'Telecom Operators',
          era: '2012–2015 Carrier Rollouts',
          icon: 'radio',
          accent: 'border-t-cobalt',
          iconBg: 'bg-[#E4F4F8] text-cobalt',
          pills: [
            'Tata DoCoMo / Tata Teleservices & Tata Indicom (GET)',
            'MTS India',
            'Idea Cellular'
          ]
        },
        {
          title: 'Pre-Loaded Handset OEMs',
          era: 'Engineered for Pre-4G India',
          icon: 'smartphone',
          accent: 'border-t-tangerine',
          iconBg: 'bg-[#E4F4F8] text-cobalt',
          pills: [
            'Micromax',
            'Intex',
            'Lava Smartphones'
          ]
        },
        {
          title: 'Agency & Gulf Alliances',
          era: '2012–2015 Archive',
          icon: 'globe',
          accent: 'border-t-limePulse',
          iconBg: 'bg-[#E2F7EE] text-cobalt',
          pills: [
            'Madhouse India',
            'Alquiyadia Advertising Group (Saudi Arabia / MWC 2015 Gulf & UAE Expansion)'
          ]
        }
      ];

      partnerGrid.innerHTML = ecosystemCards.map(card => `
        <div class="flex min-w-0 flex-col rounded-xl border hairline border-t-[3px] ${card.accent} bg-surfaceWhite p-5 card-soft card-soft-hover">
          <div class="flex items-center justify-between gap-2">
            <div class="flex min-w-0 items-center gap-3">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${card.iconBg}">
                <i data-lucide="${card.icon}" class="h-4 w-4"></i>
              </span>
              <h3 class="font-display text-base font-bold text-ink">${card.title}</h3>
            </div>
            <span class="shrink-0 rounded-full border hairline bg-sageMain px-2 py-0.5 font-mono text-[9.5px] font-medium text-cobalt">${card.era}</span>
          </div>
          <div class="mt-4 flex flex-wrap gap-2">
            ${card.pills.map(pill => `<span class="max-w-full break-words rounded-lg border hairline bg-sageMain px-3 py-1 text-xs font-medium text-ink">${pill}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    const wall = document.getElementById('brandPartnersWall');
    if (wall) {
      const catTagMap = {
        'Broadcast & Media': 'Broadcast',
        'Mobile & Tech': 'Tech',
        'Internet & Apps': 'Tech',
        'Travel & Apps': 'Travel',
        'Automotive': 'Automotive',
        'FMCG & Beverage': 'FMCG',
        'FMCG & Personal': 'FMCG',
        'FMCG & Food': 'FMCG',
        'Food & Retail': 'QSR',
        'Appliances': 'Retail',
        'Retail': 'Retail',
        'Retail & Fashion': 'Retail',
        'Fintech & Payments': 'Tech',
        'Entertainment': 'Broadcast',
        'Lifestyle': 'Retail',
        'Healthcare': 'FMCG'
      };
      const unifiedBrands = [
        ...BRAND_PARTNERS.map(bp => ({ ...bp, tag: catTagMap[bp.cat] || 'Brand' })),
        { name: 'Myntra', monogram: 'MY', cat: 'Retail & Fashion', tag: 'Retail' },
        { name: 'Micromax', logo: 'assets/logos/micromax.png', cat: 'Co-Branded Campaigns', tag: 'Tech' }
      ];

      wall.innerHTML = unifiedBrands.map(bp => `
        <div class="group flex min-w-0 flex-col items-center justify-between rounded-xl border hairline bg-surfaceWhite p-3.5 text-center card-soft card-soft-hover" title="${bp.name} · ${bp.cat}">
          <div class="flex h-11 w-full items-center justify-center">
            ${bp.logo
          ? `<img src="${bp.logo}" alt="${bp.name}" class="max-h-9 max-w-[100px] w-auto object-contain transition-transform group-hover:scale-105" />`
          : `<span class="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E4F4F8] font-display text-xs font-bold text-cobalt">${bp.monogram || bp.name.slice(0, 2).toUpperCase()}</span>`}
          </div>
          <div class="mt-2.5 w-full min-w-0">
            <p class="truncate font-display text-xs font-semibold text-ink">${bp.name}</p>
            <span class="mt-1 inline-block rounded-full border hairline bg-sageMain px-2 py-0.5 text-[9.5px] font-medium text-inkMuted">${bp.tag}</span>
          </div>
        </div>
      `).join('');
    }
  }

  function renderCampaigns() {
    const items = campFilter === 'all' ? CAMPAIGNS : CAMPAIGNS.filter(c => c.cat === campFilter);
    const spotlightMap = {
      all: 'rexton',
      entertainment: 'yrf',
      automotive: 'rexton',
      retail: 'kfc',
      tech: 'htc',
      events: 'mwc'
    };
    const catLabels = {
      automotive: 'Automotive',
      retail: 'Food & Retail',
      entertainment: 'Entertainment',
      tech: 'Tech & Travel',
      events: 'MWC & Film'
    };
    const catAccent = {
      automotive: 'border-t-cobalt',
      retail: 'border-t-[#EA580C]',
      entertainment: 'border-t-[#EAB308]',
      tech: 'border-t-limePulse',
      events: 'border-t-tangerine'
    };
    const prodBadge = {
      'MAd-PreCall': 'border-[#B9E2EC] bg-[#E4F4F8]',
      'MAd-PreApp': 'border-[#B7DFD1] bg-[#E2F7EE]',
      'm-AdCall App': 'border-[#F3DFA2] bg-[#FEF3C7]'
    };

    const spotlight = CAMPAIGNS.find(c => c.id === spotlightMap[campFilter]) || items[0] || CAMPAIGNS[0];
    if (spotlight) {
      const sPhoto = document.getElementById('spotPhoto');
      const sMeta = document.getElementById('spotMeta');
      const sTitle = document.getElementById('spotTitle');
      const sDesc = document.getElementById('spotDesc');
      const sDossier = document.getElementById('spotDossierBtn');
      const sReq = document.getElementById('spotRequestBtn');

      if (sPhoto) {
        sPhoto.src = spotlight.photo;
        sPhoto.alt = `${spotlight.brand} — ${spotlight.title}`;
      }
      if (sMeta) {
        sMeta.textContent = `${catLabels[spotlight.cat] || 'Portfolio'} · ${spotlight.product} · ${spotlight.delivery}`;
      }
      if (sTitle) {
        sTitle.textContent = `${spotlight.brand} — ${spotlight.title}`;
      }
      if (sDesc) {
        sDesc.textContent = spotlight.summary;
      }
      if (sDossier) {
        sDossier.dataset.openDossier = spotlight.id;
      }
      if (sReq) {
        sReq.dataset.quickCase = `${spotlight.brand} — ${spotlight.title}`;
      }
    }

    const remaining = items.filter(c => !spotlight || c.id !== spotlight.id);
    const grid = document.getElementById('campaignArchiveGrid');
    if (grid) {
      grid.classList.toggle('hidden', remaining.length === 0);
      grid.innerHTML = remaining.map(c => `
        <article data-cid="${c.id}" class="archive-card group flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-xl border hairline border-t-[3px] ${catAccent[c.cat] || 'border-t-cobalt'} bg-surfaceWhite text-ink card-soft card-soft-hover">
          <div>
            <div class="relative aspect-[16/9] w-full overflow-hidden border-b hairline bg-charcoal">
              <img src="${c.photo}" alt="${c.brand} — ${c.title}" class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              <span class="absolute top-3 left-3 rounded-md bg-charcoal/80 px-2 py-0.5 font-mono text-[10px] font-bold text-limePulse backdrop-blur-xs">${c.num}</span>
              <span class="absolute top-3 right-3 rounded-full bg-surfaceWhite/95 px-2.5 py-0.5 text-[10px] font-semibold text-ink shadow-xs backdrop-blur-xs">${catLabels[c.cat] || c.cat}</span>
              ${c.logo ? `<div class="absolute bottom-3 left-3 flex h-9 max-w-[110px] items-center justify-center rounded-lg bg-surfaceWhite/95 px-2.5 py-1 shadow-md backdrop-blur-xs"><img src="${c.logo}" alt="${c.brand} logo" class="max-h-6 max-w-full w-auto object-contain" /></div>` : ''}
            </div>
            <div class="p-5 pb-0">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="text-xs font-semibold text-cobalt">${c.brand}</p>
                <span class="shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-ink ${prodBadge[c.product] || 'border-sageBorder bg-sageAccent'}">${c.product}</span>
              </div>
              <h3 class="mt-2 font-display text-lg font-bold text-ink">${c.title}</h3>
              <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-inkMuted">${c.summary}</p>
            </div>
          </div>
          <div class="p-5 pt-4">
            <div class="flex items-center justify-between border-t hairline pt-3.5 text-xs font-semibold text-ink group-hover:text-cobalt">
              <span>Inspect Dossier →</span>
              <i data-lucide="arrow-up-right" class="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
            </div>
          </div>
        </article>
      `).join('');

      document.querySelectorAll('.archive-card').forEach(el => {
        el.addEventListener('click', () => {
          const c = CAMPAIGNS.find(x => x.id === el.dataset.cid);
          if (c) openDossier(c);
        });
      });
    }

    document.querySelectorAll('.camp-filter').forEach(btn => {
      const active = btn.dataset.cat === campFilter;
      btn.className = active
        ? 'camp-filter inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border border-charcoal bg-charcoal px-3.5 py-2 text-xs font-semibold text-paper transition md:min-h-0'
        : 'camp-filter inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-lg border hairline bg-surfaceWhite px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-charcoal md:min-h-0';
    });
    if (window.lucide) lucide.createIcons();
  }

  function openDossier(c) {
    activeDossier = c;
    const dosPhoto = document.getElementById('dosPhoto');
    if (dosPhoto) {
      dosPhoto.src = c.poster || c.photo;
      dosPhoto.alt = `${c.brand} — ${c.title} Original Campaign Artwork`;
      dosPhoto.className = c.poster
        ? 'aspect-[16/9] w-full bg-charcoal object-contain p-1'
        : 'aspect-[16/9] w-full object-cover object-center';
    }
    document.getElementById('dosMeta').textContent = c.brand + ' · ' + c.product + ' · ' + c.delivery;
    document.getElementById('dosTitle').textContent = c.title;
    document.getElementById('dosSummary').textContent = c.summary;

    const specs = [
      { k: 'Objective', v: c.objective },
      { k: 'Segmentation', v: c.segmentation },
      { k: 'Creative Innovation', v: c.innovation },
      { k: 'Result / Outcome', v: c.result },
      { k: 'Documented Source', v: c.source || 'm-AdCall Portfolio' }
    ];
    let specsHtml = specs.map(s => `
      <div class="border-b hairline pb-2 last:border-b-0 last:pb-0">
        <dt class="font-semibold text-ink">${s.k}</dt>
        <dd class="mt-0.5 text-inkMuted">${s.v}</dd>
      </div>
    `).join('');

    if (c.videoUrl) {
      specsHtml += `
        <div class="pt-1">
          <button type="button" id="dosWatchVideoBtn" class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-tangerine px-3.5 py-2 font-display text-xs font-semibold text-ink hover:bg-charcoal hover:text-paper sm:w-auto sm:min-h-0">
            <i data-lucide="play-circle" class="h-4 w-4"></i>
            <span>Play Official Explainer Film</span>
          </button>
        </div>
      `;
    }
    document.getElementById('dosSpecs').innerHTML = specsHtml;

    const dosWatchBtn = document.getElementById('dosWatchVideoBtn');
    if (dosWatchBtn) {
      dosWatchBtn.addEventListener('click', () => {
        closeDossier();
        openExplainerModal();
      });
    }

    const qBox = document.getElementById('dosQuoteBox');
    if (c.quote) {
      qBox.classList.remove('hidden');
      document.getElementById('dosQuoteText').textContent = `"${c.quote.text}"`;
      document.getElementById('dosQuoteAuthor').textContent = `— ${c.quote.author}`;
    } else {
      qBox.classList.add('hidden');
    }

    document.getElementById('dossierBackdrop').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeDossier() {
    document.getElementById('dossierBackdrop').classList.add('hidden');
  }

  function prefillCase(name) {
    document.getElementById('thankYouPanel').classList.add('hidden');
    document.getElementById('inquiryForm').classList.remove('hidden');
    document.getElementById('fArea').value = 'Specific Case Study Request';
    document.getElementById('fBrief').value = 'Hi Arpit & m-AdCall team, please share the detailed case study for: ' + name + '.';
    navigateToSection('contact', 'contact');
    notify('Case Study Loaded', 'Inquiry pre-filled for ' + name + '.');
  }

  // ---- PEOPLE / EXECUTIVES ----
  function renderPeople() {
    const grid = document.getElementById('peopleCardsGrid');
    if (!grid) return;
    grid.innerHTML = PEOPLE_DATA.map(p => `
      <div class="flex h-full min-w-0 flex-col justify-between rounded-xl border hairline border-t-[3px] ${p.accent} bg-surfaceWhite p-4 card-soft card-soft-hover sm:p-5">
        <div>
          <div class="flex items-center gap-3">
            <img src="${p.photo}" alt="${p.name} — ${p.role}" class="h-12 w-12 shrink-0 rounded-full border-2 border-tangerine/70 object-cover object-top shadow-sm" />
            <div class="min-w-0">
              <h3 class="truncate font-display text-base font-bold text-ink">${p.name}</h3>
              <span class="block text-xs font-semibold text-cobalt">${p.role} · DIN ${p.din}</span>
            </div>
          </div>
          <p class="mt-3 text-xs leading-relaxed text-inkMuted sm:text-sm">${p.shortBio}</p>
        </div>
        <div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t hairline pt-3">
          <button type="button" data-profile="${p.id}" class="open-profile-btn inline-flex min-h-[44px] items-center text-xs font-semibold text-cobalt hover:underline md:min-h-0">
            Executive Profile →
          </button>
          <div class="flex items-center gap-1.5">
            ${p.socials.map(s => `
              <a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} ${s.label}" class="flex h-10 w-10 items-center justify-center rounded-md border hairline text-inkMuted hover:border-charcoal hover:text-ink md:h-7 md:w-7">
                <i data-lucide="${s.icon}" class="h-3.5 w-3.5"></i>
              </a>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.open-profile-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const person = PEOPLE_DATA.find(x => x.id === btn.dataset.profile);
        if (person) openProfileDrawer(person);
      });
    });

    // Board of Directors (Co-Founders Only: Jay Kumar Jain & Vijay Kumar Jain)
    const dirBody = document.getElementById('directorsTableBody');
    if (dirBody && CORPORATE_GOVERNANCE) {
      const founderDirectors = CORPORATE_GOVERNANCE.directors.filter(
        d => d.name === 'Jay Kumar Jain' || d.name === 'Vijay Kumar Jain'
      );
      dirBody.innerHTML = founderDirectors.map(d => `
        <tr class="hover:bg-sageMain/50">
          <td class="px-4 py-2.5 font-medium text-ink">${d.name}</td>
          <td class="px-4 py-2.5 text-inkMuted">${d.role}</td>
          <td class="px-4 py-2.5 font-mono text-xs text-cobalt">${d.din}</td>
          <td class="px-4 py-2.5 text-xs text-inkMuted whitespace-nowrap">${d.appointed}</td>
        </tr>
      `).join('');
    }

    if (window.lucide) lucide.createIcons();
  }

  function openProfileDrawer(person) {
    document.getElementById('profPhoto').src = person.photo;
    document.getElementById('profPhoto').alt = person.name;
    document.getElementById('profName').textContent = person.name;
    document.getElementById('profRole').textContent = person.din
      ? `${person.role} · DIN ${person.din} · Appt. ${person.appointed}`
      : person.role;
    document.getElementById('profBioBody').innerHTML = person.fullBio.map(p => `<p>${p}</p>`).join('');
    document.getElementById('profSocials').innerHTML = person.socials.map(s => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[44px] items-center gap-2 rounded-lg border hairline bg-sageMain px-3.5 py-2 text-xs font-semibold text-ink hover:border-charcoal sm:min-h-0">
        <i data-lucide="${s.icon}" class="h-3.5 w-3.5 text-cobalt"></i>
        <span>${s.label} Profile ↗</span>
      </a>
    `).join('');
    document.getElementById('profileBackdrop').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  function closeProfileDrawer() {
    document.getElementById('profileBackdrop').classList.add('hidden');
  }

  // ---- VIDEO MODAL ----
  function openExplainerModal() {
    document.getElementById('explainerIframe').src = EXPLAINER_VIDEO.embedUrl;
    const modal = document.getElementById('videoModalBackdrop');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeExplainerModal() {
    document.getElementById('explainerIframe').src = '';
    const modal = document.getElementById('videoModalBackdrop');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  // ---- PRESS & OFFICES ----
  const PRESS_META = [
    { date: 'Jan 2015', summary: 'Awarded top Startup honors during the IAMAI India Digital Summit, crediting partners Micromax and Tata DoCoMo across 1M+ regular active users and 25M+ monthly ads.' },
    { date: 'Jan 2015', summary: 'National wire announcement covering m-AdCall Digital Media winning Digital Startup of the Year at the 5th India Digital Awards.' },
    { date: 'Jan 2015', summary: 'Print business edition spotlighting the Indore-bootstrapped mobile adtech venture winning StartUp of the Year at the IAMAI Digital Awards.' },
    { date: 'Mar 2015', summary: 'MWC Barcelona Booth D25 partnership announcement with Saudi Arabia’s Alquiyadia Advertising Group, citing 3M active users and 45M monthly ad views.' },
    { date: '2014 · Milestone', summary: 'Syndicated milestone release highlighting over 100 million full-screen HD mobile video ads delivered smoothly across Indian wireless networks.' },
    { date: 'Nov 2012', summary: 'Landmark pre-telecast mobile ad deployment across MTS and Tata DoCoMo subscribers giving 1 min free talktime for watching a 30s spot.' },
    { date: 'Nov 2013', summary: 'Operator partnership announcement covering Tata Teleservices’ GET platform rewarding subscribers with free voice minutes for viewing mobile ads.' },
    { date: 'Carrier Rollout', summary: 'Product feature detailing MTS MAd opt-in pre-call monetization where subscribers watch brand ads to earn free talktime.' },
    { date: 'Sep 2014', summary: 'Co-founder Jay Kumar Jain executive interview covering bootstrapped cash-flow discipline, telco tie-ups, and US$5M expansion goals.' },
    { date: '2015 Outlook', summary: 'Digital marketing leadership commentary examining opt-in mobile video and reward ecosystems shaping 2015 brand budgets.' },
    { date: '2014 · Milestone', summary: 'Coverage profiling how m-AdCall delivered over 100 million seamless HD video ads even across congested 2G subscriber handsets.' },
    { date: 'Editorial Feature', summary: 'Five practical criteria for marketers evaluating opt-in mobile video reach across smartphones and Java/Symbian feature phones.' },
    { date: 'Broadcast Feature', summary: 'Televised business news segment showcasing rising consumer adoption of reward-backed mobile video advertising in India.' },
    { date: 'Oct 2014', summary: 'Festive season industry trend piece highlighting high-attention mobile video formats over passive banner display ads.' },
    { date: 'Industry Interview', summary: 'Detailed interview with Jay Jain explaining daily 3–5 ad frequency caps and consensual mindshare for enterprise advertisers.' },
    { date: '2014 Outlook', summary: 'National market report projecting Indian mobile advertising toward $70M fueled by video storytelling and regional telco reach.' }
  ];

  function renderPress() {
    const strip = document.getElementById('pressOutletsStrip');
    if (strip && PRESS_OUTLETS_STRIP) {
      strip.innerHTML = PRESS_OUTLETS_STRIP.map(outlet => `
        <span class="rounded-lg border hairline bg-sageMain/75 px-3 py-1.5 text-xs font-medium text-inkMuted transition hover:border-cobalt hover:bg-[#E4F4F8] hover:text-cobalt">${outlet}</span>
      `).join('');
    }

    const items = pressFilter === 'all' ? PRESS : PRESS.filter(p => p.tag === pressFilter);
    const pressStyle = {
      awards: { label: 'Award', pill: 'border-[#F3DFA2] bg-[#FEF3C7] text-ink' },
      milestones: { label: 'Milestone', pill: 'border-[#B7DFD1] bg-[#E2F7EE] text-cobalt' },
      industry: { label: 'Industry', pill: 'border-[#B9E2EC] bg-[#E4F4F8] text-cobalt' }
    };

    document.getElementById('pressList').innerHTML = items.map((p, idx) => {
      const origIdx = PRESS.indexOf(p);
      const meta = PRESS_META[origIdx] || { date: 'Verified Clipping', summary: p.headline };
      const st = pressStyle[p.tag] || pressStyle.industry;
      const isFeaturedLead = pressFilter === 'all' && idx === 0;
      const cardBorder = isFeaturedLead
        ? 'border-cobalt/50 border-t-[3px] border-t-cobalt bg-gradient-to-b from-[#F4FBFD] to-surfaceWhite ring-1 ring-cobalt/15'
        : 'hairline bg-surfaceWhite';

      const footerAction = p.url
        ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-cobalt hover:text-ink hover:underline md:min-h-0"><span>${p.tag === 'awards' || p.tag === 'industry' ? 'Read Article ↗' : 'View Source ↗'}</span></a>`
        : `<span class="inline-flex min-h-[44px] items-center text-xs font-medium text-inkMuted md:min-h-0">Print / Editorial Archive</span>`;

      return `
        <article class="flex h-full min-w-0 flex-col justify-between rounded-2xl border p-5 card-soft card-soft-hover transition ${cardBorder}">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="min-w-0 break-words font-display text-xs font-bold text-cobalt">${p.outlet}</span>
              <div class="flex shrink-0 items-center gap-1.5">
                ${isFeaturedLead ? `<span class="rounded-full bg-cobalt px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">Featured Coverage</span>` : ''}
                <span class="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${st.pill}">${st.label}</span>
              </div>
            </div>

            <p class="mt-3 break-words font-mono text-[11px] font-medium text-inkMuted">${meta.date}</p>
            <h3 class="mt-1.5 line-clamp-2 break-words font-serif text-base font-bold leading-snug text-ink sm:text-lg" title="${p.headline.replace(/"/g, '&quot;')}">${p.headline}</h3>
            <p class="mt-2 line-clamp-3 break-words text-xs leading-relaxed text-inkMuted">${meta.summary}</p>
          </div>

          <div class="mt-4 border-t hairline pt-4">
            ${footerAction}
          </div>
        </article>
      `;
    }).join('');

    document.querySelectorAll('.press-btn').forEach(btn => {
      const active = btn.dataset.press === pressFilter;
      const badge = btn.querySelector('.press-count');
      btn.className = active
        ? 'press-btn inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-charcoal bg-charcoal px-4 py-2 text-xs font-semibold text-paper shadow-xs transition md:min-h-0'
        : 'press-btn inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border hairline bg-surfaceWhite px-4 py-2 text-xs font-semibold text-ink transition hover:border-charcoal md:min-h-0';
      if (badge) {
        badge.className = active
          ? 'press-count rounded-full bg-limePulse px-2 py-0.5 font-mono text-[10px] font-bold text-ink'
          : 'press-count rounded-full bg-sageMain px-2 py-0.5 font-mono text-[10px] font-bold text-inkMuted';
      }
    });
  }

  function renderOffice(key) {
    const o = OFFICES[key];
    if (!o) return;
    document.getElementById('offTag').textContent = o.tag;
    document.getElementById('offName').textContent = o.name;
    document.getElementById('offAddr').textContent = o.addr;
    document.getElementById('offPhone').textContent = o.phone.replace(/^Phone:\s*/i, '');

    const rawMail = o.mail.replace(/^Email:\s*/i, '');
    const emailPart = rawMail.split('·')[0].trim();
    const cinMatch = rawMail.match(/CIN:\s*([^\s·]+)/i);
    const mailLink = document.getElementById('offMailLink');
    if (mailLink) {
      mailLink.textContent = emailPart;
      mailLink.href = 'mailto:' + emailPart;
    }

    const cinRow = document.getElementById('offCinRow');
    const cinEl = document.getElementById('offCin');
    if (cinRow && cinEl) {
      if (cinMatch || key === 'indore' || key === 'mumbai') {
        cinRow.classList.remove('hidden');
        cinEl.textContent = 'CIN: ' + (cinMatch ? cinMatch[1] : 'U74300MP2012PTC028068');
      } else {
        cinRow.classList.add('hidden');
      }
    }

    document.getElementById('indoreMapCard').classList.toggle('hidden', key !== 'indore');

    document.querySelectorAll('.office-btn').forEach(btn => {
      const active = btn.dataset.office === key;
      btn.className = active
        ? 'office-btn inline-flex min-h-[44px] items-center justify-center rounded-lg bg-charcoal px-2.5 py-2 text-xs font-semibold text-paper shadow-xs transition md:min-h-0'
        : 'office-btn inline-flex min-h-[44px] items-center justify-center rounded-lg bg-transparent px-2.5 py-2 text-xs font-semibold text-ink transition hover:bg-surfaceWhite/75 md:min-h-0';
    });
  }

  // ---- WHAT'S NEW (CHAPTER II: ZERVA AI) ----
  function escHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const DESKTOP_PREVIEW_W = 1280;
  const DESKTOP_PREVIEW_H = 800;
  let scaledFrameObserver = null;

  /** Updates transform scale for all responsive 1280px desktop preview wrappers. */
  function syncScaledWrap(wrap) {
    if (!wrap) return;
    const w = wrap.clientWidth || (wrap.getBoundingClientRect && wrap.getBoundingClientRect().width) || 0;
    if (w <= 0) return;
    const iframe = wrap.querySelector('[data-scaled-iframe]');
    if (!iframe) return;
    const scale = w / DESKTOP_PREVIEW_W;
    iframe.style.transform = `scale(${scale})`;
  }

  function syncAllScaledIframes() {
    document.querySelectorAll('[data-scaled-frame-wrap]').forEach(syncScaledWrap);
  }

  function observeScaledFrames() {
    if (typeof ResizeObserver === 'function') {
      if (!scaledFrameObserver) {
        scaledFrameObserver = new ResizeObserver(entries => {
          entries.forEach(entry => syncScaledWrap(entry.target));
        });
      }
      scaledFrameObserver.disconnect();
      document.querySelectorAll('[data-scaled-frame-wrap]').forEach(wrap => {
        scaledFrameObserver.observe(wrap);
        syncScaledWrap(wrap);
      });
    } else {
      syncAllScaledIframes();
    }
  }

  function syncInteractToggleUI(btn, iframeEl, unlocked) {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(unlocked));
    btn.className = unlocked
      ? 'inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#0E7490] bg-[#0E7490] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-white transition hover:bg-charcoal'
      : 'inline-flex shrink-0 items-center gap-1.5 rounded-full border hairline bg-surfaceWhite px-2.5 py-1 font-mono text-[10.5px] font-semibold text-ink transition hover:border-[#0E7490] hover:text-[#0E7490]';
    btn.innerHTML = unlocked ? '<span>Lock Scroll</span>' : '<span>Enable Live Interaction</span>';

    if (iframeEl) {
      iframeEl.classList.toggle('pointer-events-auto', unlocked);
      iframeEl.classList.toggle('pointer-events-none', !unlocked);
    }
  }

  /** Builds a scaled 1280px iframe viewport layered cleanly over a fallback card or screenshot. */
  function renderScaledIframeViewport(hostEl, { iframeId, targetUrl, title, fallbackImgUrl, fallbackTitle, fallbackSubtitle, ctaLabel }) {
    if (!hostEl) return;
    const url = targetUrl || 'https://zerva-ai.pages.dev';
    const fallbackBg = fallbackImgUrl
      ? `
        <img src="${escHtml(fallbackImgUrl)}" alt="${escHtml(title || 'Zerva AI')}" class="h-full w-full object-cover object-top" />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/65 via-transparent to-transparent"></div>
        <div class="absolute bottom-3 right-3 z-20">
          <a href="${escHtml(url)}" target="_blank" rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 rounded-lg bg-surfaceWhite/95 px-3 py-1.5 font-display text-xs font-semibold text-[#0E7490] shadow-md transition hover:bg-[#0E7490] hover:text-white">
            <span>${escHtml(ctaLabel || 'Launch zerva-ai.pages.dev')} ↗</span>
          </a>
        </div>
      `
      : `
        <div class="flex h-full w-full flex-col items-center justify-center bg-[#F7F4EC] p-6 text-center">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-1 font-mono text-[10.5px] font-semibold text-[#0E7490]">
            <span class="h-1.5 w-1.5 rounded-full bg-[#0E7490]"></span>
            ${escHtml(fallbackTitle || 'Zerva AI Live Preview')}
          </span>
          <p class="mt-2.5 max-w-sm text-xs leading-relaxed text-inkMuted sm:text-sm">${escHtml(fallbackSubtitle || url)}</p>
          <a href="${escHtml(url)}" target="_blank" rel="noopener noreferrer"
            class="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0E7490] px-4 py-2 font-display text-xs font-semibold text-white transition hover:bg-charcoal">
            <span>${escHtml(ctaLabel || 'Launch zerva-ai.pages.dev')} ↗</span>
          </a>
        </div>
      `;

    hostEl.innerHTML = `
      <div data-scaled-frame-wrap class="relative w-full overflow-hidden bg-[#F7F4EC]" style="aspect-ratio: 16 / 10;">
        <div class="absolute inset-0 z-0">
          ${fallbackBg}
        </div>
        <iframe id="${escHtml(iframeId)}" data-scaled-iframe src="${escHtml(url)}" title="${escHtml(title || 'Zerva AI Preview')}"
          loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          class="pointer-events-none absolute top-0 left-0 z-10 border-0 bg-transparent"
          style="width: ${DESKTOP_PREVIEW_W}px; height: ${DESKTOP_PREVIEW_H}px; transform-origin: top left; transform: scale(0.45);"></iframe>
      </div>
    `;
    observeScaledFrames();
  }

  function renderHeroProductFrame(cfg) {
    const hp = cfg.heroPreview || {};
    const liveUrl = hp.targetUrl || cfg.liveUrl || 'https://zerva-ai.pages.dev';
    const urlPill = document.getElementById('wnHeroUrlPill');
    const statusText = document.getElementById('wnHeroStatusText');
    const frameBody = document.getElementById('wnHeroFrameBody');
    const interactBtn = document.getElementById('wnHeroInteractBtn');

    if (urlPill) {
      urlPill.textContent = hp.urlLabel || 'zerva-ai.pages.dev';
      urlPill.href = liveUrl;
    }
    if (statusText) statusText.textContent = hp.statusText || 'LIVE';

    renderScaledIframeViewport(frameBody, {
      iframeId: 'wnHeroIframe',
      targetUrl: liveUrl,
      title: `${cfg.projectName || 'Zerva AI'} Live Desktop Preview`,
      fallbackImgUrl: hp.screenshotUrl || '',
      fallbackTitle: hp.fallbackTitle || 'Zerva AI Web Workspace',
      fallbackSubtitle: hp.fallbackSubtitle || 'Streaming live view from zerva-ai.pages.dev',
      ctaLabel: 'Launch zerva-ai.pages.dev'
    });

    if (interactBtn && !interactBtn.dataset.bound) {
      interactBtn.dataset.bound = 'true';
      interactBtn.addEventListener('click', () => {
        const nextUnlocked = interactBtn.getAttribute('aria-pressed') !== 'true';
        syncInteractToggleUI(interactBtn, document.getElementById('wnHeroIframe'), nextUnlocked);
      });
    }
    syncInteractToggleUI(interactBtn, document.getElementById('wnHeroIframe'), false);
  }

  function renderWhatsNewWorkflowStep(stepIdx) {
    const cfg = window.ZERVA_CONTENT;
    const steps = cfg && (cfg.workflowSteps || cfg.workflowPreview);
    if (!cfg || !Array.isArray(steps) || !steps.length) return;
    activeWnStep = ((stepIdx % steps.length) + steps.length) % steps.length;
    const step = steps[activeWnStep];

    const tabsEl = document.getElementById('wnWorkflowTabs');
    if (tabsEl) {
      tabsEl.innerHTML = steps.map((s, i) => {
        const isSel = i === activeWnStep;
        const stepIdxLabel = s.index || s.stepNumber || String(i + 1).padStart(2, '0');
        const stepTitle = s.title || s.label || '';
        return `
          <button type="button" role="tab" aria-selected="${isSel}" data-wn-step="${i}"
            class="wn-step-tab flex min-h-[44px] w-full items-start gap-3.5 rounded-xl border p-4 text-left transition ${isSel
              ? 'border-[#0E7490] border-l-4 bg-surfaceWhite shadow-md'
              : 'hairline bg-surfaceWhite/75 hover:border-[#0E7490]/50 hover:bg-surfaceWhite'}">
            <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${isSel
              ? 'bg-[#0E7490] text-white'
              : 'bg-sageMain text-[#0E7490]'}">${escHtml(stepIdxLabel)}</span>
            <span class="min-w-0 flex-1">
              <span class="block font-display text-sm font-bold text-ink">${escHtml(stepTitle)}</span>
              <span class="mt-1 line-clamp-2 block text-xs leading-relaxed text-inkMuted">${escHtml(s.summary)}</span>
            </span>
          </button>
        `;
      }).join('');

      tabsEl.querySelectorAll('.wn-step-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          renderWhatsNewWorkflowStep(Number(btn.dataset.wnStep));
        });
      });
    }

    const stepNum = step.index || step.stepNumber || String(activeWnStep + 1).padStart(2, '0');
    const stepTitle = step.title || step.label || '';
    const hasStepUrl = Boolean(step.targetUrl);
    const stepUrl = step.targetUrl || step.ctaUrl || cfg.liveUrl || 'https://zerva-ai.pages.dev';
    const imgUrl = step.screenshotUrl || (hasStepUrl ? cfg.defaultScreenshotUrl : '') || '';
    const isEditorialOverview = !hasStepUrl && !imgUrl;

    const stepPillEl = document.getElementById('wnPreviewStepPill');
    const headerEl = document.getElementById('wnPreviewHeader');
    const openLinkEl = document.getElementById('wnPreviewOpenLink');
    const captionBarEl = document.getElementById('wnWorkflowCaptionBar');
    const badgeEl = document.getElementById('wnPreviewBadge');
    const targetTextEl = document.getElementById('wnPreviewTargetText');
    const summaryEl = document.getElementById('wnPreviewSummary');
    const frameHostEl = document.getElementById('wnWorkflowFrameBody');
    const interactBtn = document.getElementById('wnWorkflowInteractBtn');
    const animBodyEl = document.getElementById('wnWorkflowPreviewBody');

    if (stepPillEl) stepPillEl.textContent = stepNum;
    if (headerEl) headerEl.textContent = stepTitle;

    if (frameHostEl) {
      if (isEditorialOverview) {
        if (interactBtn) interactBtn.classList.add('hidden');
        if (openLinkEl) openLinkEl.classList.add('hidden');
        if (captionBarEl) captionBarEl.classList.add('hidden');

        const highlights = Array.isArray(step.highlights) ? step.highlights : [];
        frameHostEl.innerHTML = `
          <div class="bg-surfaceWhite p-5 sm:p-7">
            <span class="inline-block rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0E7490]">
              ${escHtml(step.badge || `${stepNum} · OVERVIEW`)}
            </span>
            <h4 class="mt-3 font-serif text-2xl font-bold text-ink sm:text-[1.65rem]">
              ${escHtml(stepTitle)}
            </h4>
            <p class="mt-2.5 text-sm leading-relaxed text-inkMuted">
              ${escHtml(step.summary || '')}
            </p>

            <div class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              ${highlights.map((item, idx) => `
                <div class="flex min-w-0 flex-col justify-between rounded-xl border hairline bg-sageMain/75 p-4">
                  <div>
                    <span class="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0E7490]">
                      ${String(idx + 1).padStart(2, '0')} · ${escHtml(item.label || 'Capability')}
                    </span>
                    <p class="mt-1 font-display text-sm font-bold text-ink">${escHtml(item.title)}</p>
                    <p class="mt-1 text-xs leading-relaxed text-inkMuted">${escHtml(item.detail)}</p>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t hairline pt-5">
              <span class="font-mono text-[11px] text-inkMuted">Full live workspace previewed above in the Hero showcase</span>
              <a href="${escHtml(stepUrl)}" target="_blank" rel="noopener noreferrer"
                class="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0E7490] px-5 py-2.5 font-display text-sm font-semibold text-white transition hover:bg-charcoal sm:w-auto md:min-h-0">
                <span>${escHtml(step.ctaLabel || 'Open Zerva AI')}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        `;
      } else {
        if (openLinkEl) {
          openLinkEl.classList.remove('hidden');
          openLinkEl.href = stepUrl;
        }
        if (captionBarEl) captionBarEl.classList.remove('hidden');
        if (badgeEl) badgeEl.textContent = step.badge || '';
        if (targetTextEl) targetTextEl.textContent = imgUrl ? 'Local Screenshot Capture' : stepUrl.replace(/^https?:\/\//, '');
        if (summaryEl) summaryEl.textContent = step.summary || '';

        if (imgUrl) {
          if (interactBtn) interactBtn.classList.add('hidden');
          frameHostEl.innerHTML = `
            <div class="relative w-full overflow-hidden bg-[#F7F4EC]" style="aspect-ratio: 16 / 10;">
              <img src="${escHtml(imgUrl)}" alt="${escHtml(cfg.projectName || 'Zerva AI')} — ${escHtml(stepTitle)}"
                class="h-full w-full object-cover object-top" />
            </div>
          `;
        } else {
          if (interactBtn) interactBtn.classList.remove('hidden');
          renderScaledIframeViewport(frameHostEl, {
            iframeId: 'wnWorkflowIframe',
            targetUrl: stepUrl,
            title: `${cfg.projectName || 'Zerva AI'} — ${stepTitle}`,
            fallbackImgUrl: '',
            fallbackTitle: `${step.badge || 'Section'} · Live Frame`,
            fallbackSubtitle: `Loading ${stepUrl}`,
            ctaLabel: 'Open Section in Zerva AI'
          });

          if (interactBtn && !interactBtn.dataset.bound) {
            interactBtn.dataset.bound = 'true';
            interactBtn.addEventListener('click', () => {
              const nextUnlocked = interactBtn.getAttribute('aria-pressed') !== 'true';
              syncInteractToggleUI(interactBtn, document.getElementById('wnWorkflowIframe'), nextUnlocked);
            });
          }
          syncInteractToggleUI(interactBtn, document.getElementById('wnWorkflowIframe'), false);
        }
      }
    }

    if (animBodyEl) {
      animBodyEl.classList.remove('prod-screen-enter');
      void animBodyEl.offsetWidth;
      animBodyEl.classList.add('prod-screen-enter');
    }
  }

  function renderWhatsNew() {
    const cfg = window.ZERVA_CONTENT;
    if (!cfg) return;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value != null) el.textContent = value;
    };

    setText('wnHeroEyebrow', cfg.eyebrow);
    const badgeEl = document.getElementById('wnStatusBadge');
    if (badgeEl && cfg.statusBadge) {
      badgeEl.innerHTML = `<span class="h-1.5 w-1.5 rounded-full bg-[#0E7490]"></span><span>${escHtml(cfg.statusBadge)}</span>`;
    }

    const headlineEl = document.getElementById('wnHeadline');
    if (headlineEl) {
      headlineEl.innerHTML = `${escHtml(cfg.headlinePrefix)}<span class="whitespace-nowrap"><span class="text-[#0E7490]">${escHtml(cfg.headlineHighlight)}</span>${escHtml(cfg.headlineSuffix)}</span>`;
    }

    setText('wnSubcopy', cfg.subcopy);
    setText('wnPrimaryCtaLabel', cfg.primaryCtaLabel);
    setText('wnSecondaryCtaLabel', cfg.secondaryCtaLabel);

    const primaryCta = document.getElementById('wnPrimaryCta');
    if (primaryCta && cfg.liveUrl) primaryCta.href = cfg.liveUrl;

    renderHeroProductFrame(cfg);

    // Capabilities Grid
    setText('wnCapabilitiesEyebrow', cfg.capabilitiesEyebrow);
    setText('wnCapabilitiesTitle', cfg.capabilitiesTitle);
    setText('wnCapabilitiesIntro', cfg.capabilitiesIntro);

    const capGrid = document.getElementById('wnCapabilitiesGrid');
    if (capGrid && Array.isArray(cfg.capabilities)) {
      capGrid.innerHTML = cfg.capabilities.map(cap => `
        <article class="flex min-w-0 flex-col justify-between rounded-2xl border hairline border-t-[3px] border-t-[#0E7490] bg-surfaceWhite p-6 card-soft card-soft-hover">
          <div>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0E7490]">${escHtml(cap.index)}</span>
              <span class="rounded-full border hairline bg-sageMain px-2.5 py-0.5 font-mono text-[10px] font-medium text-inkMuted">${escHtml(cap.tag)}</span>
            </div>
            <h3 class="mt-3 font-serif text-xl font-bold text-ink sm:text-2xl">${escHtml(cap.title)}</h3>
            <p class="mt-2.5 text-sm leading-relaxed text-inkMuted">${escHtml(cap.description)}</p>
          </div>
          <div class="mt-5 border-t hairline pt-3.5 font-mono text-xs font-semibold text-[#0E7490]">
            ${escHtml(cap.highlightMetric)}
          </div>
        </article>
      `).join('');
    }

    // Workflow / Section-by-Section Spotlight
    setText('wnWorkflowEyebrow', cfg.workflowEyebrow);
    setText('wnWorkflowTitle', cfg.workflowTitle);
    setText('wnWorkflowSubtitle', cfg.workflowSubtitle);
    setText('wnWorkflowBadge', cfg.workflowBadge);
    renderWhatsNewWorkflowStep(activeWnStep);

    // Continuity Comparison (2012 -> Today)
    setText('wnContinuityEyebrow', cfg.continuityEyebrow);
    setText('wnContinuityTitle', cfg.continuityTitle);
    setText('wnContinuityIntro', cfg.continuityIntro);

    const contEl = document.getElementById('wnContinuityCards');
    const comp = cfg.continuityComparison;
    if (contEl && comp) {
      contEl.innerHTML = `
        <div class="flex min-w-0 flex-col justify-between rounded-2xl border hairline border-t-[3px] border-t-charcoal bg-sageAlt/60 p-6 card-soft">
          <div>
            <span class="rounded-full border hairline bg-surfaceWhite px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-inkMuted">2012–2015 Archive</span>
            <h3 class="mt-3 font-serif text-2xl font-bold text-ink">${escHtml(comp.legacyTitle)}</h3>
            <p class="mt-1 text-xs font-semibold text-[#0E7490]">${escHtml(comp.legacySubtitle)}</p>
            <ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-inkMuted">
              ${(comp.legacyPoints || []).map(pt => `
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-charcoal"></span>
                  <span>${escHtml(pt)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <div class="flex min-w-0 flex-col justify-between rounded-2xl border border-[#B9E2EC] border-t-[3px] border-t-[#0E7490] bg-surfaceWhite p-6 card-soft">
          <div>
            <span class="inline-flex items-center gap-1.5 rounded-full border border-[#B9E2EC] bg-[#E4F4F8] px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#0E7490]">
              <span class="h-1.5 w-1.5 rounded-full bg-[#0E7490]"></span>
              Today
            </span>
            <h3 class="mt-3 font-serif text-2xl font-bold text-ink">${escHtml(comp.currentTitle)}</h3>
            <p class="mt-1 text-xs font-semibold text-[#0E7490]">${escHtml(comp.currentSubtitle)}</p>
            <ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-ink">
              ${(comp.currentPoints || []).map(pt => `
                <li class="flex items-start gap-2.5">
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E7490]"></span>
                  <span>${escHtml(pt)}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      `;
    }

    // Closing Strip
    setText('wnClosingEyebrow', cfg.closingEyebrow);
    setText('wnClosingTitle', cfg.closingTitle);
    setText('wnClosingCopy', cfg.closingCopy);
    setText('wnClosingPrimaryLabel', cfg.closingPrimaryCta);
    setText('wnClosingSecondaryLabel', cfg.closingSecondaryCta);

    const closingPrimary = document.getElementById('wnClosingPrimaryBtn');
    if (closingPrimary && cfg.liveUrl) closingPrimary.href = cfg.liveUrl;
  }

  // ---- BOOTSTRAP ----
  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();

    // Navigation & Mobile Menu
    const mBtn = document.getElementById('mobileMenuBtn');
    const mNav = document.getElementById('mobileMenu');
    mBtn.addEventListener('click', () => {
      const isHidden = mNav.classList.toggle('hidden');
      mBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    document.querySelectorAll('.page-logo-trigger, .page-nav-btn, .footer-page-btn, .jump-page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.page) switchPage(btn.dataset.page);
      });
    });

    document.querySelectorAll('.sub-lane-link').forEach(btn => {
      btn.addEventListener('click', () => {
        if (mNav) mNav.classList.add('hidden');
        if (mBtn) mBtn.setAttribute('aria-expanded', 'false');
        renderLane(btn.dataset.subLane);
        switchPage('products');
      });
    });

    document.querySelectorAll('.mobile-page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mNav.classList.add('hidden');
        if (mBtn) mBtn.setAttribute('aria-expanded', 'false');
        switchPage(btn.dataset.page);
      });
    });

    document.getElementById('headerBookMediaBtn').addEventListener('click', () => navigateToSection('partners', 'campaigns'));
    document.getElementById('heroAdCartBtn').addEventListener('click', () => navigateToSection('partners', 'campaigns'));
    document.getElementById('mwcMetricCardBtn').addEventListener('click', () => navigateToSection('mwc', 'mwc'));
    const iamaiBtn = document.getElementById('iamaiMetricCardBtn');
    if (iamaiBtn) iamaiBtn.addEventListener('click', () => navigateToSection('media', 'press'));

    const toggleGovBtn = document.getElementById('toggleGovernanceBtn');
    const govBody = document.getElementById('governanceBody');
    if (toggleGovBtn && govBody) {
      toggleGovBtn.addEventListener('click', () => {
        const hidden = govBody.classList.toggle('hidden');
        toggleGovBtn.setAttribute('aria-expanded', String(!hidden));
        document.getElementById('toggleGovernanceLabel').textContent = hidden ? 'Show Registry' : 'Collapse Registry';
        const icon = document.getElementById('toggleGovernanceIcon');
        if (icon) icon.style.transform = hidden ? 'rotate(0deg)' : 'rotate(180deg)';
      });
    }

    // External Demo Quick Trigger (scrolls to Nokia S40 Exhibit & opens opt-in screen)
    document.getElementById('heroQuickRunBtn').addEventListener('click', () => {
      const exhibitEl = document.getElementById('s40Exhibit');
      if (exhibitEl) exhibitEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      stopAdMedia();
      syncSimBrand();
      showScreen('screenConsent');
    });

    // Physical Feature-Phone Keypad Controls (Non-Touch LCD operated strictly via Hardware Buttons)
    const hwLeft = document.getElementById('hwLeftSoftBtn');
    const hwRight = document.getElementById('hwRightSoftBtn');
    const hwCall = document.getElementById('hwCallBtn');
    const hwEnd = document.getElementById('hwEndBtn');
    const hwOk = document.getElementById('hwDpadOkBtn');
    const hwUp = document.getElementById('hwDpadUpBtn');
    const hwDown = document.getElementById('hwDpadDownBtn');
    const hwLeftDir = document.getElementById('hwDpadLeftBtn');
    const hwRightDir = document.getElementById('hwDpadRightBtn');

    if (hwLeft) hwLeft.addEventListener('click', toggleAudioMute);
    if (hwRight) hwRight.addEventListener('click', () => handleSkipAdTrigger('soft'));
    if (hwEnd) hwEnd.addEventListener('click', () => handleSkipAdTrigger('end'));
    if (hwOk) hwOk.addEventListener('click', () => handleOkOrCallKey('ok'));
    if (hwCall) hwCall.addEventListener('click', () => handleOkOrCallKey('call'));
    if (hwUp) hwUp.addEventListener('click', () => handleDpadDirection('up'));
    if (hwDown) hwDown.addEventListener('click', () => handleDpadDirection('down'));
    if (hwLeftDir) hwLeftDir.addEventListener('click', () => handleDpadDirection('left'));
    if (hwRightDir) hwRightDir.addEventListener('click', () => handleDpadDirection('right'));

    document.querySelectorAll('.t9-key').forEach(k => {
      k.addEventListener('click', () => {
        const ch = k.dataset.t9;
        if (!ch) return;

        if (currentScreen === 'screenDial') {
          if (ch === '#') {
            customDialDigits = '';
          } else if (customDialDigits.length < 13) {
            customDialDigits += ch;
          }
          const numEl = document.getElementById('dialerNum');
          if (numEl) numEl.textContent = customDialDigits || DEFAULT_DIALER_NUM;
          syncSoftKeyLabels();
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
          else if (ch === '2' || ch === '#') { stopAdMedia(); showScreen('screenDial'); }
        }
      });
    });

    document.getElementById('networkToggleBtn').addEventListener('click', () => {
      poorNet = !poorNet;
      syncNetUI();
    });
    document.querySelectorAll('.sim-brand-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const wasPlaying = !document.getElementById('screenPlaying').classList.contains('hidden');
        stopAdMedia();
        activeBrand = btn.dataset.brand;
        syncSimBrand();
        if (wasPlaying) showScreen('screenDial');
      });
    });

    // Home Highlight Slide Action (guarded if legacy banner slot absent)
    const slideBtn = document.getElementById('slideActionBtn');
    if (slideBtn) {
      slideBtn.addEventListener('click', () => {
        const s = HOME_BANNERS[slideIdx];
        if (s.actionLane) {
          renderLane(s.actionLane);
          navigateToSection('products', 'touchpoints');
        } else if (s.actionPage) {
          const mapId = { media: 'press', partners: 'campaigns' };
          navigateToSection(s.actionPage, mapId[s.actionPage] || 'stage');
        }
      });
    }

    // Explainer Video Modal
    document.getElementById('openExplainerModalBtn').addEventListener('click', openExplainerModal);
    document.getElementById('closeVideoModalBtn').addEventListener('click', closeExplainerModal);
    document.getElementById('videoModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'videoModalBackdrop') closeExplainerModal();
    });

    // Product Lanes, Interactive Stepper & Direct Link to Live Simulator
    document.querySelectorAll('.lane-btn').forEach(btn => {
      btn.addEventListener('click', () => renderLane(btn.dataset.lane));
    });
    const prevStepBtn = document.getElementById('prevStepBtn');
    const nextStepBtn = document.getElementById('nextStepBtn');
    if (prevStepBtn) {
      prevStepBtn.addEventListener('click', () => { stopProdAutoPlay(); activeStepIdx--; renderActiveStep(); });
    }
    if (nextStepBtn) {
      nextStepBtn.addEventListener('click', () => { stopProdAutoPlay(); activeStepIdx++; renderActiveStep(); });
    }
    const autoPlayBtn = document.getElementById('autoPlayStepsBtn');
    if (autoPlayBtn) {
      autoPlayBtn.addEventListener('click', () => {
        if (prodAutoPlayTimer) stopProdAutoPlay();
        else startProdAutoPlay();
      });
    }
    const testFlowBtn = document.getElementById('testFlowLiveBtn');
    if (testFlowBtn) {
      testFlowBtn.addEventListener('click', () => switchPage('home', { scrollToId: 'stage' }));
    }

    // Ad Cart
    document.querySelectorAll('.cart-model').forEach(card => {
      card.addEventListener('click', () => { activeModel = card.dataset.model; syncAdCart(); });
    });
    document.querySelectorAll('.cart-placement, .cart-addon').forEach(cb => cb.addEventListener('change', syncAdCart));
    document.getElementById('loadTicketBtn').addEventListener('click', () => {
      const btn = document.getElementById('loadTicketBtn');
      const p = Array.from(document.querySelectorAll('.cart-placement:checked')).map(c => c.value);
      const a = Array.from(document.querySelectorAll('.cart-addon:checked')).map(c => c.value);
      document.getElementById('thankYouPanel').classList.add('hidden');
      document.getElementById('inquiryForm').classList.remove('hidden');

      const areaSelect = document.getElementById('fArea');
      if (areaSelect) {
        const matchOpt = Array.from(areaSelect.options).find(
          o => o.value === 'Ad & Reward Architecture Spec' || o.text.includes('Architecture')
        );
        areaSelect.value = matchOpt ? matchOpt.value : areaSelect.options[0].value;
      }

      document.getElementById('fBrief').value =
        'Settlement Model: ' + MODEL_NAMES[activeModel] +
        '\nTouchpoints Modeled (' + p.length + '): ' + (p.join(', ') || 'Custom Selection') +
        '\nTelemetry & Benchmarks (' + a.length + '): ' + (a.join(', ') || 'Standard Delivery');

      if (btn) {
        btn.className = 'mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-limePulse px-4 py-3 font-display text-sm font-semibold text-ink transition';
        btn.innerHTML = '<span>Architecture spec loaded ✓</span>';
        if (ticketConfirmTimer) clearTimeout(ticketConfirmTimer);
        ticketConfirmTimer = setTimeout(() => {
          btn.className = 'mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-tangerine px-4 py-3 font-display text-sm font-semibold text-ink transition hover:bg-limePulse';
          btn.innerHTML = '<span>Inspect Spec in Licensing Desk</span><i data-lucide="arrow-down-right" class="h-4 w-4 shrink-0"></i>';
          if (window.lucide) lucide.createIcons();
        }, 2200);
      }

      navigateToSection('contact', 'contact');
      notify('Architecture Spec Loaded ✓', 'Your Ad & Reward Architecture configuration is ready in the Licensing & Contact form.');
    });

    // Delegated Dossier triggers (works across dynamic Product lane pills & Spotlight buttons)
    document.addEventListener('click', e => {
      const trig = e.target.closest('.dossier-trigger');
      if (trig && trig.dataset.openDossier) {
        const c = CAMPAIGNS.find(x => x.id === trig.dataset.openDossier);
        if (c) openDossier(c);
      }
    });

    // Campaigns Filter & Dossier Controls
    document.querySelectorAll('.camp-filter').forEach(btn => {
      btn.addEventListener('click', () => { campFilter = btn.dataset.cat; renderCampaigns(); });
    });
    document.querySelectorAll('.quick-case-btn').forEach(btn => {
      btn.addEventListener('click', () => prefillCase(btn.dataset.quickCase));
    });
    document.getElementById('closeDossierBtn').addEventListener('click', closeDossier);
    document.getElementById('dosCloseSecondary').addEventListener('click', closeDossier);
    document.getElementById('dossierBackdrop').addEventListener('click', e => {
      if (e.target.id === 'dossierBackdrop') closeDossier();
    });
    document.getElementById('dosRequestBtn').addEventListener('click', () => {
      if (activeDossier) {
        const lbl = activeDossier.brand + ' — ' + activeDossier.title;
        closeDossier();
        prefillCase(lbl);
      }
    });

    // Profile Drawer Controls
    document.getElementById('closeProfileBtn').addEventListener('click', closeProfileDrawer);
    document.getElementById('closeProfileSecondary').addEventListener('click', closeProfileDrawer);
    document.getElementById('profileBackdrop').addEventListener('click', e => {
      if (e.target.id === 'profileBackdrop') closeProfileDrawer();
    });

    // Esc key closes drawers/modals
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeDossier();
        closeProfileDrawer();
        closeExplainerModal();
      }
    });

    // Press & Offices
    document.querySelectorAll('.press-btn').forEach(btn => {
      btn.addEventListener('click', () => { pressFilter = btn.dataset.press; renderPress(); });
    });
    document.querySelectorAll('.office-btn').forEach(btn => {
      btn.addEventListener('click', () => renderOffice(btn.dataset.office));
    });

    // MWC Partnerships Desk CTA -> Contact form pre-selected to Telco / OEM Partnership
    const mwcPartBtn = document.getElementById('mwcPartnershipBtn');
    if (mwcPartBtn) {
      mwcPartBtn.addEventListener('click', () => {
        document.getElementById('thankYouPanel').classList.add('hidden');
        document.getElementById('inquiryForm').classList.remove('hidden');
        const areaSelect = document.getElementById('fArea');
        if (areaSelect) areaSelect.value = 'Telco / OEM Partnership';
        navigateToSection('contact', 'contact');
        notify('Partnerships Desk', 'Inquiry interest set to Telco / OEM Partnership.');
      });
    }

    // Main Contact Inquiry Form -> /thank-you/ Confirmation State
    document.getElementById('inquiryForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('fName').value.trim();
      const email = document.getElementById('fEmail').value.trim();
      const comp = document.getElementById('fCompany').value.trim();
      const phone = document.getElementById('fPhone').value.trim();
      const area = document.getElementById('fArea').value;
      const err = document.getElementById('fError');

      if (!name || !email || !comp || !phone) {
        err.textContent = 'Please fill in Name, Email, Company Name, and Contact No.';
        err.classList.remove('hidden');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        err.textContent = 'Please provide a valid email address.';
        err.classList.remove('hidden');
        return;
      }
      err.classList.add('hidden');
      document.getElementById('thankYouSummary').textContent =
        `Thank you for sharing, ${name} (${comp}). Someone from the m-AdCall team will reach out regarding "${area}" at ${email} shortly.`;
      document.getElementById('inquiryForm').classList.add('hidden');
      document.getElementById('thankYouPanel').classList.remove('hidden');
      notify('Brief Dispatched', `Inquiry queued for ${comp}.`);
      e.target.reset();
    });

    document.getElementById('thankYouResetBtn').addEventListener('click', () => {
      document.getElementById('thankYouPanel').classList.add('hidden');
      document.getElementById('inquiryForm').classList.remove('hidden');
    });

    // Initial renders & default Home route
    syncSimBrand();
    syncNetUI();
    showScreen('screenDial');
    renderLane('precall');
    syncAdCart();
    renderPartners();
    renderCampaigns();
    renderPeople();
    renderPress();
    renderOffice('indore');
    renderWhatsNew();

    // What's New CTAs
    const wnSecCta = document.getElementById('wnSecondaryCta');
    if (wnSecCta) {
      wnSecCta.addEventListener('click', () => {
        const wfEl = document.getElementById('wnWorkflow');
        if (wfEl) wfEl.scrollIntoView({ behavior: 'smooth' });
      });
    }
    const wnContactBtn = document.getElementById('wnClosingContactBtn');
    if (wnContactBtn) {
      wnContactBtn.addEventListener('click', () => {
        document.getElementById('thankYouPanel')?.classList.add('hidden');
        document.getElementById('inquiryForm')?.classList.remove('hidden');
        const areaSelect = document.getElementById('fArea');
        if (areaSelect) {
          const zOpt = Array.from(areaSelect.options).find(o => o.value.includes('Zerva'));
          if (zOpt) areaSelect.value = zOpt.value;
        }
        navigateToSection('contact', 'contact');
        notify('Zerva AI Desk', 'Inquiry form set to Chapter II — Zerva AI Collaborations.');
      });
    }

    const initialHash = normalizeRouteKey(window.location.hash);
    const initialPath = normalizeRouteKey(window.location.pathname);
    switchPage(initialHash || initialPath || 'home', { skipScroll: true });

    window.addEventListener('hashchange', () => {
      const next = normalizeRouteKey(window.location.hash);
      if (next && next !== currentPage) {
        switchPage(next);
      }
    });
  });
})();
