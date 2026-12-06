import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type ModelMode = 'face' | 'body';

interface HeroStageValue {
  mode: ModelMode;
  /** Tapping the portrait image is the ONLY way to switch Face <-> Body. */
  toggleMode: () => void;
  setMode: (mode: ModelMode) => void;
}

const HeroStageContext = createContext<HeroStageValue>({
  mode: 'face',
  toggleMode: () => undefined,
  setMode: () => undefined,
});

export function HeroStageProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ModelMode>('face');
  const toggleMode = useCallback(() => setMode((m) => (m === 'face' ? 'body' : 'face')), []);
  const value = useMemo(() => ({ mode, toggleMode, setMode }), [mode, toggleMode]);
  return <HeroStageContext.Provider value={value}>{children}</HeroStageContext.Provider>;
}

export function useHeroStage(): HeroStageValue {
  return useContext(HeroStageContext);
}
