import CtaBlock from '../components/CtaBlock';
import { Arrow, Blob, ButtonRoute, CvButton, SectionHeader, Tag } from '../components/ui';
import { useApp } from '../lib/context';
import { delay, img } from '../lib/site';

export default function About() {
  const { T, lang } = useApp();
  const approach = [
    [
      'flow',
      T('Upraszczam złożone procesy', 'I simplify complex processes'),
      T(
        'Zanim narysuję ekran, rozpisuję drogę użytkownika krok po kroku.',
        "Before I draw a screen, I map the user's path step by step.",
      ),
      T('CRM dla agentów nieruchomości', 'A CRM for real estate agents'),
    ],
    [
      'sliders',
      T('Dopracowuję detale', 'I polish the details'),
      T(
        'Filtry, karty, formularze i okna modalne mają być proste w obsłudze.',
        'Filters, cards, forms and modals should be easy to use.',
      ),
      T('Filtry i karty ofert w CRM', 'Filters and listing cards in a CRM'),
    ],
    [
      'layers',
      T('Łączę UX z dobrym wyglądem', 'I combine UX with good looks'),
      T(
        'Projekt ma rozwiązywać problem i przyciągać wzrok. Spójność trzyma design system.',
        'A design should solve the problem and catch the eye. A design system keeps it consistent.',
      ),
      T('BalanSe: 100+ ekranów, jeden UI kit', 'BalanSe: 100+ screens in one UI kit'),
    ],
  ];
  const education = [
    [
      'swps',
      T('Uniwersytet SWPS', 'SWPS University'),
      T(
        'Grafika Reklamowa i Multimedia, specjalizacja UI/UX',
        'Advertising Graphics and Multimedia, UI/UX specialisation',
      ),
      T('2024 – teraz', '2024 – now'),
    ],
    ['goit', 'IT School GoIT', T('Kurs UI/UX Design', 'UI/UX Design course'), '2025'],
    [
      'puzzle',
      'Puzzle School',
      T('Kursy Adobe Photoshop i Illustrator', 'Adobe Photoshop and Illustrator courses'),
      '2019 – 2021',
    ],
  ];
  const duties = [
    T('Flow dla ofert, transakcji i zarządzania agentami', 'Flows for listings, deals and agent management'),
    T('Filtry, karty, formularze, okna modalne i nawigacja', 'Filters, cards, forms, modals and navigation'),
    T('Landing page, widoki mobilne i komunikaty systemu', 'Landing page, mobile views and system messages'),
  ];
  const hard = [
    'Web design',
    'Mobile design',
    'User experience',
    'Wireframing',
    T('Prototypowanie', 'Prototyping'),
    T('Testowanie', 'Testing'),
    'Design system',
  ];
  const soft = [
    T('Praca w zespole', 'Teamwork'),
    T('Komunikacja', 'Communication'),
    T('Zarządzanie czasem', 'Time management'),
    T('Kreatywność', 'Creativity'),
    T('Rozwiązywanie problemów', 'Problem solving'),
  ];
  const tools = [
    ['figma', 'Figma', T('UI, prototypy', 'UI, prototypes')],
    ['photoshop', 'Photoshop', T('Retusz zdjęć', 'Photo retouching')],
    ['illustrator', 'Illustrator', T('Logo, wektory', 'Logos, vectors')],
    ['miro', 'Miro', T('Burza mózgów', 'Brainstorming')],
    ['after-effects', 'After Effects', T('Animacja', 'Animation')],
    ['indesign', 'InDesign', T('Skład, layout', 'Typesetting, layout')],
    ['procreate', 'Procreate', T('Szkice', 'Sketches')],
    ['krita', 'Krita', 'Digital art'],
    ['notion', 'Notion', T('Organizacja pracy', 'Work organisation')],
  ];
  const languages: [string, string, number][] = [
    [T('Ukraiński', 'Ukrainian'), T('ojczysty, C2', 'native, C2'), 100],
    [T('Rosyjski', 'Russian'), T('ojczysty, C2', 'native, C2'), 100],
    [T('Angielski', 'English'), 'B2', 70],
    [T('Polski', 'Polish'), 'B2', 70],
  ];

  return (
    <>
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <Blob color="card-butter" w={560} h={440} opacity={0.9} style={{ left: -180, bottom: -160 }} />
        <Blob color="card-lilac" w={420} h={320} style={{ right: -80, top: -60 }} />
        <div className="w z ah">
          <div>
            <div className="tags rv">
              <Tag>UX/UI Designer</Tag>
              <Tag>Kraków</Tag>
            </div>
            <h1 className="big" style={{ marginTop: 18 }}>
              <span className="ln">
                <span style={delay(0.15)}>
                  {lang === 'en' ? 'About ' : 'O '}
                  <span className="it">{T('mnie', 'me')}</span>
                </span>
              </span>
            </h1>
            <p className="lead2 rv" style={delay(0.35)}>
              {T(
                'Cześć, jestem Sofiia. Projektuję produkty, które są jasne, przydatne i dobrze wyglądają.',
                "Hi, I'm Sofiia. I design products that are clear, useful and look good.",
              )}
            </p>
            <div className="tags rv" style={delay(0.5, { gap: 'var(--space-md)' })}>
              <CvButton variant="primary" magnetic />
              <ButtonRoute to="projekty" variant="secondary" magnetic>
                {T('Zobacz projekty', 'See projects')}
                <Arrow to="r" />
              </ButtonRoute>
            </div>
          </div>
          <div className="stack rv">
            <div className="c c1" />
            <div className="c c2" />
            <div className="c c3" />
            <div className="pc">
              <img src={img('photo-about.webp')} alt="Sofiia Melnychuk" />
            </div>
            <span className="stk">{T('Cześć!', 'Hi!')}</span>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="w">
          <SectionHeader title={T('Jak pracuję', 'How I work')} />
          <div className="g3">
            {approach.map(([icon, title, text, example], i) => (
              <div className="apc rv" key={icon} style={delay(i * 0.14)}>
                <div className="tp">
                  <img src={img(`tile-${icon}.svg`)} alt="" width={64} />
                  <span className="n" aria-hidden="true">
                    0{i + 1}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="ex">
                  <small>{T('Przykład', 'Example')}</small>
                  <b>{example}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <SectionHeader title={T('Doświadczenie i edukacja', 'Experience and education')} />
          <div className="cols">
            <div className="exp rv l">
              <div className="colh">{T('Doświadczenie', 'Experience')}</div>
              <div className="meta">
                <b>{T('paź 2025 – teraz', 'Oct 2025 – now')}</b>
                {T('Praga, Czechy (zdalnie)', 'Prague, Czechia (remote)')}
              </div>
              <h3>UX/UI Designer, Emdula</h3>
              <p>
                {T(
                  'Projektuję i ulepszam platformę CRM dla agentów nieruchomości.',
                  'I design and improve a CRM platform for real estate agents.',
                )}
              </p>
              <ul>
                {duties.map((duty) => (
                  <li key={duty}>{duty}</li>
                ))}
              </ul>
            </div>
            <div className="rv r">
              <div className="colh">{T('Edukacja', 'Education')}</div>
              {education.map(([key, school, course, years]) => (
                <div className="edu" key={key}>
                  <img className="elogo" src={img(`edu-${key}.webp`)} alt="" />
                  <div>
                    <b>{school}</b>
                    <p>{course}</p>
                  </div>
                  <small>{years}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="w">
          <SectionHeader title={T('Umiejętności, narzędzia i języki', 'Skills, tools and languages')} />
          <div className="g2">
            <div className="sk rv">
              <div className="ctl">
                <img src={img('tiles-layout.svg')} alt="" />
                <h3>Hard skills</h3>
              </div>
              <div className="tags">
                {hard.map((skill, i) => (
                  <Tag key={skill} tone="pe" style={delay(0.2 + i * 0.06)}>
                    {skill}
                  </Tag>
                ))}
              </div>
            </div>
            <div className="sk rv" style={delay(0.1)}>
              <div className="ctl">
                <img src={img('tiles-users.svg')} alt="" />
                <h3>Soft skills</h3>
              </div>
              <div className="tags">
                {soft.map((skill, i) => (
                  <Tag key={skill} tone="li" style={delay(0.3 + i * 0.06)}>
                    {skill}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
          <div className="skg">
            <div className="sk rv">
              <div className="ctl">
                <img src={img('tiles-grid.svg')} alt="" />
                <h3>{T('Narzędzia', 'Tools')}</h3>
              </div>
              <div className="tools">
                {tools.map(([key, name, use], i) => (
                  <div className="tool rv sc" key={key} style={delay(0.1 + i * 0.05)}>
                    <img src={img(`logo-${key}.webp`)} alt="" />
                    <div>
                      <b>{name}</b>
                      <small>{use}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sk rv" style={delay(0.1)}>
              <div className="ctl">
                <img src={img('tiles-globe.svg')} alt="" />
                <h3>{T('Języki', 'Languages')}</h3>
              </div>
              {languages.map(([name, level, percent], i) => (
                <div className="lg" key={name}>
                  <div className="r">
                    <span>{name}</span>
                    <small>{level}</small>
                  </div>
                  <div className="bar">
                    <i data-w={percent} style={delay(0.2 + i * 0.15)} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <CtaBlock
        title={T(
          'Chcesz wiedzieć więcej? Zajrzyj do CV albo napisz do mnie.',
          'Want to know more? Check my CV or get in touch.',
        )}
      />
    </>
  );
}
