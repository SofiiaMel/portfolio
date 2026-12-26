import type { ReactNode } from 'react';
import {
  Arrow,
  Blob,
  ButtonRoute,
  ButtonSoon,
  CaseButton,
  CvButton,
  Dots,
  Lines,
  LiveDot,
  SectionHeader,
  Sparkle,
  Tag,
  Tags,
  Wave,
} from '../components/ui';
import { useApp } from '../lib/context';
import { delay, img } from '../lib/site';

const STRIP_COLORS = ['lilac', 'sky', 'butter', 'peach', 'sage', 'pink'];

function HeroCards({ copy }: { copy?: boolean }) {
  const { T, openCase } = useApp();
  const cards = [
    ['amigurumi', 'Amigurumi-Mir', 'E-commerce', 'peach'],
    ['balanse', 'BalanSe', T('Aplikacja mobilna', 'Mobile app'), 'lilac'],
    ['carolina', 'Carolina Cafe', 'Redesign', 'pink'],
    ['soren', 'Soren', 'Landing page', 'butter'],
    ['yonas', 'Yonas', T('System CRM', 'CRM system'), 'sky'],
    ['rilkon', 'RealCon', T('System CRM', 'CRM system'), 'sage'],
  ];
  return cards.map(([key, name, type, color]) => {
    const body = (
      <>
        <img src={img(`cover-${key}.webp`)} alt="" />
        <b>{name}</b>
        <small>{type}</small>
      </>
    );
    const style = { background: `var(--color-card-${color})` };
    // Druga kopia listy służy tylko do płynnej pętli, więc ukrywamy ją przed czytnikami ekranu.
    const hidden = copy ? { 'aria-hidden': true, tabIndex: -1 } : {};
    return key === 'balanse' ? (
      <a
        key={key}
        className="hc"
        href="#balanse"
        style={style}
        {...hidden}
        onClick={(e) => {
          e.preventDefault();
          openCase(e.currentTarget);
        }}
      >
        {body}
      </a>
    ) : (
      <div key={key} className="hc dis" style={style} {...(copy ? { 'aria-hidden': true } : {})}>
        {body}
      </div>
    );
  });
}

