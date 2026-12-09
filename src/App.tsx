import { useCallback, useEffect, useRef, useState } from 'react';
import { DossierDrawer } from './components/DossierDrawer';
import { ExplainerModal } from './components/ExplainerModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProfileDrawer } from './components/ProfileDrawer';
import { Toast } from './components/Toast';
import { TopUtilityBar } from './components/TopUtilityBar';
import { CAMPAIGNS } from './data/partnersData';
import type { CampaignItem, LaneKey, PageKey, PersonProfile } from './data/types';
import { AboutSection } from './sections/AboutSection';
import { ArchitectureSection } from './sections/ArchitectureSection';
import { ContactSection, type ContactPrefill } from './sections/ContactSection';
import { HomeSection } from './sections/HomeSection';
import { MediaSection } from './sections/MediaSection';
import { MwcSection } from './sections/MwcSection';
import { PartnersSection } from './sections/PartnersSection';
import { ProductsSection } from './sections/ProductsSection';
import { WhatsNewSection } from './sections/WhatsNewSection';
import { resolveCurrentRoute, syncBrowserUrlAndMeta } from './utils/routing';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>(() =>
    resolveCurrentRoute(window.location.pathname, window.location.hash)
  );
  const [activeLaneKey, setActiveLaneKey] = useState<LaneKey>('precall');
  const [activeDossier, setActiveDossier] = useState<CampaignItem | null>(null);
  const [activeProfile, setActiveProfile] = useState<PersonProfile | null>(null);
  const [explainerOpen, setExplainerOpen] = useState(false);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);
  const [toast, setToast] = useState<{ title: string; msg: string } | null>(null);
  const [mcaRegistryTrigger, setMcaRegistryTrigger] = useState(0);
  const pendingHashRef = useRef<string | null>(
    typeof window !== 'undefined' && window.location.hash ? window.location.hash : null
  );

  const notify = useCallback((title: string, msg: string) => {
    setToast({ title, msg });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const hashToSync = pendingHashRef.current || undefined;
    pendingHashRef.current = null;
    syncBrowserUrlAndMeta(currentPage, hashToSync);
  }, [currentPage]);

  useEffect(() => {
    const syncFromLocation = () => {
      pendingHashRef.current = window.location.hash || null;
      setCurrentPage(resolveCurrentRoute(window.location.pathname, window.location.hash));
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const navigate = useCallback(
    (page: PageKey, opts?: { scrollToId?: string; lane?: LaneKey; skipScroll?: boolean; hash?: string }) => {
      if (opts?.lane) setActiveLaneKey(opts.lane);
      pendingHashRef.current = opts?.hash ? `#${opts.hash.replace(/^#/, '')}` : null;

      if (page === 'about' && opts?.hash === 'mca-registry') {
        setMcaRegistryTrigger((n) => n + 1);
      }

      if (page === currentPage) {
        syncBrowserUrlAndMeta(page, pendingHashRef.current || undefined);
        pendingHashRef.current = null;
      } else {
        setCurrentPage(page);
      }

      if (opts?.scrollToId) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(opts.scrollToId!);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      } else if (!opts?.skipScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPage]
  );

  const handleOpenDossier = useCallback((campaignId: string) => {
    const found = CAMPAIGNS.find((c) => c.id === campaignId);
    if (found) setActiveDossier(found);
  }, []);

  const handleRequestCaseStudy = useCallback(
    (caseLabel: string) => {
      setContactPrefill({
        area: 'Specific Case Study Request',
        brief: `Hi Arpit & m-AdCall team, please share the detailed case study for: ${caseLabel}.`,
        nonce: Date.now(),
      });
      navigate('contact', { scrollToId: 'contact' });
      notify('Case Study Loaded', `Inquiry pre-filled for ${caseLabel}.`);
    },
    [navigate, notify]
  );

  const handleTransferArchitectureSpec = useCallback(
    (briefText: string) => {
      setContactPrefill({
        area: 'Ad & Reward Architecture Spec',
        brief: briefText,
        nonce: Date.now(),
      });
      navigate('contact', { scrollToId: 'contact' });
      notify('Architecture Spec Loaded ✓', 'Your Ad & Reward Architecture configuration is ready in the Licensing & Contact form.');
    },
    [navigate, notify]
  );

  const handleConnectPartnershipsDesk = useCallback(() => {
    setContactPrefill({
      area: 'Telco / OEM Partnership',
      brief: '',
      nonce: Date.now(),
    });
    navigate('contact', { scrollToId: 'contact' });
    notify('Partnerships Desk', 'Inquiry interest set to Founder & Historical Partnerships Desk.');
  }, [navigate, notify]);

  const handleContactZervaFounders = useCallback(() => {
    setContactPrefill({
      area: 'Zerva AI Collaboration & Early Access',
      brief: '',
      nonce: Date.now(),
    });
    navigate('contact', { scrollToId: 'contact' });
    notify('Zerva AI Desk', 'Inquiry form set to Chapter II — Zerva AI Collaborations.');
  }, [navigate, notify]);

  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-tangerine selection:text-ink">
      <Toast toast={toast} />
      <TopUtilityBar />
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeSection
            isActivePage
            onNavigate={navigate}
            onOpenExplainer={() => setExplainerOpen(true)}
            onOpenDossier={handleOpenDossier}
            onContactZerva={handleContactZervaFounders}
            onNotify={notify}
          />
        )}
        {currentPage === 'products' && (
          <ProductsSection
            isActivePage
            activeLaneKey={activeLaneKey}
            onSelectLane={setActiveLaneKey}
            onNavigate={navigate}
            onOpenDossier={handleOpenDossier}
          />
        )}
        {currentPage === 'adcart' && (
          <ArchitectureSection
            onOpenDossier={handleOpenDossier}
            onTransferSpec={handleTransferArchitectureSpec}
          />
        )}
        {currentPage === 'partners' && (
          <PartnersSection
            onOpenDossier={handleOpenDossier}
            onRequestCaseStudy={handleRequestCaseStudy}
          />
        )}
        {currentPage === 'about' && (
          <AboutSection
            onOpenProfile={setActiveProfile}
            onNavigate={(page) => navigate(page)}
            mcaRegistryTrigger={mcaRegistryTrigger}
          />
        )}
        {currentPage === 'whats-new' && <WhatsNewSection onContactFounders={handleContactZervaFounders} />}
        {currentPage === 'media' && (
          <MediaSection
            onNavigate={navigate}
            onContactPressDesk={() => {
              setContactPrefill({
                area: 'Press & Archival Materials Request',
                brief: 'Hi Arpit & m-AdCall team, requesting press kit / archival clipping details.',
                nonce: Date.now(),
              });
              navigate('contact', { scrollToId: 'contact' });
              notify('Press & Archive Desk', 'Inquiry form set to Media & Archival Materials.');
            }}
          />
        )}
        {currentPage === 'mwc' && <MwcSection onConnectPartnershipsDesk={handleConnectPartnershipsDesk} />}
        {currentPage === 'contact' && <ContactSection prefill={contactPrefill} onNotify={notify} />}
        {currentPage === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={(page, opts) => navigate(page, opts)} />

      <DossierDrawer
        campaign={activeDossier}
        onClose={() => setActiveDossier(null)}
        onRequestCaseStudy={handleRequestCaseStudy}
        onPlayExplainer={() => setExplainerOpen(true)}
      />
      <ProfileDrawer person={activeProfile} onClose={() => setActiveProfile(null)} />
      <ExplainerModal open={explainerOpen} onClose={() => setExplainerOpen(false)} />
    </div>
  );
}

export default App;
