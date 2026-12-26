import type { CSSProperties, ReactNode } from 'react';
import {
  Arrow,
  Blob,
  ButtonLink,
  ButtonSoon,
  Dots,
  RouteLink,
  SectionHeader,
  Sparkle,
  Tag,
  Tags,
} from '../components/ui';
import { useApp } from '../lib/context';
import { BEHANCE, delay, img } from '../lib/site';

/** Nazwy obszarów w tokenach (takie same jak zmienne w Figmie) */
const AREA_TOKEN: Record<string, string> = {
  food: 'food',
  train: 'training',
  medit: 'meditation',
  sleep: 'sleep',
  account: 'account',
};

/** Rząd ekranów o wspólnej wysokości */
const Screens = ({ height, children }: { height: number; children: ReactNode }) => (
  <div className="scrs" style={{ '--ph': `${height}px` } as CSSProperties}>
    {children}
  </div>
);
const Screen = ({
  name,
  caption,
  alt,
  wait,
  onDark,
}: {
  name: string;
  caption?: string;
  alt?: string;
  wait: number;
  onDark?: boolean;
}) => (
  <figure className="rv" style={delay(wait)}>
    <img src={img(`bs-${name}.webp`)} alt={alt ?? caption} />
    {caption && (
      <figcaption style={onDark ? { color: 'var(--color-text-on-dark-muted)' } : undefined}>{caption}</figcaption>
    )}
  </figure>
);

