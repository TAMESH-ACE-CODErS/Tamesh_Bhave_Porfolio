import { motion, type TargetAndTransition } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

type Phase = 'idle' | 'supernova' | 'blackhole' | 'expansion';

const PHASE_MS: Record<Exclude<Phase, 'idle'>, number> = {
  supernova: 1500,
  blackhole: 1600,
  expansion: 1600,
};

interface CosmicToggleProps {
  onToggle: () => void;
  theme: 'dark' | 'light';
  size?: number;
}

/**
 * Cosmic theme trigger: Universe -> Supernova -> Black Hole -> Expansion,
 * then launches the theme transition reel via the parent callback.
 */
export default function CosmicToggle({ onToggle, theme, size = 30 }: CosmicToggleProps) {
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const trigger = () => {
    setPhase('supernova');
    timers.current.push(window.setTimeout(() => setPhase('blackhole'), PHASE_MS.supernova));
    timers.current.push(
      window.setTimeout(() => {
        setPhase('expansion');
        timers.current.push(window.setTimeout(() => {
          setPhase('idle');
          onToggle();
        }, PHASE_MS.expansion));
      }, PHASE_MS.supernova + PHASE_MS.blackhole),
    );
  };

  const animate: TargetAndTransition =
    phase === 'idle'
      ? { scale: 1, opacity: 1, rotate: 0 }
      : phase === 'supernova'
        ? { scale: [1, 0.04], opacity: [1, 0.85], rotate: [0, -30] }
        : phase === 'blackhole'
          ? { scale: [0.04, 0.015], opacity: [0.85, 0.7] }
          : { scale: [0.015, 1.35, 1], opacity: [0.7, 1, 1], rotate: [25, 0, 0] };

  const transition =
    phase === 'idle'
      ? { duration: 0.4, ease: 'easeOut' as const }
      : phase === 'expansion'
        ? { duration: 1.6, ease: 'easeInOut' as const }
        : { duration: phase === 'supernova' ? 1.5 : 1.6, ease: 'easeInOut' as const };

  const palette = theme === 'dark'
    ? { core: '#e8e6e1', ring: '#c9c6bd', halo: 'rgba(200,161,90,0.35)' }
    : { core: '#5b21b6', ring: '#6d28d9', halo: 'rgba(45,212,191,0.30)' };

  return (
    <button
      type="button"
      onClick={trigger}
      aria-label={theme === 'dark' ? 'Cosmic theme shift — switch to aqua light mode' : 'Cosmic theme shift — switch to dark apex mode'}
      title={theme === 'dark' ? 'Cosmic shift · Light' : 'Cosmic shift · Dark'}
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      <motion.span
        key={phase}
        animate={animate}
        transition={transition}
        style={{
          display: 'block',
          width: size,
          height: size,
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 35%, ${palette.core}, ${palette.ring})`,
          boxShadow: `0 0 14px ${palette.halo}`,
          originX: 0.5,
          originY: 0.5,
        }}
      />
    </button>
  );
}
