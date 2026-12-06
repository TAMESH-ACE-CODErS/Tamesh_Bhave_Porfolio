import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { audioEngine } from '../audio/AudioEngine';

export type Theme = 'dark' | 'light';

export interface ThemeTransition {
  /** Monotonic id so repeated toggles restart the transition reel. */
  id: number;
  to: Theme;
}

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
  /** Active Light<->Dark transition reel (null when idle). */
  transition: ThemeTransition | null;
  clearTransition: (id: number) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  setTheme: () => undefined,
  toggleTheme: () => undefined,
  transition: null,
  clearTransition: () => undefined,
});

const STORAGE_KEY = 'tamesh.theme';
const BOOT_THEME: Theme = 'dark';

export function ThemeProvider({ children }: { children: ReactNode }) {
  // DARK APEX is the law on boot: every load / reload starts dark. The
  // persisted value is never read back, so a light session can never survive
  // a refresh.
  const [theme, setThemeState] = useState<Theme>(BOOT_THEME);
  const [transition, setTransition] = useState<ThemeTransition | null>(null);
  const transitionId = useRef(0);

  const applyTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      // Never leave "light" behind in storage — only the dark default persists.
      if (next === 'dark') window.localStorage.setItem(STORAGE_KEY, 'dark');
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable — the boot state still resolves to dark */
    }
  }, []);

  const setTheme = useCallback(
    (next: Theme) => {
      if (next === theme) return;
      transitionId.current += 1;
      const id = transitionId.current;
      applyTheme(next);
      setTransition({ id, to: next });
      // Compulsory score: L->D deep sub-bass (>= 3.0s) / D->L chimes.
      audioEngine.playThemeTransition(next);
    },
    [applyTheme, theme],
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [setTheme, theme]);

  const clearTransition = useCallback((id: number) => {
    setTransition((current) => (current && current.id === id ? null : current));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (theme === BOOT_THEME) {
      try {
        window.localStorage.setItem(STORAGE_KEY, BOOT_THEME);
      } catch {
        /* noop */
      }
    }
  }, [theme]);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, transition, clearTransition }),
    [theme, setTheme, toggleTheme, transition, clearTransition],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
