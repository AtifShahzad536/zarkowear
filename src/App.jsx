import React, { Suspense, useEffect, useState } from 'react';
import SiteHeader from './components/layout/SiteHeader';
import SiteFooter from './components/layout/SiteFooter';
import { Outlet, useLocation } from 'react-router-dom';
import ScrollToTopButton from './components/layout/ScrollToTopButton';
import { Toaster } from 'react-hot-toast';
import { lazyWithRetry } from './utils/lazy-retry';
import { useSiteConfig } from './context/SiteConfigContext';
import MaintenancePage from './pages/MaintenancePage';

export const ContentLoadedContext = React.createContext({
  markAsLoaded: () => {},
  isContentLoaded: true,
});

const ChatbotWidget = lazyWithRetry(() => import('./components/ui/ChatbotWidget'), 'ChatbotWidget');

export default function App() {
  const [contentLoaded, setContentLoaded] = useState(true);
  const location = useLocation();
  const { siteSettings } = useSiteConfig();
  const markContentAsLoaded = () => setContentLoaded(true);

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isBuilderRoute = location.pathname.startsWith('/builder');
  const is3DEditor = /^\/builder\/.+/.test(location.pathname) && !location.pathname.startsWith('/builder/models');
  const isMaintenanceMode = Boolean(siteSettings?.systemFeatures?.maintenanceMode) && !isAdminRoute;
  const aiEnabled = siteSettings?.systemFeatures?.aiAssistantEnabled !== false;

  const [loadChatbot, setLoadChatbot] = useState(false);

  useEffect(() => {
    window.__zarkoAppMounted = true;
    window.dispatchEvent(new Event('zarko:ready'));
  }, []);

  useEffect(() => {
    const handleInteraction = () => setLoadChatbot(true);
    const events = ['scroll', 'mousemove', 'touchstart', 'click'];
    events.forEach((e) => window.addEventListener(e, handleInteraction, { once: true, passive: true }));
    const timer = setTimeout(() => setLoadChatbot(true), 8000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, handleInteraction));
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !hasFinePointer) return;

    let lenis;
    let raf;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, smoothTouch: false });
      const loop = (time) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      if (raf) cancelAnimationFrame(raf);
      lenis?.destroy?.();
    };
  }, []);

  return (
    <ContentLoadedContext.Provider
      value={{
        markAsLoaded: markContentAsLoaded,
        isContentLoaded: contentLoaded,
      }}
    >
      {isAdminRoute ? (
        <div className="min-h-screen">
          <Outlet />
          <Toaster position="bottom-right" />
        </div>
      ) : isMaintenanceMode ? (
        <MaintenancePage />
      ) : isBuilderRoute ? (
        <div className={is3DEditor ? 'h-[100vh] overflow-hidden' : 'min-h-screen'}>
          <main className="h-full w-full">
            <Outlet />
          </main>
        </div>
      ) : (
        <div className="bg-white text-black min-h-screen flex flex-col">
          <SiteHeader />
          <div className="flex-1">
            {loadChatbot && aiEnabled && (
              <Suspense fallback={null}>
                <ChatbotWidget />
              </Suspense>
            )}
            <Outlet />
          </div>
          <SiteFooter />
          <ScrollToTopButton />
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 3500,
              style: {
                borderRadius: '6px',
                background: '#000000',
                color: '#FFFFFF',
                border: '1px solid #000000',
                fontSize: '12px',
                fontFamily: 'Inter, system-ui, sans-serif',
              },
            }}
          />
        </div>
      )}
    </ContentLoadedContext.Provider>
  );
}
