import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type HeroStage = 'photo' | 'face' | 'body';

const ORDER: HeroStage[] = ['photo', 'face', 'body'];

interface HeroStageValue {
  stage: HeroStage;
  setStage: (stage: HeroStage) => void;
  cycle: () => void;
  reset: () => void;
}

const HeroStageContext = createContext<HeroStageValue>({
  stage: 'photo',
  setStage: () => undefined,
  cycle: () => undefined,
  reset: () => undefined,
});

export function HeroStageProvider({ children }: { children: ReactNode }) {
  const [stage, setStage] = useState<HeroStage>('photo');

  const cycle = useCallback(() => {
    setStage((current) => ORDER[(ORDER.indexOf(current) + 1) % ORDER.length]);
  }, []);

  const reset = useCallback(() => setStage('photo'), []);

  const value = useMemo(() => ({ stage, setStage, cycle, reset }), [stage, cycle, reset]);

  return <HeroStageContext.Provider value={value}>{children}</HeroStageContext.Provider>;
}

export function useHeroStage(): HeroStageValue {
  return useContext(HeroStageContext);
}
