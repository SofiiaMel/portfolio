import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { useApp, type Lang } from '../lib/context';
import { LINKEDIN, type Route } from '../lib/site';
import { Arrow, ButtonLink, CvButton, RouteLink } from './ui';

export function useNavItems(): [Route, string][] {
  const { T } = useApp();
  return [
    ['home', T('Strona główna', 'Home')],
    ['projekty', T('Projekty', 'Projects')],
    ['o-mnie', T('O mnie', 'About me')],
    ['kontakt', T('Kontakt', 'Contact')],
  ];
}

const LANGS: Lang[] = ['pl', 'en'];

function LangSwitch() {
  const { lang, setLang, T } = useApp();
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const move = () => {
      const active = box.current?.querySelector<HTMLElement>('button.on');
      const pill = box.current?.querySelector<HTMLElement>('.pill');
      if (!active || !pill) return;
      pill.style.width = `${active.offsetWidth}px`;
      pill.style.transform = `translateX(${active.offsetLeft - 3}px)`;
    };
    move();
    document.fonts?.ready.then(move);
    addEventListener('resize', move);
    return () => removeEventListener('resize', move);
  }, [lang]);
  return (
    <div className="lang" ref={box} role="group" aria-label={T('Język strony', 'Site language')}>
      <span className="pill" />
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          className={l === lang ? 'on' : ''}
          aria-pressed={l === lang}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

interface Props {
  headerRef: RefObject<HTMLElement | null>;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
}

export default function Header({ headerRef, menuOpen, setMenuOpen }: Props) {
  const { T, route } = useApp();
  const items = useNavItems();
  const active = route === 'balanse' ? 'projekty' : route;

  useEffect(() => {
    document.body.classList.toggle('mo', menuOpen);
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <header ref={headerRef}>
        <div className="w hd">
          <RouteLink to="home" className="logo">
            Sofiia Melnychuk
          </RouteLink>
          <nav className="mn" aria-label={T('Główna nawigacja', 'Main navigation')}>
            {items.map(([to, label]) => (
              <RouteLink
                key={to}
                to={to}
                className={to === active ? 'ac' : ''}
                aria-current={to === active ? 'page' : undefined}
              >
                {label}
              </RouteLink>
            ))}
          </nav>
          <div className="hr">
            <LangSwitch />
            <CvButton small>
              CV <Arrow to="d" />
            </CvButton>
            <ButtonLink href={LINKEDIN} small>
              {T('Napisz na LinkedIn', 'Message me on LinkedIn')}
            </ButtonLink>
            <button
              type="button"
              className="burger"
              aria-label={T('Menu', 'Menu')}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>
      <div id="mm" inert={!menuOpen}>
        <nav aria-label={T('Menu mobilne', 'Mobile menu')}>
          {items.map(([to, label]) => (
            <RouteLink key={to} to={to} style={{ display: 'block' }} onClick={() => setMenuOpen(false)}>
              {label}
            </RouteLink>
          ))}
        </nav>
        <LangSwitch />
      </div>
    </>
  );
}
