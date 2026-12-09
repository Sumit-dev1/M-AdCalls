import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import type { LaneKey, PageKey } from '../data/types';

interface NavbarProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey, opts?: { scrollToId?: string; lane?: LaneKey }) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateAndClose = (page: PageKey, opts?: { scrollToId?: string; lane?: LaneKey }) => {
    setMobileOpen(false);
    onNavigate(page, opts);
  };

  const navLinkClass = (isActive: boolean, extraLayout = '') =>
    isActive
      ? `page-nav-btn${extraLayout} border-b-2 border-cobalt pb-1 font-semibold text-ink transition-colors`
      : `page-nav-btn${extraLayout} border-b-2 border-transparent pb-1 hover:text-cobalt transition-colors`;

  const isTechActive = currentPage === 'products' || currentPage === 'adcart';
  const isMilestonesActive = currentPage === 'media' || currentPage === 'mwc';

  return (
    <header className="sticky top-0 z-40 border-b hairline bg-sageMain/95 backdrop-blur-md">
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

        <nav className="hidden items-center gap-6 font-sans text-sm font-medium text-ink/80 lg:flex" aria-label="Primary Navigation">
          <button
            type="button"
            onClick={() => navigateAndClose('home')}
            className={navLinkClass(currentPage === 'home')}
          >
            Home
          </button>

          {/* Technology & Architecture Dropdown */}
          <div className="relative group" id="productsNavGroup">
            <button
              type="button"
              onClick={() => navigateAndClose('products')}
              className={navLinkClass(isTechActive, ' inline-flex items-center gap-1')}
            >
              <span>Technology</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="pointer-events-none absolute left-0 top-full z-50 pt-2 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
              <div className="w-64 overflow-hidden rounded-xl border hairline bg-surfaceWhite p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'precall' })}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-ink hover:bg-[#EAF6F9] hover:text-cobalt"
                >
                  <span>Technology &amp; Touchpoints</span>
                  <span className="font-mono text-[10px] text-inkMuted">Overview</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'precall' })}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-ink hover:bg-[#EAF6F9] hover:text-cobalt"
                >
                  <span>MAd-PreCall Engine</span>
                  <span className="font-mono text-[10px] text-inkMuted">7 steps</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'preapp' })}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-ink hover:bg-[#EAF6F9] hover:text-cobalt"
                >
                  <span>MAd-PreApp Layer</span>
                  <span className="font-mono text-[10px] text-inkMuted">5 steps</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'inapp' })}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-ink hover:bg-[#EAF6F9] hover:text-cobalt"
                >
                  <span>m-AdCall App &amp; InApp</span>
                  <span className="font-mono text-[10px] text-inkMuted">Hub</span>
                </button>
                <div className="my-1 border-t hairline" />
                <button
                  type="button"
                  onClick={() => navigateAndClose('adcart')}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold text-cobalt hover:bg-[#EAF6F9]"
                >
                  <span>Ad &amp; Reward Architecture</span>
                  <span className="font-mono text-[10px] text-cobalt">System</span>
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('partners')}
            className={navLinkClass(currentPage === 'partners')}
          >
            Campaigns
          </button>

          {/* Milestones Dropdown */}
          <div className="relative group" id="milestonesNavGroup">
            <button
              type="button"
              onClick={() => navigateAndClose('media')}
              className={navLinkClass(isMilestonesActive, ' inline-flex items-center gap-1')}
            >
              <span>Milestones</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="pointer-events-none absolute left-0 top-full z-50 pt-2 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
              <div className="w-56 overflow-hidden rounded-xl border hairline bg-surfaceWhite p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => navigateAndClose('media')}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-ink hover:bg-[#EAF6F9] hover:text-cobalt"
                >
                  <span>Press Room (16 Clippings)</span>
                  <span className="font-mono text-[10px] text-inkMuted">Media</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('mwc')}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium text-ink hover:bg-[#EAF6F9] hover:text-cobalt"
                >
                  <span>MWC 2015 Barcelona</span>
                  <span className="font-mono text-[10px] text-inkMuted">Archive</span>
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
            onClick={() => navigateAndClose('whats-new')}
            className={navLinkClass(currentPage === 'whats-new', ' inline-flex items-center gap-1.5')}
          >
            <span>What’s New</span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E7490]" title="Active Venture · Zerva AI" />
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
          <button
            type="button"
            onClick={() => navigateAndClose('partners', { scrollToId: 'campaigns' })}
            className="hidden min-h-[44px] rounded-lg border border-charcoal bg-charcoal px-4 py-2 font-display text-sm font-semibold text-paper transition hover:bg-cobalt hover:border-cobalt hover:text-white sm:inline-flex items-center gap-1.5 md:min-h-0"
          >
            <span>Explore Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-sageBorder bg-surfaceWhite text-ink hover:bg-sageAccent lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-drawer overflow-y-auto overscroll-contain border-t hairline bg-sageMain px-4 py-3 lg:hidden">
          <div className="flex flex-col divide-y divide-sageBorder font-display text-sm font-semibold">
            <button
              type="button"
              onClick={() => navigateAndClose('home')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${currentPage === 'home' ? 'text-cobalt' : ''}`}
            >
              Home — Interactive 2G Artifact
            </button>

            <div className="py-2">
              <button
                type="button"
                onClick={() => navigateAndClose('products')}
                className={`flex min-h-[44px] w-full items-center py-1.5 text-left ${currentPage === 'products' ? 'text-cobalt' : ''}`}
              >
                Technology &amp; Flows
              </button>
              <div className="mt-1 grid grid-cols-1 gap-1.5 pb-1 pl-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'precall' })}
                  className="flex min-h-[44px] items-center justify-between rounded-lg border hairline bg-surfaceWhite px-3 py-2 text-left text-xs font-medium text-ink"
                >
                  <span>MAd-PreCall</span>
                  <span className="font-mono text-[10px] text-inkMuted">7 steps</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'preapp' })}
                  className="flex min-h-[44px] items-center justify-between rounded-lg border hairline bg-surfaceWhite px-3 py-2 text-left text-xs font-medium text-ink"
                >
                  <span>MAd-PreApp</span>
                  <span className="font-mono text-[10px] text-inkMuted">5 steps</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose('products', { lane: 'inapp' })}
                  className="flex min-h-[44px] items-center justify-between rounded-lg border hairline bg-surfaceWhite px-3 py-2 text-left text-xs font-medium text-ink"
                >
                  <span>App &amp; InApp</span>
                  <span className="font-mono text-[10px] text-inkMuted">Hub</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateAndClose('adcart')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${currentPage === 'adcart' ? 'text-cobalt' : ''}`}
            >
              Ad &amp; Reward Architecture
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose('partners')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${currentPage === 'partners' ? 'text-cobalt' : ''}`}
            >
              Campaigns &amp; Partners (15)
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose('media')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${currentPage === 'media' ? 'text-cobalt' : ''}`}
            >
              Media Coverage (16 Clippings)
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose('mwc')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${currentPage === 'mwc' ? 'text-cobalt' : ''}`}
            >
              MWC 2015 Barcelona
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose('about')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${currentPage === 'about' ? 'text-cobalt' : ''}`}
            >
              About, Founders &amp; IP
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose('whats-new')}
              className={`flex min-h-[44px] items-center justify-between py-2.5 text-left ${currentPage === 'whats-new' ? 'text-cobalt' : ''}`}
            >
              <span className="inline-flex items-center gap-2">
                <span>What’s New — Zerva AI</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0E7490]">
                Chapter II
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigateAndClose('contact')}
              className={`flex min-h-[44px] items-center py-2.5 text-left ${currentPage === 'contact' ? 'text-cobalt' : ''}`}
            >
              Licensing &amp; Contact
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigateAndClose('partners')}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-tangerine py-3 font-display text-sm font-semibold text-ink"
          >
            <span>Explore Verified Archive</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
