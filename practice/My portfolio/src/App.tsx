import { useEffect, useState } from 'react';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { IntroReel } from './components/reels/IntroReel';
import { ThemeReel } from './components/reels/ThemeReel';
import TopNav from './components/layout/TopNav';
import QuoteTicker from './components/layout/QuoteTicker';
import Sanctuary from './components/sanctuary/Sanctuary';
import AdminPanel from './features/admin/AdminPanel';
import { Footer } from './components/layout/Footer';
import SocialDock from './components/layout/SocialDock';
import Hero from './components/hero/Hero';
import WorkShowcase from './features/work/WorkShowcase';
import Credentials from './features/credentials/Credentials';
import Bookshelf from './features/bookshelf/Bookshelf';
import SocialMatrix from './features/social/SocialMatrix';
import ContactDesk from './features/social/ContactDesk';
import QuotesWall from './features/social/QuotesWall';
import { HeroStageProvider } from './components/hero/HeroStageContext';
import { JsonLd } from './seo/JsonLd';
import { audioEngine } from './audio/AudioEngine';
import type { AppRoute } from './lib/types';

type Route = AppRoute;

function readRoute(): Route {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/sanctuary') return 'sanctuary';
  if (path === '/admin') return 'admin';
  return 'home';
}

function Shell() {
  const { theme } = useTheme();
  const [reelOpen, setReelOpen] = useState(true);
  const [isBooting, setIsBooting] = useState(true);
  const [route, setRoute] = useState<Route>(() => readRoute());

  useEffect(() => {
    const onNav = () => setRoute(readRoute());
    window.addEventListener('popstate', onNav);
    window.addEventListener('hashchange', onNav);
    return () => {
      window.removeEventListener('popstate', onNav);
      window.removeEventListener('hashchange', onNav);
    };
  }, []);

  const navigate = (next: Route, hash?: string) => {
    const path = next === 'home' ? '/' : `/${next}`;
    const targetHash = next === 'home' ? (hash ?? '') : '';
    const url = `${path}${targetHash}`;
    const current = `${window.location.pathname}${window.location.hash}`;
    if (current !== url) window.history.pushState({}, '', url);
    setRoute(next);

    if (next === 'home' && targetHash) {
      const id = targetHash.replace('#', '');
      // allow route render before scrolling
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          else window.location.hash = targetHash;
        });
      });
    } else if (next === 'home' && !targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  useEffect(() => {
    const unlock = () => {
      audioEngine.ensure();
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const handleReelDone = () => {
    setReelOpen(false);
    setIsBooting(false);
  };

  const shellClass =
    'min-h-screen bg-[var(--bg)] text-[var(--text)] font-body overflow-x-hidden transition-colors duration-500';

  if (isBooting) {
    // Boot gate: only the reel is mounted so no chrome, portraits or ambient
    // layers can bleed through the overlay while it is playing.
    return (
      <div className={shellClass}>
        <JsonLd />
        <IntroReel theme={theme} open={reelOpen} onDone={handleReelDone} />
      </div>
    );
  }

  return (
    <div className={shellClass}>
      <JsonLd />
      <a
        href="#work"
        onClick={(e) => { e.preventDefault(); navigate('home', '#work'); }}
        className="sr-only focus:not-sr-only focus:absolute focus:z-[90] focus:m-4 focus:px-4 focus:py-2 focus:rounded-lg focus:text-[var(--bg)]"
      >
        Skip to content
      </a>
      <TopNav onNavigate={navigate} route={route} />
      {route === 'sanctuary' ? (
        <Sanctuary onBack={() => navigate('home', '#hero')} />
      ) : route === 'admin' ? (
        <AdminPanel onExit={() => navigate('home')} />
      ) : (
        <>
          <QuoteTicker />
          <main id="main">
            <Hero />
            <WorkShowcase />
            <Credentials />
            <Bookshelf />
            <SocialMatrix />
            <ContactDesk />
            <QuotesWall />
          </main>
          <Footer />
          <SocialDock />
        </>
      )}
      <ThemeReel />
      <IntroReel theme={theme} open={reelOpen} onDone={handleReelDone} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <HeroStageProvider>
        <Shell />
      </HeroStageProvider>
    </ThemeProvider>
  );
}
