import { useEffect, useState } from 'react';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { IntroReel } from './components/reels/IntroReel';
import { ThemeReel } from './components/reels/ThemeReel';
import TopNav from './components/layout/TopNav';
import { Footer } from './components/layout/Footer';
import SocialDock from './components/layout/SocialDock';
import Hero from './components/hero/Hero';
import HeroCompanion from './components/hero/HeroCompanion';
import WorkShowcase from './features/work/WorkShowcase';
import Credentials from './features/credentials/Credentials';
import Bookshelf from './features/bookshelf/Bookshelf';
import SocialMatrix from './features/social/SocialMatrix';
import ContactDesk from './features/social/ContactDesk';
import QuotesWall from './features/social/QuotesWall';
import { HeroStageProvider } from './components/hero/HeroStageContext';
import { JsonLd } from './seo/JsonLd';
import { audioEngine } from './audio/AudioEngine';

function Shell() {
  const { theme } = useTheme();
  const [reelOpen, setReelOpen] = useState(true);
  const [isBooting, setIsBooting] = useState(true);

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
        className="sr-only focus:not-sr-only focus:absolute focus:z-[90] focus:m-4 focus:px-4 focus:py-2 focus:rounded-lg focus:text-[var(--bg)]"
      >
        Skip to content
      </a>
      <TopNav />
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
      <HeroCompanion />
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
