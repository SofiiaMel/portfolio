import type { CSSProperties } from 'react';

export const LINKEDIN = 'https://www.linkedin.com/in/sofiia-melnychuk';
export const BEHANCE = 'https://www.behance.net/SofiiaMeln';
export const EMAIL = 'melnychuksofiia26@gmail.com';
export const PHONE = '+48 000 000 000';
/** Plik CV w folderze public/ */
export const CV_FILE = './Sofiia_Melnychuk_CV.pdf';

export type Route = 'home' | 'projekty' | 'balanse' | 'o-mnie' | 'kontakt' | 'styleguide';
export const ROUTES: Route[] = ['home', 'projekty', 'balanse', 'o-mnie', 'kontakt', 'styleguide'];

export const routeFromHash = (): Route => {
  const hash = location.hash.slice(1) as Route;
  return ROUTES.includes(hash) ? hash : 'home';
};

export const img = (name: string) => `./img/${name}`;

/** Opóźnienie animacji wejścia, np. style={delay(0.2)} */
export const delay = (seconds: number, rest: CSSProperties = {}) =>
  ({ '--d': `${seconds}s`, ...rest }) as CSSProperties;
