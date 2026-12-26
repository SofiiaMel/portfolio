import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import Footer from './components/Footer';
import Header from './components/Header';
import { AppContext, type AppContextValue, type Lang } from './lib/context';
import { observeReveals, placeSparklesSoon, startPointerEffects } from './lib/effects';
import { routeFromHash, type Route } from './lib/site';
import About from './pages/About';
import CaseBalanse from './pages/CaseBalanse';
import Contact from './pages/Contact';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Styleguide from './pages/Styleguide';

const PAGES: Record<Route, ComponentType> = {
  home: Home,
  projekty: Projects,
  balanse: CaseBalanse,
  'o-mnie': About,
  kontakt: Contact,
  styleguide: Styleguide,
};
const TITLES: Record<Route, [string, string]> = {
  home: ['Sofiia Melnychuk portfolio', 'Sofiia Melnychuk portfolio'],
  projekty: ['Projekty', 'Projects'],
  balanse: ['BalanSe case study', 'BalanSe case study'],
  'o-mnie': ['O mnie', 'About me'],
  kontakt: ['Kontakt', 'Contact'],
  styleguide: ['Styleguide', 'Styleguide'],
};
const NAME = 'Sofiia Melnychuk';
const LANG_KEY = 'sm-lang';

const readLang = (): Lang => {
  try {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'pl';
  } catch {
    return 'pl';
  }
};
const reducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);
  const [lang, setLangState] = useState<Lang>(readLang);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loader, setLoader] = useState<'in' | 'out' | 'done'>('in');
  const [transition, setTransition] = useState<'' | 'in' | 'out'>('');
  const [fading, setFading] = useState(false);
  const [message, setMessage] = useState({ text: '', on: false });

  const routeRef = useRef(route);
  const busy = useRef(false);
  const toastTimer = useRef(0);
  const zoom = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const booted = loader !== 'in';

  const show = useCallback((next: Route) => {
    routeRef.current = next;
    setRoute(next);
  }, []);

  /* Zmiana podstrony: kolorowe pasy zasłaniają ekran, a pod nimi zmienia się treść. */
  const go = useCallback(
    (next: Route) => {
      setMenuOpen(false);
      if (next === routeRef.current) {
        scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (reducedMotion()) return show(next);
      if (busy.current) return;
      busy.current = true;
      setTransition('in');
      setTimeout(() => {
        // Adres mógł się zmienić w trakcie animacji (np. szybkie „wstecz”).
        show(routeFromHash());
        setTransition('out');
        setTimeout(() => {
          setTransition('');
          busy.current = false;
        }, 700);
      }, 650);
    },
    [show],
  );

  const navigate = useCallback(
    (next: Route) => {
      if (next !== routeRef.current) history.pushState(null, '', `#${next}`);
      go(next);
    },
    [go],
  );

  /* Case study: karta powiększa się na cały ekran. */
  const openCase = useCallback(
    (card: HTMLElement) => {
      const layer = zoom.current!;
      if (reducedMotion()) return navigate('balanse');
      const r = card.getBoundingClientRect();
      Object.assign(layer.style, {
        transition: 'none',
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        background: 'var(--color-card-lilac)',
        opacity: '1',
        borderRadius: 'var(--radius-2xl)',
      });
      void layer.offsetWidth;
      layer.style.transition = '';
      Object.assign(layer.style, { left: '0', top: '0', width: '100vw', height: '100vh', borderRadius: '0' });
      setTimeout(() => {
        history.pushState(null, '', '#balanse');
        show('balanse');
        layer.style.opacity = '0';
      }, 720);
    },
    [navigate, show],
  );

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      /* tryb prywatny: język nie zostanie zapamiętany */
    }
    setFading(true);
    setTimeout(() => {
      setLangState(next);
      setFading(false);
    }, 220);
  }, []);

  const toast = useCallback((text: string) => {
    setMessage({ text, on: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setMessage({ text, on: false }), 2600);
  }, []);

  useEffect(() => {
    const onAddressChange = () => {
      const next = routeFromHash();
      if (next !== routeRef.current) go(next);
    };
    addEventListener('popstate', onAddressChange);
    addEventListener('hashchange', onAddressChange);
    return () => {
      removeEventListener('popstate', onAddressChange);
      removeEventListener('hashchange', onAddressChange);
    };
  }, [go]);

  useEffect(() => {
    const out = setTimeout(() => setLoader('out'), 1500);
    const done = setTimeout(() => setLoader('done'), 2600);
    return () => {
      clearTimeout(out);
      clearTimeout(done);
    };
  }, []);

  useEffect(() => startPointerEffects(cursor.current!, progress.current!, () => header.current), []);

  useLayoutEffect(() => {
    scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);

  useEffect(() => {
    document.documentElement.lang = lang;
    const title = TITLES[route][lang === 'en' ? 1 : 0];
    document.title = route === 'home' ? title : `${title} · ${NAME}`;
  }, [route, lang]);

  useEffect(() => {
    if (!booted) return;
    placeSparklesSoon();
    return observeReveals();
  }, [route, lang, booted]);

  const context = useMemo<AppContextValue>(
    () => ({ lang, setLang, route, navigate, openCase, toast }),
    [lang, setLang, route, navigate, openCase, toast],
  );
  const Page = PAGES[route];
  const isDocument = route === 'styleguide';

  return (
    <AppContext.Provider value={context}>
      {loader !== 'done' && (
        <div id="ld" className={loader === 'out' ? 'out' : ''} aria-hidden="true">
          <div className="nm">
            {[...NAME].map((char, i) => (
              <span key={i} style={{ animationDelay: `${i * 0.035}s` }}>
                {char === ' ' ? '\u00a0' : char}
              </span>
            ))}
          </div>
          <div className="bar" />
        </div>
      )}
      <div id="tr" className={transition} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div id="zoom" ref={zoom} />
      <div id="prog" ref={progress} />
      <div id="cur" ref={cursor} />
      <div id="toast" className={message.on ? 'on' : ''} role="status">
        {message.text}
      </div>
      {/* Styleguide to dokument, nie podstrona portfolio: bez nagłówka i stopki */}
      {!isDocument && <Header headerRef={header} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />}
      <main id="app" key={`${route}-${lang}`} style={{ opacity: fading ? 0 : 1 }}>
        <Page />
      </main>
      {!isDocument && <Footer key={`${lang}-${route}`} />}
    </AppContext.Provider>
  );
}
