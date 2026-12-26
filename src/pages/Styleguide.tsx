import { useEffect, useState, type ReactNode } from 'react';
import { Arrow, ButtonLink, ButtonRoute, ButtonSoon, CvButton, LiveDot, SectionHeader, Tag } from '../components/ui';
import { useApp } from '../lib/context';
import { LINKEDIN } from '../lib/site';

const COLORS: [string, string, string[]][] = [
  ['Tło', 'Background', ['background-default', 'background-alt', 'background-dark', 'background-deep']],
  ['Tekst', 'Text', ['text-primary', 'text-secondary', 'text-on-dark', 'text-on-dark-muted']],
  ['Obramowanie', 'Border', ['border-default', 'border-dark']],
  [
    'Akcenty i status',
    'Accents and status',
    ['accent-violet', 'accent-yellow', 'accent-coral', 'accent-lavender', 'status-success'],
  ],
  ['Karty', 'Cards', ['card-lilac', 'card-peach', 'card-sage', 'card-sky', 'card-butter', 'card-pink']],
  [
    'Projekt BalanSe',
    'BalanSe project',
    ['food', 'training', 'meditation', 'sleep', 'account'].flatMap((a) => [
      `project-balanse-${a}`,
      `project-balanse-${a}-light`,
    ]),
  ],
];
const SPACES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
const RADII = ['tile', 'md', 'lg', 'xl', '2xl', 'pill'];

/** Wartość tokenu prosto z tokens.css, żeby styleguide nigdy nie był nieaktualny */
function TokenValue({ name }: { name: string }) {
  const [value, setValue] = useState('');
  useEffect(() => setValue(getComputedStyle(document.documentElement).getPropertyValue(name).trim()), [name]);
  return <code>{value}</code>;
}

const Row = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="sgr">
    <small>{label}</small>
    <div className="tags">{children}</div>
  </div>
);

export default function Styleguide() {
  const { T } = useApp();
  return (
    <section className="sec sg">
      <div className="w">
        <h1 className="pt">Styleguide</h1>
        <p className="lead">
          {T(
            'Wszystkie tokeny i komponenty portfolio. Nazwy tokenów są takie same jak zmienne w Figmie, a wartości pochodzą z pliku src/styles/tokens.css.',
            'All portfolio tokens and components. Token names match the Figma variables and values come from src/styles/tokens.css.',
          )}
        </p>

        <SectionHeader className="sgh" title={T('Kolory', 'Colours')} />
        {COLORS.map(([pl, en, names]) => (
          <div key={en}>
            <h3>{T(pl, en)}</h3>
            <div className="sgc">
              {names.map((name) => (
                <div key={name} className="sgs">
                  <i style={{ background: `var(--color-${name})` }} />
                  <b>{name}</b>
                  <TokenValue name={`--color-${name}`} />
                </div>
              ))}
            </div>
          </div>
        ))}

        <SectionHeader className="sgh" title={T('Typografia', 'Typography')} />
        <div className="sgt">
          <small>.pt · Inter 700</small>
          <div className="pt">{T('Projekty', 'Projects')}</div>
          <small>.h2 · Inter 700</small>
          <div className="h2">{T('Wybrane projekty', 'Selected projects')}</div>
          <small>.it · Instrument Serif italic</small>
          <div className="h2">
            <span className="it">{T('łatwe', 'easy')}</span>
          </div>
          <small>.lead · Inter 400</small>
          <p className="lead" style={{ marginTop: 0 }}>
            {T(
              'Prowadzę projekt od pierwszej rozmowy z użytkownikiem do gotowego ekranu.',
              'I take a project from the first user interview to the finished screen.',
            )}
          </p>
          <small>body · Inter 400, 16 px</small>
          <p>{T('Zażółć gęślą jaźń. Tekst podstawowy na stronie.', 'Body text used across the site.')}</p>
        </div>

        <SectionHeader className="sgh" title={T('Odstępy', 'Spacing')} />
        {SPACES.map((s) => (
          <div className="sgp" key={s}>
            <b>space-{s}</b>
            <TokenValue name={`--space-${s}`} />
            <i style={{ width: `var(--space-${s})` }} />
          </div>
        ))}

        <SectionHeader className="sgh" title={T('Zaokrąglenia', 'Radii')} />
        <div className="sgc">
          {RADII.map((r) => (
            <div key={r} className="sgs">
              <i style={{ background: 'var(--color-card-lilac)', borderRadius: `var(--radius-${r})` }} />
              <b>radius-{r}</b>
              <TokenValue name={`--radius-${r}`} />
            </div>
          ))}
        </div>

        <SectionHeader className="sgh" title={T('Przyciski', 'Buttons')} />
        <Row label={T('Główny', 'Primary')}>
          <ButtonRoute to="projekty">
            {T('Zobacz projekty', 'See projects')}
            <Arrow to="r" />
          </ButtonRoute>
          <ButtonLink href={LINKEDIN} small>
            LinkedIn
          </ButtonLink>
        </Row>
        <Row label={T('Drugorzędny', 'Secondary')}>
          <CvButton />
          <CvButton small />
        </Row>
        <Row label={T('Nieaktywny', 'Disabled')}>
          <ButtonSoon>{T('Zobacz case study', 'View case study')}</ButtonSoon>
          <ButtonSoon variant="secondary">{T('Zobacz na żywo', 'View live')}</ButtonSoon>
        </Row>

        <SectionHeader className="sgh" title={T('Tagi i ikony', 'Tags and icons')} />
        <Row label="Tag">
          <Tag>UX/UI Designer</Tag>
          <Tag tone="a">User flow</Tag>
          <Tag tone="pe">Web design</Tag>
          <Tag tone="li">{T('Komunikacja', 'Communication')}</Tag>
          <Tag>
            <LiveDot />
            {T('Działa na żywo', 'Live')}
          </Tag>
        </Row>
        <Row label={T('Strzałki', 'Arrows')}>
          <Arrow to="r" />
          <Arrow to="ur" />
          <Arrow to="d" />
          <Arrow to="l" />
        </Row>
      </div>
    </section>
  );
}
