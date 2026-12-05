import { useEffect, useState } from 'react';
import { ThemeProvider, useTheme } from './theme/ThemeContext';
import { IntroReel } from './components/reels/IntroReel';
import ThemeToggle from './components/ui/ThemeToggle';
import { AmbientDock } from './components/layout/AmbientDock';
import { Footer } from './components/layout/Footer';
import Hero from './components/hero/Hero';
import WorkShowcase from './features/work/WorkShowcase';
import Credentials from './features/credentials/Credentials';
import Bookshelf from './features/bookshelf/Bookshelf';
import SocialMatrix from './features/social/SocialMatrix';
import ContactDesk from './features/social/ContactDesk';
import QuotesWall from './features/social/QuotesWall';
import { JsonLd } from './seo/JsonLd';
import { audioEngine } from './audio/AudioEngine';

function Shell() {
  const { theme } = useTheme();
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    setReelOpen(true);
  }, []);

  useEffect(() => {
    if (theme) setReelOpen(true);
  }, [theme]);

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

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-body overflow-x-hidden transition-colors duration-500">
      <JsonLd />
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[90] focus:m-4 focus:px-4 focus:py-2 focus:rounded-lg focus:text-[var(--bg)]"
      >
        Skip to content
      </a>
      <ThemeToggle />
      <main id="main">
        <Hero />
        <WorkShowcase />
        <Credentials />
        <Bookshelf />
        <SocialMatrix />
        <ContactDesk />
        <QuotesWall />
      </main>
      <AmbientDock />
      <Footer />
      <IntroReel theme={theme} open={reelOpen} onDone={() => setReelOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}