function Hero() {
  const { T, lang } = useApp();
  return (
    <section className="hero">
      <Dots style={{ left: '5%', top: 60 }} />
      <Blob color="card-butter" w={560} h={460} opacity={0.9} style={{ left: -160, bottom: -140 }} />
      <Blob color="card-lilac" w={460} h={340} style={{ right: '10%', top: -80 }} />
      <Blob color="card-pink" w={380} h={300} opacity={0.8} style={{ right: -120, bottom: '10%' }} />
      <Sparkle size={34} style={{ left: '44%', top: '22%' }} />
      <Sparkle size={24} style={{ left: '4%', bottom: '12%' }} />
      <div className="w z hgrid">
        <div className="hi rv">
          <div className="tags fi" style={delay(0.1)}>
            <Tag>
              <LiveDot />
              UX/UI Designer
            </Tag>
            <Tag>Kraków</Tag>
          </div>
          <div className="hello">
            <Lines items={[T('Cześć, jestem Sofiia', "Hi, I'm Sofiia")]} base={0.3} />
          </div>
          <h1 className="slogan">
            <Lines
              items={lang === 'en' ? ['I design things', 'that just feel'] : ['Projektuję tak, żeby', 'wszystko było']}
              base={0.4}
            />
            <span className="ln">
              <span style={delay(0.65)}>
                <span className="it">{T('łatwe', 'easy')}</span>
              </span>
            </span>
            <Wave className="wave" color="accent-coral" />
          </h1>
          <p className="txt fi" style={delay(0.9)}>
            {T(
              'Studiuję Grafikę i Multimedia na SWPS w Krakowie. Projektuję aplikacje i strony: od researchu, przez user flow, po gotowy interfejs.',
              'I study Graphic Design and Multimedia at SWPS University in Kraków. I design apps and websites, from research and user flows to the finished interface.',
            )}
          </p>
          <div className="bts fi" style={delay(1.05)}>
            <ButtonRoute to="projekty" magnetic>
              {T('Zobacz projekty', 'See projects')}
              <Arrow to="r" />
            </ButtonRoute>
            <CvButton magnetic />
          </div>
        </div>
        <div className="col">
          <div className="colin">
            <HeroCards />
            <HeroCards copy />
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillStrip() {
  const { T } = useApp();
  const items = [
    'UX research',
    'User flow',
    'Wireframes',
    T('Prototypy w Figmie', 'Figma prototypes'),
    'UI design',
    'Design system',
    T('Responsywność', 'Responsive design'),
    T('Testy z użytkownikami', 'User testing'),
  ];
  return (
    <div className="strip">
      <div className="stin">
        {[0, 1, 2, 3].flatMap((round) =>
          items.map((item, i) => (
            <span
              key={`${round}-${i}`}
              aria-hidden={round > 0}
              style={{ background: `var(--color-card-${STRIP_COLORS[(round * items.length + i) % 6]})` }}
            >
              {item}
            </span>
          )),
        )}
      </div>
    </div>
  );
}

interface FeaturedProject {
  key: string;
  color: string;
  title: string;
  tags: ReactNode[];
  text: string;
  role?: string;
  stats?: [string, string][];
  ready?: boolean;
  live?: boolean;
}

function Featured() {
  const { T } = useApp();
  const projects: FeaturedProject[] = [
    {
      key: 'balanse',
      color: 'lilac',
      title: 'BalanSe',
      tags: [T('Aplikacja mobilna', 'Mobile app'), '2025'],
      text: T(
        'Aplikacja wellness, w której nawyki, nastrój i zdrowie są w jednym miejscu.',
        'A wellness app that keeps habits, mood and health in one place.',
      ),
      role: T('UX/UI Designer, blok Trening i konto', 'UX/UI Designer, Workout section and account'),
      stats: [
        ['100', T('ekranów', 'screens')],
        ['4', T('osoby w zespole', 'people on the team')],
      ],
      ready: true,
    },
    {
      key: 'amigurumi',
      color: 'pink',
      title: 'Amigurumi-Mir',
      tags: ['E-commerce', T('Konkurs', 'Competition'), '2025'],
      text: T(
        'Sklep z ręcznie robionymi zabawkami. Konkurs między zespołami projektowymi.',
        'An online shop for handmade toys. A competition between design teams.',
      ),
      role: 'UX/UI Designer',
      stats: [
        ['40', T('ekranów', 'screens')],
        ['4', T('osoby w zespole', 'people on the team')],
      ],
    },
    {
      key: 'realcon',
      color: 'butter',
      title: 'RealCon',
      tags: [
        'CRM',
        T('Aplikacja webowa', 'Web app'),
        <>
          <LiveDot />
          {T('Działa na żywo', 'Live')}
        </>,
      ],
      text: T(
        'System CRM dla agencji nieruchomości: oferty, transakcje i wyniki zespołu.',
        'A CRM for real estate agencies: listings, deals and team results.',
      ),
      live: true,
    },
  ];
  return projects.map((p, i) => (
    <article
      key={p.key}
      className={`fc rv ${p.ready ? '' : 'dis'}`}
      style={delay(i * 0.05, { background: `var(--color-card-${p.color})` })}
    >
      <Sparkle size={26} color="background-default" style={{ top: 44, right: '46%' }} />
      <div className="z">
        <div className="tags">
          <Tags items={p.tags} />
        </div>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        {p.role ? (
          <>
            <div className="role">
              <b>{T('Moja rola:', 'My role:')}</b>
              <span>{p.role}</span>
            </div>
            <div className="stats">
              {p.stats!.map(([value, label]) => (
                <div className="st" key={label}>
                  <b data-cnt={value}>{value}</b>
                  <small>{label}</small>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div style={{ height: 28 }} />
        )}
        <div className="tags">
          <CaseButton ready={p.ready} />
          {p.live && (
            <ButtonSoon variant="secondary" small>
              {T('Zobacz na żywo', 'View live')}
              <Arrow to="ur" />
            </ButtonSoon>
          )}
        </div>
      </div>
      <div className="mk z">
        <img src={img(`feat-${p.key}.webp`)} alt={T(`Ekrany projektu ${p.title}`, `${p.title} project screens`)} />
      </div>
    </article>
  ));
}

function Services() {
  const { T } = useApp();
  const services: [string, string, string, string, string[]][] = [
    [
      'search',
      'sky',
      T('UX research i struktura', 'UX research and structure'),
      T(
        'Rozmawiam z użytkownikami, układam informacje i rysuję user flow, zanim zacznę projektować ekrany.',
        'I talk to users, organise information and map user flows before I design any screens.',
      ),
      [T('Wywiady', 'Interviews'), 'CJM', 'User flow'],
    ],
    [
      'pen',
      'lilac',
      T('UI design i prototypy', 'UI design and prototypes'),
      T(
        'Projektuję czytelne interfejsy w Figmie i klikalne prototypy, które można od razu przetestować.',
        'I design clear interfaces in Figma and clickable prototypes you can test right away.',
      ),
      ['Figma', T('Prototypy', 'Prototypes'), T('Komponenty', 'Components')],
    ],
    [
      'palette',
      'butter',
      T('Branding i ilustracja', 'Branding and illustration'),
      T(
        'Tworzę identyfikację wizualną, ikony i własne ilustracje, które dodają projektom charakteru.',
        'I create visual identities, icons and custom illustrations that give projects character.',
      ),
      ['Logo', T('Ikony', 'Icons'), T('Ilustracja', 'Illustration')],
    ],
  ];
  return (
    <section className="sec alt">
      <Blob color="card-sky" w={380} h={300} style={{ left: -140, top: -60 }} />
      <Dots style={{ right: '8%', top: 120 }} />
      <div className="w z">
        <SectionHeader
          title={T('Co robię', 'What I do')}
          lead={T(
            'Prowadzę projekt od pierwszej rozmowy z użytkownikiem do gotowego ekranu.',
            'I take a project from the first user interview to the finished screen.',
          )}
        />
        <div className="g3">
          {services.map(([icon, color, title, text, tags], i) => (
            <div className="svc rv" key={icon} style={delay(i * 0.12)}>
              <div className="ib" style={{ background: `var(--color-card-${color})` }}>
                <img src={img(`glyph-${icon}.svg`)} alt="" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="tags">
                <Tags items={tags} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const { T } = useApp();
  const steps: [string, string, string, string, string[]][] = [
    [
      'search',
      'lilac',
      'Research',
      T(
        'Poznaję użytkowników, ich potrzeby i konkurencję.',
        'I get to know the users, their needs and the competition.',
      ),
      [T('Wywiady', 'Interviews'), 'Persona', T('Wnioski', 'Insights')],
    ],
    [
      'grid',
      'sky',
      T('Struktura', 'Structure'),
      T('Układam treści i rysuję drogę użytkownika.', 'I organise content and map the user journey.'),
      ['User flow', T('Architektura', 'Architecture'), T('Wireframe’y', 'Wireframes')],
    ],
    [
      'pen',
      'peach',
      T('Projekt UI', 'UI design'),
      T('Dobieram kolory, typografię i buduję komponenty.', 'I choose colours and type and build components.'),
      [T('Makiety', 'Mockups'), 'UI kit', T('Prototyp', 'Prototype')],
    ],
    [
      'check',
      'sage',
      T('Testy', 'Testing'),
      T('Sprawdzam projekt z ludźmi i poprawiam.', 'I test the design with people and improve it.'),
      [T('Testy', 'Testing'), T('Poprawki', 'Fixes'), T('Gotowy projekt', 'Final design')],
    ],
  ];
  return (
    <section className="sec">
      <Sparkle size={40} color="accent-yellow" style={{ right: '8%', top: 100 }} />
      <Wave
        color="accent-lavender"
        style={{ position: 'absolute', right: '20%', top: 130, width: 200, animation: 'dts 5s infinite' }}
      />
      <div className="w z">
        <SectionHeader
          title={T('Mój proces', 'My process')}
          lead={T(
            'Cztery kroki, które powtarzam w każdym projekcie. Przy każdym widać, co z niego wychodzi.',
            'Four steps I repeat in every project. Each one shows what it produces.',
          )}
        />
        <div className="proc rv">
          <div className="pline" />
          {steps.map(([icon, color, title, text, tags], i) => (
            <div className="stp rv" key={icon} style={delay(0.2 + i * 0.18)}>
              <div className="ib" style={{ background: `var(--color-card-${color})` }}>
                <img src={img(`glyph-${icon}.svg`)} alt="" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="eff" style={{ background: `var(--color-card-${color})` }}>
                <small>{T('Efekt', 'Output')}</small>
                <div className="tags">
                  {tags.map((tag) => (
                    <Tag key={tag} style={{ border: 0 }}>
                      {tag}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutTeaser() {
  const { T } = useApp();
  return (
    <section className="sec alt">
      <Blob color="card-pink" w={420} h={320} style={{ right: -80, bottom: -60 }} />
      <div className="w z ab">
        <div className="ph rv l">
          <div className="bg" />
          <img className="main" src={img('photo-home.webp')} alt="Sofiia Melnychuk" />
          <Sparkle size={46} style={{ right: -20, top: -20 }} />
        </div>
        <div className="rv r">
          <h2 className="h2">{T('O mnie', 'About me')}</h2>
          <p className="lead">
            {T(
              'Pochodzę z Ukrainy, mieszkam w Krakowie i studiuję UX/UI na SWPS. Najbardziej lubię porządkować skomplikowane procesy, tak żeby ekran był prosty. Teraz projektuję CRM dla agentów nieruchomości i szukam zespołu, w którym będę mogła rosnąć jako UX/UI designerka.',
              "I'm from Ukraine, I live in Kraków and study UX/UI at SWPS University. What I enjoy most is untangling complex processes so the screen stays simple. Right now I design a CRM for real estate agents and I'm looking for a team where I can grow as a UX/UI designer.",
            )}
          </p>
          <div className="facts">
            <div className="fact">
              <small>{T('Studia', 'Studies')}</small>
              <b>{T('Grafika i Multimedia, SWPS', 'Graphic Design and Multimedia, SWPS')}</b>
            </div>
            <div className="fact">
              <small>{T('Miasto', 'City')}</small>
              <b>Kraków</b>
            </div>
          </div>
          <ButtonRoute to="o-mnie" magnetic>
            {T('Więcej o mnie', 'More about me')}
            <Arrow to="r" />
          </ButtonRoute>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { T } = useApp();
  return (
    <>
      <Hero />
      <SkillStrip />
      <section className="sec">
        <Sparkle size={30} color="accent-coral" style={{ right: '8%', top: 90 }} />
        <div className="w z">
          <div
            className="sh"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'end',
              gap: 'var(--space-lg)',
              flexWrap: 'wrap',
            }}
          >
            <SectionHeader
              className="rv"
              title={T('Wybrane projekty', 'Selected projects')}
              lead={T('Trzy projekty, z których jestem najbardziej dumna.', "Three projects I'm most proud of.")}
            />
            <ButtonRoute to="projekty" variant="secondary" small className="rv">
              {T('Wszystkie projekty', 'All projects')}
              <Arrow to="r" />
            </ButtonRoute>
          </div>
          <div className="fp">
            <Featured />
          </div>
        </div>
      </section>
      <Services />
      <Process />
      <AboutTeaser />
    </>
  );
}
