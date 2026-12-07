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

  const VALID_PAGES = new Set(['home', 'products', 'adcart', 'partners', 'about', 'media', 'mwc', 'contact']);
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
  let dosViewMode = 'photo';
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
    } catch (_) {}

    // Update desktop nav active indicators
    document.querySelectorAll('.page-nav-btn').forEach(btn => {
      const p = btn.dataset.page;
      const isProductsBtn = p === 'products' && btn.querySelector('svg, [data-lucide]');
      const active = p === currentPage;
      const baseLayout = isProductsBtn ? ' inline-flex items-center gap-1' : '';
      btn.className = active
        ? `page-nav-btn${baseLayout} border-b-2 border-tangerine pb-1 font-semibold text-ink transition-colors`
        : `page-nav-btn${baseLayout} border-b-2 border-transparent pb-1 hover:text-cobalt transition-colors`;
    });

    // Update mobile nav highlight
    document.querySelectorAll('.mobile-page-btn').forEach(btn => {
      if (btn.dataset.page === 'contact') return;
      const active = btn.dataset.page === currentPage;
      btn.classList.toggle('text-cobalt', active);
    });

    // Stop playing ad video if navigating away from Home
    if (currentPage !== 'home') stopAdMedia();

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
        btn.className = 'sim-brand-btn flex w-full items-center justify-between gap-3 rounded-xl border border-charcoal bg-charcoal px-3.5 py-2.5 text-left text-paper card-soft transition';
        badge.textContent = 'Active';
        badge.className = 'brand-status shrink-0 text-xs font-semibold text-limePulse';
        sub.className = 'brand-sub mt-0.5 block text-xs text-paper/70';
      } else {
        btn.className = 'sim-brand-btn flex w-full items-center justify-between gap-3 rounded-xl border hairline bg-surfaceWhite px-3.5 py-2.5 text-left text-ink card-soft card-soft-hover';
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
      } catch (_) {}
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
          if (video.paused) video.play().catch(() => {});
        } else if (video.paused) {
          video.play().catch(() => {});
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
          video.play().catch(() => {});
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

  // ---- HOME HIGHLIGHTS CAROUSEL ----
  function renderSlide(idx) {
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
        class="h-2 rounded-full transition-all ${i === slideIdx ? 'w-6 bg-cobalt' : 'w-2 bg-sageBorder hover:bg-inkMuted'}"></button>
    `).join('');

    document.querySelectorAll('[data-slide-dot]').forEach(dot => {
      dot.addEventListener('click', () => {
        if (slideInterval) clearInterval(slideInterval);
        renderSlide(Number(dot.dataset.slideDot));
      });
    });
  }

  // ---- PRODUCT LANES ----
  function renderLane(key) {
    const l = LANES[key];
    if (!l) return;
    document.getElementById('laneTag').textContent = l.tag;
    document.getElementById('laneTitle').textContent = l.title;
    document.getElementById('laneDesc').textContent = l.desc;
    document.getElementById('laneFlowTitle').textContent = l.flowTitle;
    document.getElementById('laneDiagramImg').src = l.diagram;
    document.getElementById('laneDiagramImg').alt = l.title + ' diagram';
    document.getElementById('laneDiagramCaption').textContent = l.diagramCaption;

    const appWrap = document.getElementById('laneAppBadgesWrap');
    if (l.appBadges && l.appBadges.length) {
      appWrap.classList.remove('hidden');
      appWrap.classList.add('flex');
      appWrap.innerHTML = l.appBadges.map(ab => `
        <div class="flex items-center gap-2 rounded-lg border hairline bg-surfaceWhite px-3 py-2 shadow-xs">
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
      `<button type="button" data-open-dossier="${b.cid}" class="dossier-trigger rounded-full border border-sageBorder bg-surfaceWhite px-3 py-1 text-xs font-medium text-ink shadow-xs transition hover:border-cobalt hover:text-cobalt">${b.label} ↗</button>`
    ).join('');

    document.getElementById('laneSteps').innerHTML = l.steps.map((s, i) =>
      `<li class="rounded-xl border border-sageBorder/80 bg-sageMain/75 p-4 transition hover:border-tangerine hover:bg-[#EFF8FA]">
        <span class="inline-block rounded-md bg-[#E0F2F7] px-2 py-0.5 text-xs font-semibold text-cobalt">Step ${i + 1}</span>
        <p class="mt-2 text-sm leading-relaxed text-ink">${s}</p>
      </li>`
    ).join('');

    document.querySelectorAll('.lane-btn').forEach(btn => {
      const active = btn.dataset.lane === key;
      if (active) {
        btn.className = 'lane-btn rounded-xl border border-charcoal bg-charcoal p-6 text-left text-paper card-soft transition';
        btn.querySelector('div').className = 'flex items-center justify-between text-xs font-medium text-limePulse';
        btn.querySelector('p').className = 'mt-1.5 text-sm text-paper/75';
      } else {
        btn.className = 'lane-btn rounded-xl border hairline bg-surfaceWhite p-6 text-left text-ink card-soft card-soft-hover';
        btn.querySelector('div').className = 'flex items-center justify-between text-xs font-medium text-inkMuted';
        btn.querySelector('p').className = 'mt-1.5 text-sm text-inkMuted';
      }
    });
    if (window.lucide) lucide.createIcons();
  }

  // ---- AD CART ----
  function syncAdCart() {
    document.getElementById('ticketModel').textContent = MODEL_NAMES[activeModel];
    const placements = Array.from(document.querySelectorAll('.cart-placement:checked')).map(c => c.value);
    const addons = Array.from(document.querySelectorAll('.cart-addon:checked')).map(c => c.value);

    document.getElementById('ticketPlacements').innerHTML = placements.length
      ? placements.map(p => `<span class="rounded-md bg-charcoal px-2.5 py-1 text-xs font-medium text-paper">${p}</span>`).join('')
      : '<span class="text-xs text-inkMuted">None selected</span>';

    document.getElementById('ticketAddons').innerHTML = addons.length
      ? addons.map(a => `<li>• ${a}</li>`).join('')
      : '<li class="text-inkMuted">Standard delivery</li>';

    document.querySelectorAll('.cart-model').forEach(card => {
      const sel = card.dataset.model === activeModel;
      const status = card.querySelector('.cart-status');
      const badge = card.querySelector('div span:first-child');
      if (sel) {
        card.className = 'cart-model rounded-xl border-2 border-limePulse bg-[#1B3B48] p-5 text-left shadow-md transition';
        status.textContent = 'Selected';
        status.className = 'cart-status font-semibold text-limePulse';
        badge.className = 'rounded-md bg-limePulse px-2.5 py-0.5 font-semibold text-ink';
      } else {
        card.className = 'cart-model rounded-xl border border-white/12 bg-charcoalCard/85 p-5 text-left transition hover:border-white/30 hover:bg-charcoalCard';
        status.textContent = 'Choose';
        status.className = 'cart-status text-paper/50';
        badge.className = 'rounded-md bg-white/10 px-2.5 py-0.5 font-semibold text-paper';
      }
    });
  }

  // ---- PARTNERS & 15 CAMPAIGNS ----
  function renderPartners() {
    const partnerGrid = document.getElementById('telcoPartnersGrid');
    if (partnerGrid && STRATEGIC_PARTNER_GROUPS) {
      partnerGrid.innerHTML = STRATEGIC_PARTNER_GROUPS.map(group => `
        <div class="flex flex-col rounded-xl border hairline border-t-[3px] ${group.accent} bg-surfaceWhite p-5 card-soft">
          <div class="flex items-center justify-between gap-2 border-b hairline pb-3">
            <h3 class="font-display text-base font-bold text-ink">${group.category}</h3>
            <span class="rounded-full bg-sageMain px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cobalt">${group.badge}</span>
          </div>
          <div class="mt-4 space-y-3">
            ${group.items.map(item => `
              <div class="rounded-lg border hairline bg-sageMain/60 p-3">
                <div class="flex items-center justify-between gap-2">
                  <p class="font-display text-xs font-bold text-ink">${item.name}</p>
                  ${item.subIcon ? `<img src="${item.subIcon}" alt="${item.name} app" class="h-6 w-6 shrink-0 rounded-sm object-contain" />` : ''}
                </div>
                ${(item.logo || item.secondLogo) ? `
                  <div class="my-2 flex h-10 flex-wrap items-center gap-3 rounded-md bg-surfaceWhite px-2.5 py-1">
                    ${item.logo ? `<img src="${item.logo}" alt="${item.name}" class="max-h-7 max-w-[110px] w-auto object-contain" />` : ''}
                    ${item.secondLogo ? `<img src="${item.secondLogo}" alt="${item.name} secondary" class="max-h-7 max-w-[80px] w-auto object-contain" />` : ''}
                  </div>` : ''}
                ${item.tags ? `
                  <div class="my-2 flex flex-wrap gap-1.5">
                    ${item.tags.map(t => `<span class="rounded-md border hairline bg-surfaceWhite px-2.5 py-1 text-[11px] font-semibold text-ink">${t}</span>`).join('')}
                  </div>` : ''}
                <p class="text-xs leading-relaxed text-inkMuted">${item.detail}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    const wall = document.getElementById('brandPartnersWall');
    if (wall) {
      wall.innerHTML = BRAND_PARTNERS.map(bp => `
        <div class="group flex h-20 flex-col items-center justify-center rounded-xl border hairline bg-surfaceWhite p-2.5 card-soft card-soft-hover" title="${bp.name} · ${bp.cat}">
          <img src="${bp.logo}" alt="${bp.name}" class="max-h-10 max-w-full w-auto object-contain transition-transform group-hover:scale-105" />
          <span class="mt-1 truncate text-[10px] font-medium text-inkMuted">${bp.name}</span>
        </div>
      `).join('');
    }

    const extraList = document.getElementById('additionalAdvertisersList');
    if (extraList && ADDITIONAL_ADVERTISERS) {
      extraList.innerHTML = ADDITIONAL_ADVERTISERS.map(name => `
        <span class="rounded-full border hairline bg-sageMain px-3 py-1 text-xs font-medium text-ink">${name}</span>
      `).join('');
    }
  }

  function renderCampaigns() {
    const items = campFilter === 'all' ? CAMPAIGNS : CAMPAIGNS.filter(c => c.cat === campFilter);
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
    document.getElementById('campaignArchiveGrid').innerHTML = items.map(c => `
      <article data-cid="${c.id}" class="archive-card group flex cursor-pointer flex-col overflow-hidden rounded-xl border hairline border-t-[3px] ${catAccent[c.cat] || 'border-t-cobalt'} bg-surfaceWhite text-ink card-soft card-soft-hover">
        <div class="relative aspect-[16/9] w-full overflow-hidden border-b hairline bg-charcoal">
          <img src="${c.photo}" alt="${c.brand} — ${c.title}" class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
          <span class="absolute top-3 left-3 rounded-md bg-charcoal/80 px-2 py-0.5 font-mono text-[10px] font-bold text-limePulse backdrop-blur-xs">${c.num}</span>
          ${c.logo ? `<div class="absolute bottom-3 left-3 flex h-9 max-w-[110px] items-center justify-center rounded-lg bg-surfaceWhite/95 px-2.5 py-1 shadow-md backdrop-blur-xs"><img src="${c.logo}" alt="${c.brand} logo" class="max-h-6 max-w-full w-auto object-contain" /></div>` : ''}
        </div>
        <div class="flex flex-1 flex-col justify-between p-5">
          <div>
            <div class="flex items-center justify-between gap-2">
              <p class="text-xs font-semibold text-cobalt">${c.brand}</p>
              <span class="shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold text-ink ${prodBadge[c.product] || 'border-sageBorder bg-sageAccent'}">${c.product}</span>
            </div>
            <h3 class="mt-2 font-display text-lg font-bold text-ink">${c.title}</h3>
            <p class="mt-2 text-sm leading-relaxed text-inkMuted">${c.summary}</p>
          </div>
          <div class="mt-5 flex items-center justify-between border-t hairline pt-3.5 text-xs font-semibold text-ink group-hover:text-cobalt">
            <span>Read case study &amp; metrics</span>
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

    document.querySelectorAll('.camp-filter').forEach(btn => {
      const active = btn.dataset.cat === campFilter;
      btn.className = active
        ? 'camp-filter rounded-lg border border-charcoal bg-charcoal px-3.5 py-2 text-xs font-semibold text-paper transition'
        : 'camp-filter rounded-lg border hairline bg-surfaceWhite px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-charcoal';
    });
    if (window.lucide) lucide.createIcons();
  }

  function updateDossierImage() {
    if (!activeDossier) return;
    const dosPhoto = document.getElementById('dosPhoto');
    const photoBtn = document.getElementById('dosViewPhotoBtn');
    const posterBtn = document.getElementById('dosViewPosterBtn');
    if (dosViewMode === 'poster' && activeDossier.poster) {
      dosPhoto.src = activeDossier.poster;
      dosPhoto.className = 'aspect-[16/9] w-full bg-charcoal object-contain p-1';
      posterBtn.className = 'rounded-lg border border-charcoal bg-charcoal px-3 py-1.5 text-xs font-semibold text-paper';
      photoBtn.className = 'rounded-lg border hairline bg-sageMain px-3 py-1.5 text-xs font-semibold text-ink hover:border-charcoal';
    } else {
      dosPhoto.src = activeDossier.photo;
      dosPhoto.className = 'aspect-[16/9] w-full object-cover object-center';
      photoBtn.className = 'rounded-lg border border-charcoal bg-charcoal px-3 py-1.5 text-xs font-semibold text-paper';
      posterBtn.className = 'rounded-lg border hairline bg-sageMain px-3 py-1.5 text-xs font-semibold text-ink hover:border-charcoal';
    }
  }

  function openDossier(c) {
    activeDossier = c;
    dosViewMode = 'photo';
    updateDossierImage();
    document.getElementById('dosMeta').textContent = c.brand + ' · ' + c.product + ' · ' + c.delivery;
    document.getElementById('dosTitle').textContent = c.title;
    document.getElementById('dosSummary').textContent = c.summary;

    const viewSwitch = document.getElementById('dosViewSwitch');
    if (viewSwitch) {
      viewSwitch.classList.toggle('hidden', !c.poster);
    }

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
          <button type="button" id="dosWatchVideoBtn" class="inline-flex items-center gap-2 rounded-lg bg-tangerine px-3.5 py-2 font-display text-xs font-semibold text-ink hover:bg-charcoal hover:text-paper">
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
      <div class="flex flex-col justify-between rounded-xl border hairline border-t-[3px] ${p.accent} bg-surfaceWhite p-6 card-soft card-soft-hover">
        <div>
          <div class="flex items-center gap-3.5">
            <img src="${p.photo}" alt="${p.name} — ${p.role}" class="h-14 w-14 shrink-0 rounded-full border-2 border-tangerine/70 object-cover object-top shadow-sm" />
            <div>
              <h3 class="font-display text-lg font-bold text-ink">${p.name}</h3>
              <span class="text-xs font-semibold text-cobalt">${p.role}</span>
            </div>
          </div>
          <p class="mt-3.5 text-sm leading-relaxed text-inkMuted">${p.shortBio}</p>
        </div>
        <div class="mt-4 flex items-center justify-between border-t hairline pt-3.5">
          <button type="button" data-profile="${p.id}" class="open-profile-btn text-xs font-semibold text-cobalt hover:underline">
            Read Full Bio →
          </button>
          <div class="flex items-center gap-2">
            ${p.socials.map(s => `
              <a href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${p.name} ${s.label}" class="flex h-7 w-7 items-center justify-center rounded-md border hairline text-inkMuted hover:border-charcoal hover:text-ink">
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

    // Governance Registry & Board of Directors
    const regList = document.getElementById('registryFieldsList');
    if (regList && CORPORATE_GOVERNANCE) {
      regList.innerHTML = CORPORATE_GOVERNANCE.registry.map(r => `
        <div class="grid gap-1 py-2.5 sm:grid-cols-12 sm:gap-4">
          <dt class="font-semibold text-ink sm:col-span-4">${r.field}</dt>
          <dd class="text-inkMuted sm:col-span-8">${r.value}</dd>
        </div>
      `).join('');
    }

    const dirBody = document.getElementById('directorsTableBody');
    if (dirBody && CORPORATE_GOVERNANCE) {
      dirBody.innerHTML = CORPORATE_GOVERNANCE.directors.map(d => `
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
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg border hairline bg-sageMain px-3.5 py-2 text-xs font-semibold text-ink hover:border-charcoal">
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
  function renderPress() {
    const strip = document.getElementById('pressOutletsStrip');
    if (strip && PRESS_OUTLETS_STRIP) {
      strip.innerHTML = PRESS_OUTLETS_STRIP.map(outlet => `
        <span class="rounded-lg border hairline bg-sageMain px-3 py-1 text-xs font-semibold text-ink">${outlet}</span>
      `).join('');
    }

    const items = pressFilter === 'all' ? PRESS : PRESS.filter(p => p.tag === pressFilter);
    const pressStyle = {
      awards: { border: 'border-l-[#EAB308]', pill: 'border-[#F3DFA2] bg-[#FEF3C7]' },
      milestones: { border: 'border-l-limePulse', pill: 'border-[#B7DFD1] bg-[#E2F7EE]' },
      industry: { border: 'border-l-cobalt', pill: 'border-[#B9E2EC] bg-[#E4F4F8]' }
    };
    document.getElementById('pressList').innerHTML = items.map(p => {
      const st = pressStyle[p.tag] || pressStyle.industry;
      const footerAction = p.url
        ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-cobalt hover:underline">Read Full Coverage ↗</a>`
        : `<span class="mt-4 inline-block text-[11px] font-medium text-inkMuted">Print / Editorial Archive</span>`;
      return `
        <div class="flex flex-col justify-between rounded-xl border hairline border-l-4 ${st.border} bg-surfaceWhite p-5 card-soft card-soft-hover">
          <div>
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-semibold text-cobalt">${p.outlet}</span>
              <span class="rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize text-ink ${st.pill}">${p.tag}</span>
            </div>
            <p class="mt-3 font-serif text-base font-semibold leading-snug text-ink">"${p.headline}"</p>
          </div>
          ${footerAction}
        </div>
      `;
    }).join('');

    document.querySelectorAll('.press-btn').forEach(btn => {
      const active = btn.dataset.press === pressFilter;
      btn.className = active
        ? 'press-btn rounded-lg border border-charcoal bg-charcoal px-3.5 py-2 text-xs font-semibold text-paper'
        : 'press-btn rounded-lg border hairline bg-surfaceWhite px-3.5 py-2 text-xs font-semibold text-ink hover:border-charcoal';
    });
  }

  function renderOffice(key) {
    const o = OFFICES[key];
    if (!o) return;
    document.getElementById('offTag').textContent = o.tag;
    document.getElementById('offName').textContent = o.name;
    document.getElementById('offAddr').textContent = o.addr;
    document.getElementById('offPhone').textContent = o.phone;
    document.getElementById('offMail').textContent = o.mail;
    document.getElementById('indoreMapCard').classList.toggle('hidden', key !== 'indore');

    document.querySelectorAll('.office-btn').forEach(btn => {
      const active = btn.dataset.office === key;
      btn.className = active
        ? 'office-btn rounded-lg border border-charcoal bg-charcoal px-3.5 py-2.5 text-xs font-semibold text-paper'
        : 'office-btn rounded-lg border hairline bg-surfaceWhite px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-charcoal';
    });
  }

  // ---- BOOTSTRAP ----
  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) lucide.createIcons();

    // Navigation & Mobile Menu
    const mBtn = document.getElementById('mobileMenuBtn');
    const mNav = document.getElementById('mobileMenu');
    mBtn.addEventListener('click', () => mNav.classList.toggle('hidden'));

    document.querySelectorAll('.page-logo-trigger, .page-nav-btn, .footer-page-btn, .jump-page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.page) switchPage(btn.dataset.page);
      });
    });

    document.querySelectorAll('.sub-lane-link').forEach(btn => {
      btn.addEventListener('click', () => {
        renderLane(btn.dataset.subLane);
        switchPage('products');
      });
    });

    document.querySelectorAll('.mobile-page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mNav.classList.add('hidden');
        switchPage(btn.dataset.page);
      });
    });

    document.getElementById('headerBookMediaBtn').addEventListener('click', () => navigateToSection('contact', 'contact'));
    document.getElementById('heroAdCartBtn').addEventListener('click', () => navigateToSection('adcart', 'ad-cart'));
    document.getElementById('mwcMetricCardBtn').addEventListener('click', () => navigateToSection('mwc', 'mwc'));
    const iamaiBtn = document.getElementById('iamaiMetricCardBtn');
    if (iamaiBtn) iamaiBtn.addEventListener('click', () => navigateToSection('media', 'press'));

    const toggleGovBtn = document.getElementById('toggleGovernanceBtn');
    const govBody = document.getElementById('governanceBody');
    if (toggleGovBtn && govBody) {
      toggleGovBtn.addEventListener('click', () => {
        const hidden = govBody.classList.toggle('hidden');
        toggleGovBtn.setAttribute('aria-expanded', String(!hidden));
        document.getElementById('toggleGovernanceLabel').textContent = hidden ? 'Expand Registry & Board' : 'Collapse Registry';
        const icon = document.getElementById('toggleGovernanceIcon');
        if (icon) icon.style.transform = hidden ? 'rotate(180deg)' : 'rotate(0deg)';
      });
    }

    // External Demo Quick Trigger (outside non-touch LCD screen)
    document.getElementById('heroQuickRunBtn').addEventListener('click', () => { stopAdMedia(); syncSimBrand(); showScreen('screenConsent'); });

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

    // Home Highlight Slide Action
    document.getElementById('slideActionBtn').addEventListener('click', () => {
      const s = HOME_BANNERS[slideIdx];
      if (s.actionLane) {
        renderLane(s.actionLane);
        navigateToSection('products', 'touchpoints');
      } else if (s.actionPage) {
        const mapId = { media: 'press', partners: 'campaigns' };
        navigateToSection(s.actionPage, mapId[s.actionPage] || 'stage');
      }
    });

    // Explainer Video Modal
    document.getElementById('openExplainerModalBtn').addEventListener('click', openExplainerModal);
    document.getElementById('closeVideoModalBtn').addEventListener('click', closeExplainerModal);
    document.getElementById('videoModalBackdrop').addEventListener('click', e => {
      if (e.target.id === 'videoModalBackdrop') closeExplainerModal();
    });

    // Product Lanes
    document.querySelectorAll('.lane-btn').forEach(btn => {
      btn.addEventListener('click', () => renderLane(btn.dataset.lane));
    });

    // Ad Cart
    document.querySelectorAll('.cart-model').forEach(card => {
      card.addEventListener('click', () => { activeModel = card.dataset.model; syncAdCart(); });
    });
    document.querySelectorAll('.cart-placement, .cart-addon').forEach(cb => cb.addEventListener('change', syncAdCart));
    document.getElementById('loadTicketBtn').addEventListener('click', () => {
      const p = Array.from(document.querySelectorAll('.cart-placement:checked')).map(c => c.value);
      const a = Array.from(document.querySelectorAll('.cart-addon:checked')).map(c => c.value);
      document.getElementById('thankYouPanel').classList.add('hidden');
      document.getElementById('inquiryForm').classList.remove('hidden');
      document.getElementById('fArea').value = 'Ad Cart Media Spec';
      document.getElementById('fBrief').value =
        'Model: ' + MODEL_NAMES[activeModel] + '\nPlacements: ' + (p.join(', ') || 'Custom Selection') + '\nIntelligence: ' + (a.join(', ') || 'Standard');
      navigateToSection('contact', 'contact');
      notify('Spec Transferred', 'Your Ad Cart configuration is ready in the form.');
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
    document.getElementById('dosViewPhotoBtn').addEventListener('click', () => { dosViewMode = 'photo'; updateDossierImage(); });
    document.getElementById('dosViewPosterBtn').addEventListener('click', () => { dosViewMode = 'poster'; updateDossierImage(); });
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

    // MWC 2015 Booth Slot Form
    document.getElementById('mwcMeetingForm').addEventListener('submit', e => {
      e.preventDefault();
      const date = document.getElementById('mwcDate').value;
      const name = document.getElementById('mwcName').value.trim();
      const email = document.getElementById('mwcEmail').value.trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        notify('Missing Details', 'Please provide your Name/Org and valid work email.');
        return;
      }
      notify('MWC Hall 8 D25 Confirmed', `Thank you, ${name}. Booth meeting queued for ${date}.`);
      e.target.reset();
    });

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
    renderSlide(0);
    slideInterval = setInterval(() => renderSlide(slideIdx + 1), 6500);
    renderLane('precall');
    syncAdCart();
    renderPartners();
    renderCampaigns();
    renderPeople();
    renderPress();
    renderOffice('indore');

    const initialHash = (window.location.hash || '').replace('#', '').toLowerCase();
    switchPage(VALID_PAGES.has(initialHash) ? initialHash : 'home', { skipScroll: true });

    window.addEventListener('hashchange', () => {
      const next = (window.location.hash || '').replace('#', '').toLowerCase();
      if (VALID_PAGES.has(next) && next !== currentPage) {
        switchPage(next);
      }
    });
  });
})();
