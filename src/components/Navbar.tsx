import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import type { LaneKey, PageKey } from '../data/types';

interface NavbarProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey, opts?: { scrollToId?: string; lane?: LaneKey }) => void;
}

const ARCHIVE_PAGES: PageKey[] = ['products', 'adcart', 'partners', 'media', 'mwc'];
const ZERVA_LIVE_URL = 'https://zerva-ai.pages.dev';

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archivePinned, setArchivePinned] = useState(false);
  const [mobileArchiveOpen, setMobileArchiveOpen] = useState(() => ARCHIVE_PAGES.includes(currentPage));
  const archiveMenuRef = useRef<HTMLDivElement>(null);
  const archiveTriggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearHoverCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const navigateAndClose = (page: PageKey, opts?: { scrollToId?: string; lane?: LaneKey }) => {
    clearHoverCloseTimer();
    setMobileOpen(false);
    setArchiveOpen(false);
    setArchivePinned(false);
    onNavigate(page, opts);
  };

  useEffect(() => {
    if (!archiveOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (archiveMenuRef.current && !archiveMenuRef.current.contains(e.target as Node)) {
        setArchiveOpen(false);
        setArchivePinned(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setArchiveOpen(false);
        setArchivePinned(false);
        archiveTriggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [archiveOpen]);

  useEffect(() => () => clearHoverCloseTimer(), []);

  const navLinkClass = (isActive: boolean, extraLayout = '') =>
    isActive
      ? `page-nav-btn${extraLayout} border-b-2 border-[#126B72] pb-1 font-semibold text-[#111A1D] transition-colors`
      : `page-nav-btn${extraLayout} border-b-2 border-transparent pb-1 text-[#111A1D]/80 hover:text-[#126B72] transition-colors`;

  const isArchiveActive = ARCHIVE_PAGES.includes(currentPage);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E3DC] bg-[#F7F6F2]/95 text-[#111A1D] backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <button
          type="button"
          onClick={() => navigateAndClose('home')}
          className="page-logo-trigger flex min-h-[44px] min-w-0 items-center gap-3 group text-left md:min-h-0"
          aria-label="m-AdCall Home"
        >
          <img
            src="/assets/madcall-logo.png"
            alt="m-AdCall — engaging Ads, rewarding Ads"
            className="h-9 w-auto object-contain mix-blend-multiply transition-transform group-hover:scale-[1.02] sm:h-11"
          />
        </button>

        {/* Simplified Desktop Navigation */}
        <nav className="hidden items-center gap-6 font-sans text-sm font-medium text-[#111A1D]/80 lg:flex" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => navigateAndClose('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('whats-new')}
            className={navLinkClass(currentPage === 'whats-new', ' inline-flex items-center gap-1.5')}
          >
            <span>Zerva AI</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#126B72]" title="Current Venture · Chapter II" />
          </button>

          {/* Grouped Legacy Archive Dropdown */}
          <div
            ref={archiveMenuRef}
            className="relative"
            id="legacyArchiveNavGroup"
            onMouseEnter={() => {
              clearHoverCloseTimer();
              setArchiveOpen(true);
            }}
            onMouseLeave={() => {
              if (!archivePinned) {
                clearHoverCloseTimer();
                closeTimerRef.current = window.setTimeout(() => setArchiveOpen(false), 120);
              }
            }}
          >
            <button
              ref={archiveTriggerRef}
              type="button"
              aria-expanded={archiveOpen}
              aria-haspopup="menu"
              onClick={() => {
                clearHoverCloseTimer();
                if (!archiveOpen) {
                  setArchiveOpen(true);
                  setArchivePinned(true);
                } else if (!archivePinned) {
                  // Clicking while hover-opened pins the dropdown open rather than closing under cursor
                  setArchivePinned(true);
                } else {
                  setArchiveOpen(false);
                  setArchivePinned(false);
                }
              }}
              className={navLinkClass(isArchiveActive, ' inline-flex items-center gap-1')}
            >
              <span>Legacy Archive</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${archiveOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <div
              className={`absolute left-0 top-full z-50 pt-2 transition-opacity duration-150 ${
                archiveOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
              }`}
              role="menu"
            >
              <div className="w-72 overflow-hidden rounded-xl border border-[#E6E3DC] bg-white p-2 shadow-xl">
                <p className="px-2.5 pb-1 pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-inkMuted">
                  Technology &amp; Systems
                </p>
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'precall' })}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-[#111A1D] hover:bg-[#F7F6F2] hover:text-[#126B72]"
                >
                  <span>Technology &amp; Touchpoints</span>
                  <span className="font-mono text-[10px] text-inkMuted">PreCall · PreApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('adcart')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-[#111A1D] hover:bg-[#F7F6F2] hover:text-[#126B72]"
                >
                  <span>Ad &amp; Reward Architecture</span>
                  <span className="font-mono text-[10px] text-inkMuted">CPV / CPVV</span>
                </button>

                <div className="my-1.5 border-t border-[#E6E3DC]" />
                <p className="px-2.5 pb-1 pt-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-inkMuted">
                  Campaigns &amp; Milestones
                </p>
                <button
                  type="button"
                  onClick={() => navigateAndClose('partners')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-[#111A1D] hover:bg-[#F7F6F2] hover:text-[#126B72]"
                >
                  <span>Campaigns &amp; Partners</span>
                  <span className="font-mono text-[10px] text-inkMuted">15 Cases</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('media')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-[#111A1D] hover:bg-[#F7F6F2] hover:text-[#126B72]"
                >
                  <span>Press Room &amp; Awards</span>
                  <span className="font-mono text-[10px] text-inkMuted">16 Clippings</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('mwc')}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium text-[#111A1D] hover:bg-[#F7F6F2] hover:text-[#126B72]"
                >
                  <span>MWC 2015 Barcelona</span>
                  <span className="font-mono text-[10px] text-inkMuted">Hall 8 D25</span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('about')}
            className={navLinkClass(currentPage === 'about')}
          >
            About &amp; IP
          </button>

          <button
            type="button"
            onClick={() => navigateAndClose('contact')}
            className={navLinkClass(currentPage === 'contact')}
          >
            Contact
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={ZERVA_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-1.5 rounded-lg bg-[#126B72] px-4 py-2 font-display text-sm font-semibold text-white transition hover:bg-[#0D555B] sm:inline-flex md:min-h-0"
          >
            <span>Explore Zerva AI</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6E3DC] bg-white text-[#111A1D] hover:bg-[#EFECE4] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer overflow-y-auto overscroll-contain border-t border-[#E6E3DC] bg-[#F7F6F2] px-4 py-3 text-[#111A1D] lg:hidden">
          <div className="flex flex-col divide-y divide-[#E6E3DC] font-display text-sm font-semibold">
            <button
              type="button"
              onClick={() => navigateAndClose('home')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${
                currentPage === 'home' ? 'text-[#126B72]' : ''
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose('whats-new')}
              className={`flex min-h-[44px] items-center justify-between py-2.5 text-left ${
                currentPage === 'whats-new' ? 'text-[#126B72]' : ''
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <span>Zerva AI</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#126B72]" />
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#126B72]">
                Chapter II
              </span>
            </button>

            {/* Expandable Legacy Archive Group */}
            <div className="py-1.5">
              <button
                type="button"
                aria-expanded={mobileArchiveOpen}
                onClick={() => setMobileArchiveOpen((prev) => !prev)}
                className={`flex min-h-[44px] w-full items-center justify-between py-1.5 text-left ${
                  isArchiveActive ? 'text-[#126B72]' : ''
                }`}
              >
                <span>Legacy Archive (2012–2015)</span>
                <ChevronDown
                  className={`h-4 w-4 text-inkMuted transition-transform duration-150 ${
                    mobileArchiveOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileArchiveOpen && (
                <div className="mt-1 space-y-1.5 pb-2 pl-2">
                  <button
                    type="button"
                    onClick={() => navigateAndClose('products', { lane: 'precall' })}
                    className="flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E6E3DC] bg-white px-3 py-2 text-left text-xs font-medium text-[#111A1D]"
                  >
                    <span>Technology &amp; Touchpoints</span>
                    <span className="font-mono text-[10px] text-inkMuted">PreCall · PreApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('adcart')}
                    className="flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E6E3DC] bg-white px-3 py-2 text-left text-xs font-medium text-[#111A1D]"
                  >
                    <span>Ad &amp; Reward Architecture</span>
                    <span className="font-mono text-[10px] text-inkMuted">System</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('partners')}
                    className="flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E6E3DC] bg-white px-3 py-2 text-left text-xs font-medium text-[#111A1D]"
                  >
                    <span>Campaigns &amp; Partners</span>
                    <span className="font-mono text-[10px] text-inkMuted">15 Cases</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('media')}
                    className="flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E6E3DC] bg-white px-3 py-2 text-left text-xs font-medium text-[#111A1D]"
                  >
                    <span>Media Coverage &amp; Press</span>
                    <span className="font-mono text-[10px] text-inkMuted">16 Clips</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose('mwc')}
                    className="flex min-h-[42px] w-full items-center justify-between rounded-lg border border-[#E6E3DC] bg-white px-3 py-2 text-left text-xs font-medium text-[#111A1D]"
                  >
                    <span>MWC 2015 Barcelona</span>
                    <span className="font-mono text-[10px] text-inkMuted">Archive</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateAndClose('about')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${
                currentPage === 'about' ? 'text-[#126B72]' : ''
              }`}
            >
              About &amp; IP
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose('contact')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${
                currentPage === 'contact' ? 'text-[#126B72]' : ''
              }`}
            >
              Contact &amp; Desk
            </button>
          </div>

          <a
            href={ZERVA_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#126B72] py-3 font-display text-sm font-semibold text-white transition hover:bg-[#0D555B]"
          >
            <span>Explore Zerva AI</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
