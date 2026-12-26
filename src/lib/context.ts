import { createContext, useContext } from 'react';
import type { Route } from './site';

export type Lang = 'pl' | 'en';

export interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  route: Route;
  /** Przejście na inną podstronę z animacją */
  navigate: (route: Route) => void;
  /** Otwarcie case study z efektem powiększenia karty */
  openCase: (card: HTMLElement) => void;
  toast: (message: string) => void;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp działa tylko wewnątrz <App>');
  const T = (pl: string, en: string) => (value.lang === 'en' ? en : pl);
  return { ...value, T };
}