export default function CaseBalanse() {
  const { T } = useApp();
  const food = T('Żywienie', 'Nutrition');
  const train = T('Trening', 'Workout');
  const medit = T('Medytacja', 'Meditation');
  const sleep = T('Sen', 'Sleep');

  const facts = [
    [T('Moja rola', 'My role'), 'UX/UI Designer'],
    [T('Zespół', 'Team'), T('4 projektantki', '4 designers')],
    [T('Czas', 'Timeline'), T('1,5 miesiąca', '1.5 months')],
    [T('Narzędzia', 'Tools'), 'Figma, FigJam'],
  ];
  const areas = [
    [
      'food',
      food,
      T(
        'Dziennik posiłków, skaner kodów i przepisy z tego, co masz w domu.',
        'Meal diary, barcode scanner and recipes from what you have at home.',
      ),
    ],
    [
      'train',
      train,
      T(
        'Krótkie ćwiczenia w domu, na siłowni i na spacerze. Kursy i postępy.',
        'Short workouts at home, at the gym or on a walk. Courses and progress.',
      ),
    ],
    [
      'medit',
      medit,
      T('Biblioteka medytacji, timer i ćwiczenia oddechowe.', 'Meditation library, timer and breathing exercises.'),
    ],
    [
      'sleep',
      sleep,
      T(
        'Śledzenie snu, dźwięki do zasypiania i wieczorna lista nawyków.',
        'Sleep tracking, sounds for falling asleep and an evening habit list.',
      ),
    ],
  ];
  const summary = [
    [
      'peach',
      'Problem',
      T('Za dużo aplikacji', 'Too many apps'),
      T(
        'Zabiegani ludzie używają osobnych aplikacji do jedzenia, sportu, medytacji i snu. Szybko się gubią i rezygnują.',
        'Busy people use separate apps for food, sport, meditation and sleep. They get lost fast and give up.',
      ),
    ],
    [
      'lilac',
      T('Rozwiązanie', 'Solution'),
      T('Jedna aplikacja 4 w 1', 'One 4-in-1 app'),
      T(
        'Ekran główny z wynikami dnia i cztery obszary z własnym kolorem. Tryb gościa pozwala sprawdzić wszystko przed rejestracją.',
        "A home screen with the day's results and four areas, each with its own colour. Guest mode lets you try everything before signing up.",
      ),
    ],
    [
      'sage',
      T('Rezultat', 'Result'),
      T('100+ ekranów w 1,5 miesiąca', '100+ screens in 1.5 months'),
      T(
        'Wspólny UI kit, ciemny motyw, który nie męczy oczu, i panele postępów: dzień, tydzień, miesiąc.',
        "A shared UI kit, a dark theme that's easy on the eyes, and progress panels for the day, week and month.",
      ),
    ],
  ];
  const stages: [string, string, string, string[]][] = [
    [
      T('Etap 1', 'Stage 1'),
      T('1-2 tygodnie', '1-2 weeks'),
      'Research',
      [
        T('Grupa docelowa', 'Target audience'),
        T('Analiza konkurencji', 'Competitor analysis'),
        'Persona',
        T('Referencje', 'References'),
      ],
    ],
    [
      T('Etap 2', 'Stage 2'),
      T('2-3 tygodnie', '2-3 weeks'),
      'UX design',
      [
        'User flow',
        T('Mapa aplikacji', 'App map'),
        T('Wireframe’y low-fi', 'Low-fi wireframes'),
        T('Struktura ekranów', 'Screen structure'),
      ],
    ],
    [
      T('Etap 3', 'Stage 3'),
      T('2-3 tygodnie', '2-3 weeks'),
      'UI design',
      [
        T('Wireframe’y hi-fi', 'Hi-fi wireframes'),
        T('Komponenty', 'Components'),
        T('Kolory i typografia', 'Colours and typography'),
        'UI kit',
        T('Ilustracje i ikony', 'Illustrations and icons'),
      ],
    ],
  ];
  const questions = [
    [
      T('Kto?', 'Who?'),
      T(
        'Osoby w wieku 25-45 lat z miasta: pracownicy biur, freelancerzy. Chcą żyć zdrowiej, ale mają mało czasu.',
        'City dwellers aged 25-45: office workers and freelancers. They want to live healthier but have little time.',
      ),
    ],
    [
      T('Dlaczego?', 'Why?'),
      T(
        'Czują skutki stresu: słaby sen, brak energii, problemy z koncentracją i nieregularne posiłki.',
        'They feel the effects of stress: poor sleep, low energy, trouble focusing and irregular meals.',
      ),
    ],
    [
      T('Kiedy?', 'When?'),
      T(
        'Rano planują dzień, w ciągu dnia zapisują posiłki i krótkie treningi, wieczorem medytują i podsumowują dzień.',
        'They plan the day in the morning, log meals and short workouts during the day, and meditate and review the day in the evening.',
      ),
    ],
    [
      T('Gdzie?', 'Where?'),
      T(
        'W domu, w pracy, w drodze, na siłowni albo na spacerze. Zawsze na telefonie, kilka razy dziennie.',
        'At home, at work, on the go, at the gym or on a walk. Always on their phone, several times a day.',
      ),
    ],
  ];
  const wireframes = [
    T('ekran główny', 'home'),
    T('ćwiczenia', 'exercises'),
    T('postępy', 'progress'),
    T('kursy', 'courses'),
  ];
  const palette = [
    ['food', '#27A236', food, T('Świeżość i zdrowie', 'Freshness and health')],
    ['train', '#FF9437', train, T('Energia i ruch', 'Energy and movement')],
    ['medit', '#8B33AA', medit, T('Spokój i harmonia', 'Calm and harmony')],
    ['sleep', '#1C51CF', sleep, T('Cisza i odpoczynek', 'Quiet and rest')],
    ['account', '#05B3B3', T('Konto', 'Account'), T('Czystość i lekkość', 'Clarity and lightness')],
  ];
  const myWork = [
    T('User flow treningu', 'Workout user flow'),
    T('Wireframe’y', 'Wireframes'),
    T('Ekrany UI', 'UI screens'),
    T('Filtry: miejsce, mięśnie, czas', 'Filters: place, muscles, time'),
    T('Kursy i postępy', 'Courses and progress'),
    T('Rejestracja i tryb gościa', 'Sign-up and guest mode'),
    T('Logowanie', 'Log-in'),
    T('Ustawienia konta', 'Account settings'),
  ];
  const workout = [
    T('Ekran główny', 'Home screen'),
    T('Ćwiczenia', 'Exercises'),
    T('Ćwiczenie krok po kroku', 'Step-by-step exercise'),
    T('Kursy', 'Courses'),
    T('Artykuły i porady', 'Articles and tips'),
  ];
  const account = [
    T('Załóż konto', 'Create account'),
    T('Logowanie', 'Log-in'),
    T('Konto i ustawienia', 'Account and settings'),
  ];
  const results = [
    ['100+', T('ekranów w aplikacji', 'screens in the app')],
    ['4', T('obszary w jednej aplikacji', 'areas in one app')],
    [T('1,5', '1.5'), T('miesiąca pracy zespołu', 'months of team work')],
  ];
  const lessons = [
    T(
      'Wspólny UI kit pozwolił czterem osobom zrobić ponad 100 spójnych ekranów w krótkim czasie.',
      'A shared UI kit let four people create over 100 consistent screens in a short time.',
    ),
    T(
      'Kolory obszarów pomagają w nawigacji, ale przyciski na ekranie głównym są neutralne, żeby nie przytłaczać.',
      "Area colours help with navigation, but the buttons on the home screen stay neutral so they don't overwhelm.",
    ),
    T(
      'Następnym razem sprawdziłabym najważniejsze ścieżki na testach z użytkownikami.',
      "Next time I'd test the key user paths with real users.",
    ),
  ];

  return (
    <>
      <section className="ct" style={{ position: 'relative', overflow: 'hidden' }}>
        <Blob color="card-lilac" w={480} h={380} style={{ right: -120, top: -100 }} />
        <Sparkle size={36} style={{ right: '10%', top: 160 }} />
        <Dots style={{ right: '4%', top: 300 }} />
        <div className="w z">
          <div className="cnav rv">
            <RouteLink to="projekty">
              <Arrow to="l" />
              {T('Wszystkie projekty', 'All projects')}
            </RouteLink>
            <span>
              {T('Projekt 1 z 8', 'Project 1 of 8')}
              {'   ·   '}
              <span className="go" data-soon="" aria-disabled="true">
                {T('Następny', 'Next')}
                <Arrow to="r" />
              </span>
            </span>
          </div>
          <div className="tags rv" style={delay(0.1)}>
            <Tags
              items={[T('Aplikacja mobilna', 'Mobile app'), 'Wellness', '2025', T('Projekt zespołowy', 'Team project')]}
            />
          </div>
          <h1 className="ctt">
            <span className="ln">
              <span style={delay(0.2)}>
                Balan<span className="it">Se</span>
              </span>
            </span>
          </h1>
          <div className="cgrid">
            <div className="rv" style={delay(0.3)}>
              <p className="d">
                {T(
                  'Aplikacja 4 w 1 dla zabieganych ludzi. Żywienie, trening, medytacja i sen w jednym miejscu, zamiast czterech osobnych aplikacji.',
                  'A 4-in-1 app for busy people. Nutrition, workouts, meditation and sleep in one place instead of four separate apps.',
                )}
              </p>
              <div className="tags" style={{ marginTop: 28 }}>
                <ButtonLink href={BEHANCE} magnetic>
                  {T('Zobacz na Behance', 'View on Behance')}
                  <Arrow to="ur" />
                </ButtonLink>
                <ButtonSoon variant="secondary">
                  {T('Prototyp w Figmie', 'Figma prototype')}
                  <Arrow to="ur" />
                </ButtonSoon>
              </div>
            </div>
            <div className="facts4">
              {facts.map(([label, value], i) => (
                <div className="f4 rv" key={label} style={delay(0.35 + i * 0.08)}>
                  <small>{label}</small>
                  <b>{value}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="cover rv">
            <img
              src={img('bs-cover.webp')}
              alt={T('Okładka projektu BalanSe z ekranami aplikacji', 'BalanSe project cover with app screens')}
            />
          </div>
        </div>
      </section>

      <section className="sec alt">
        <Sparkle size={26} style={{ right: '6%', top: 70 }} />
        <div className="w z">
          <SectionHeader
            eyebrow={T('Pomysł', 'Idea')}
            title={T('Cztery obszary zdrowia w jednej aplikacji', 'Four areas of health in one app')}
            lead={T(
              'Każdy obszar ma swój kolor, więc od razu widać, gdzie jesteś. Wspólny ekran główny zbiera wyniki dnia w jednym miejscu.',
              "Each area has its own colour, so you always know where you are. A shared home screen brings the day's results together.",
            )}
          />
          <div className="g4">
            {areas.map(([key, title, text], i) => (
              <div
                className="area rv"
                key={key}
                style={delay(i * 0.1, { background: `var(--color-project-balanse-${AREA_TOKEN[key]}-light)` })}
              >
                <h3>
                  <i style={{ background: `var(--color-project-balanse-${AREA_TOKEN[key]})` }} />
                  {title}
                </h3>
                <p>{text}</p>
                <div className="scr">
                  <img src={img(`bs-area-${key}.webp`)} alt={T(`Ekran: ${title}`, `Screen: ${title}`)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <SectionHeader
            eyebrow={T('W skrócie', 'In short')}
            title={T('Problem, rozwiązanie i rezultat', 'Problem, solution and result')}
          />
          <div className="g3">
            {summary.map(([color, label, title, text], i) => (
              <div className="sum rv" key={label} style={delay(i * 0.12, { background: `var(--color-card-${color})` })}>
                <Tag>{label}</Tag>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="w">
          <SectionHeader
            eyebrow={T('Proces', 'Process')}
            title={T('Jak pracowałyśmy', 'How we worked')}
            lead={T(
              'Projekt trwał około sześciu tygodni. Każda z nas prowadziła swój obszar, a styl i komponenty były wspólne.',
              'The project took about six weeks. Each of us owned one area, while the style and components were shared.',
            )}
          />
          <div className="g3">
            {stages.map(([stage, time, title, tags], i) => (
              <div className="stg rv" key={stage} style={delay(i * 0.12)}>
                <div className="top">
                  <b>{stage}</b>
                  {time}
                </div>
                <h3>{title}</h3>
                <div className="tags">
                  <Tags items={tags} tone="a" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <SectionHeader
            eyebrow="Research"
            title={T('Dla kogo jest BalanSe', 'Who BalanSe is for')}
            lead={T(
              'Opisałyśmy grupę docelową pytaniami: kto, dlaczego, kiedy i gdzie korzysta z aplikacji.',
              'We described the target audience with four questions: who uses the app, why, when and where.',
            )}
          />
          <div className="g2">
            {questions.map(([question, answer], i) => (
              <div className={`qc rv ${i % 2 ? 'r' : 'l'}`} key={question} style={delay(i * 0.08)}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="w">
          <SectionHeader
            eyebrow="UX"
            title={T('Mapa aplikacji i wireframe’y', 'App map and wireframes')}
            lead={T(
              'Najpierw rozpisałyśmy wszystkie ekrany i połączenia między nimi. Dzięki temu nawigacja była jasna, zanim zajęłyśmy się wyglądem.',
              'First we mapped out every screen and how they connect. That made the navigation clear before we worked on the look.',
            )}
          />
          <div className="dk map rv">
            <img
              src={img('bs-map.webp')}
              alt={T(
                'Mapa aplikacji: logowanie, cztery obszary, ekran główny i ustawienia',
                'App map: login, four areas, home page and settings',
              )}
            />
          </div>
          <div className="wf rv">
            <h3>{T('Moje wireframe’y bloku Trening', 'My wireframes for the Workout section')}</h3>
            <p>
              {T(
                'Ekran główny, ćwiczenie, postępy i kursy. Na tym etapie ważny był układ, nie kolory.',
                'Home, exercise, progress and courses. At this stage the layout mattered, not the colours.',
              )}
            </p>
            <Screens height={433}>
              {wireframes.map((name, i) => (
                <Screen key={name} name={`w${i + 1}`} alt={`Wireframe: ${name}`} wait={i * 0.1} />
              ))}
            </Screens>
          </div>
        </div>
      </section>

      <section className="sec">
        <Sparkle size={28} style={{ right: '6%', top: 120 }} />
        <div className="w z">
          <SectionHeader
            eyebrow={T('Projekt UI', 'UI design')}
            title={T('Kolor pokazuje, gdzie jesteś', 'Colour shows where you are')}
            lead={T(
              'Każdy obszar dostał swój kolor. Turkus jest neutralny i prowadzi przez rejestrację i ustawienia.',
              'Each area got its own colour. Turquoise is neutral and guides you through sign-up and settings.',
            )}
          />
          <div className="pal">
            {palette.map(([key, hex, name, meaning], i) => (
              <div className="sw rv" key={key} style={delay(i * 0.1)}>
                <i style={{ background: `var(--color-project-balanse-${AREA_TOKEN[key]})` }} />
                <div>
                  <b>{name}</b>
                  <small>{meaning}</small>
                  <code>{hex}</code>
                </div>
              </div>
            ))}
          </div>
          <div className="ty">
            <img
              className="rv l"
              src={img('bs-typo.webp')}
              alt={T('Plansza z krojem Montserrat i jego grubościami', 'Montserrat typeface board with its weights')}
            />
            <div className="rv r">
              <h3>Montserrat</h3>
              <p>
                {T(
                  'Nowoczesna, geometryczna i czytelna nawet przy dużej ilości danych. Pięć grubości: od Light do Bold.',
                  'Modern, geometric and readable even with lots of data. Five weights, from Light to Bold.',
                )}
              </p>
            </div>
          </div>
          <div className="rv">
            <h3 style={{ fontSize: 30 }}>{T('Postępy w każdym obszarze', 'Progress in every area')}</h3>
            <p style={{ color: 'var(--color-text-secondary)', margin: '10px 0 28px' }}>
              {T(
                'Panele dnia, tygodnia i miesiąca pokazują postęp bez porównywania i presji.',
                'Daily, weekly and monthly panels show progress without comparison or pressure.',
              )}
            </p>
          </div>
          <div className="dk box rv">
            <Screens height={433}>
              {[food, train, medit, sleep].map((name, i) => (
                <Screen key={name} name={`p${i + 1}`} caption={name} wait={i * 0.1} onDark />
              ))}
            </Screens>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="w">
          <SectionHeader
            eyebrow={T('Moja rola', 'My role')}
            title={T('Moja część: blok Trening i konto', 'My part: the Workout section and account')}
            lead={T(
              'W zespole każda z nas prowadziła swój obszar. Ja zaprojektowałam blok Trening od user flow i wireframe’ów do gotowego UI, a także rejestrację, logowanie i ustawienia konta.',
              'Each of us owned one area. I designed the Workout section from user flows and wireframes to the final UI, plus sign-up, log-in and account settings.',
            )}
          />
          <div className="tags rv" style={{ margin: '-24px 0 40px' }}>
            <Tags items={myWork} tone="pe" />
          </div>
          <div className="box rv" style={{ background: 'var(--color-card-peach)' }}>
            <Screens height={389}>
              {workout.map((name, i) => (
                <Screen key={name} name={`t${i + 1}`} caption={name} wait={i * 0.08} />
              ))}
            </Screens>
          </div>
          <div
            className="box rv"
            style={{ background: 'var(--color-project-balanse-account-light)', marginTop: 'var(--space-lg)' }}
          >
            <div className="acc">
              <div>
                <h3>{T('Rejestracja, logowanie i konto', 'Sign-up, log-in and account')}</h3>
                <p>
                  {T(
                    'Logowanie przez Apple, Google, Facebook albo email. Można też wejść jako gość i najpierw sprawdzić aplikację. W ustawieniach użytkownik wybiera obszary, język i motyw.',
                    'Log in with Apple, Google, Facebook or email. You can also enter as a guest and try the app first. In settings, users choose their areas, language and theme.',
                  )}
                </p>
              </div>
              {account.map((name, i) => (
                <Screens height={398} key={name}>
                  <Screen name={`a${i + 1}`} caption={name} wait={i * 0.1} />
                </Screens>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <SectionHeader
            eyebrow={T('Rezultat', 'Result')}
            title={T('Co wyszło i czego się nauczyłam', 'What worked and what I learned')}
          />
          <div className="g3 sts">
            {results.map(([value, label], i) => (
              <div className="st rv" key={label} style={delay(i * 0.1)}>
                <b data-cnt={value}>{value}</b>
                <small>{label}</small>
              </div>
            ))}
          </div>
          <div className="lst rv">
            {lessons.map((lesson, i) => (
              <div className="rv l" key={lesson} style={delay(i * 0.12)}>
                <i />
                {lesson}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="np rv sc dis">
            <div>
              <small style={{ color: 'var(--color-text-secondary)' }}>{T('Następny projekt', 'Next project')}</small>
              <h3>Amigurumi-Mir</h3>
              <p>
                {T(
                  'Sklep z ręcznie robionymi zabawkami. Projekt na konkurs zespołów.',
                  'An online shop for handmade toys. A team competition project.',
                )}
              </p>
              <ButtonSoon small>
                {T('Zobacz case study', 'View case study')}
                <Arrow to="r" />
              </ButtonSoon>
            </div>
            <div className="m">
              <img className="d1" src={img('next-desk.webp')} alt="" />
              <img className="d2" src={img('next-phone.webp')} alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
