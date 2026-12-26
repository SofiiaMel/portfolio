import { useEffect, useRef, useState, type ReactNode } from 'react';
import CtaBlock from '../components/CtaBlock';
import { Arrow, Blob, ButtonSoon, CaseButton, Dots, Lines, LiveDot, Sparkle, Tags } from '../components/ui';
import { useApp } from '../lib/context';
import { delay, img } from '../lib/site';

type Category = 'app' | 'web' | 'shop' | 'crm' | 'landing';
interface Project {
  key: string;
  color: string;
  tags: ReactNode[];
  title: string;
  text: string;
  categories: Category[];
  ready?: boolean;
  live?: boolean;
}

export default function Projects() {
  const { T } = useApp();
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const grid = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  const live = (
    <>
      <LiveDot />
      {T('Działa na żywo', 'Live')}
    </>
  );
  const webApp = T('Aplikacja webowa', 'Web app');
  const projects: Project[] = [
    {
      key: 'balanse',
      color: 'lilac',
      tags: [T('Aplikacja mobilna', 'Mobile app'), '2025'],
      title: 'BalanSe',
      text: T(
        'Aplikacja wellness: nawyki, nastrój i zdrowie w jednym miejscu.',
        'A wellness app: habits, mood and health in one place.',
      ),
      categories: ['app'],
      ready: true,
    },
    {
      key: 'amigurumi',
      color: 'pink',
      tags: ['E-commerce', T('Konkurs', 'Competition'), '2025'],
      title: 'Amigurumi-Mir',
      text: T(
        'Sklep z ręcznie robionymi zabawkami. Projekt na konkurs.',
        'An online shop for handmade toys. A competition project.',
      ),
      categories: ['shop'],
    },
    {
      key: 'rilkon',
      color: 'butter',
      tags: [live, 'CRM', webApp],
      title: 'RealCon',
      text: T(
        'System CRM dla agencji nieruchomości: oferty, transakcje i wyniki zespołu.',
        'A CRM for real estate agencies: listings, deals and team results.',
      ),
      categories: ['crm', 'app'],
      live: true,
    },
    {
      key: 'yonas',
      color: 'sky',
      tags: [live, 'CRM', webApp],
      title: 'Yonas',
      text: T(
        'System CRM do rekrutacji: stanowiska, kandydaci i wyniki zespołu.',
        'A recruitment CRM: positions, candidates and team results.',
      ),
      categories: ['crm', 'app'],
      live: true,
    },
    {
      key: 'prepup',
      color: 'sage',
      tags: [T('Edukacja', 'Education'), T('Aplikacja', 'App')],
      title: 'PrepUp',
      text: T(
        'Aplikacja, która pomaga ósmoklasistom przygotować się do egzaminu.',
        'An app that helps eighth graders prepare for their final exam.',
      ),
      categories: ['app'],
    },
    {
      key: 'tutor',
      color: 'lilac',
      tags: ['Landing page', T('Edukacja', 'Education')],
      title: 'Tutor Finder',
      text: T(
        'Landing page: szybkie znalezienie korepetytora dla ucznia.',
        'Landing page: find a tutor for a student, fast.',
      ),
      categories: ['web', 'landing'],
    },
    {
      key: 'soren',
      color: 'peach',
      tags: ['Landing page', 'Premium'],
      title: 'Soren',
      text: T('Landing page sklepu z luksusowymi zegarkami.', 'Landing page for a luxury watch store.'),
      categories: ['web', 'landing', 'shop'],
    },
    {
      key: 'carolina',
      color: 'pink',
      tags: [T('Strona www', 'Website'), 'Redesign', '2025'],
      title: 'Carolina Cafe & Catering',
      text: T(
        'Redesign strony kawiarni: menu, zamówienia i kontakt.',
        'A café website redesign: menu, orders and contact.',
      ),
      categories: ['web'],
    },
  ];
  const filters: [Category | 'all', string][] = [
    ['all', T('Wszystkie', 'All')],
    ['app', T('Aplikacje', 'Apps')],
    ['web', T('Strony www', 'Websites')],
    ['shop', 'E-commerce'],
    ['crm', 'CRM'],
    ['landing', 'Landing page'],
  ];

  /* Po zmianie filtra karty pojawiają się od nowa, jedna po drugiej. */
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const cards = [...grid.current!.querySelectorAll<HTMLElement>('.gc')].filter((c) => c.style.display !== 'none');
    cards.forEach((c) => c.classList.remove('on'));
    const timers = cards.map((c, i) => setTimeout(() => c.classList.add('on'), 40 + i * 40));
    return () => timers.forEach(clearTimeout);
  }, [filter]);

  return (
    <>
      <section className="ph2">
        <Blob color="card-butter" w={440} h={340} style={{ right: -60, top: -80 }} />
        <Blob color="card-pink" w={300} h={240} opacity={0.8} style={{ right: '22%', top: 120 }} />
        <Sparkle size={44} style={{ right: '14%', top: 80 }} />
        <Dots style={{ right: '30%', top: 60 }} />
        <div className="w z">
          <h1 className="pt">
            <Lines items={[T('Projekty', 'Projects')]} />
          </h1>
          <p className="lead rv" style={delay(0.2)}>
            {T(
              'Aplikacje, strony, sklepy i systemy CRM. Przy każdym projekcie piszę, jaki był problem, co zrobiłam i co z tego wyszło.',
              'Apps, websites, online shops and CRM systems. For each project I describe the problem, what I did and how it turned out.',
            )}
          </p>
          <div className="flt rv" style={delay(0.3)} role="group" aria-label={T('Filtr projektów', 'Project filter')}>
            {filters.map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={key === filter ? 'on' : ''}
                aria-pressed={key === filter}
                onClick={() => setFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section style={{ paddingBottom: 'var(--space-2xl)' }}>
        <div className="w grid" ref={grid}>
          {projects.map((p, i) => (
            <article
              key={p.key}
              className={`gc rv sc ${p.ready ? '' : 'dis'}`}
              style={delay((i % 2) * 0.1, {
                background: `var(--color-card-${p.color})`,
                display: filter === 'all' || p.categories.includes(filter) ? undefined : 'none',
              })}
            >
              <div className="im">
                <img
                  src={img(`grid-${p.key}.webp`)}
                  alt={T(`Ekrany projektu ${p.title}`, `${p.title} project screens`)}
                />
              </div>
              <div className="tags">
                <Tags items={p.tags} />
              </div>
              <h2>{p.title}</h2>
              <p>{p.text}</p>
              <div className="act">
                <CaseButton ready={p.ready} />
                {p.live && (
                  <ButtonSoon variant="secondary" small>
                    {T('Zobacz na żywo', 'View live')}
                    <Arrow to="ur" />
                  </ButtonSoon>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBlock
        title={T('Chcesz zobaczyć więcej albo porozmawiać o projekcie?', 'Want to see more or talk about a project?')}
      />
    </>
  );
}
