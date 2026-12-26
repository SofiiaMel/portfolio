import { useApp } from '../lib/context';
import { BEHANCE, delay, EMAIL, LINKEDIN, PHONE } from '../lib/site';
import { useNavItems } from './Header';
import { Blob, CvButton, RouteLink, Sparkle } from './ui';

export default function Footer() {
  const { T } = useApp();
  return (
    <footer>
      <Blob color="accent-violet" w={420} h={340} opacity={0.45} style={{ right: '2%', top: -60 }} />
      <Sparkle size={44} color="accent-yellow" style={{ right: '10%', top: 70 }} />
      <div className="w z fg">
        <div className="ft rv">
          <div className="q">{T('Masz ofertę albo pomysł?', 'Got an offer or an idea?')}</div>
          <h2>{T('Porozmawiajmy', "Let's talk")}</h2>
          <a className="fr" href={`mailto:${EMAIL}`}>
            <small>Email</small>
            <b>{EMAIL}</b>
          </a>
          <div className="fr">
            <small>{T('Telefon', 'Phone')}</small>
            <b>{PHONE}</b>
          </div>
          <a className="fr" href={LINKEDIN} target="_blank" rel="noopener">
            <small>LinkedIn</small>
            <b>in/sofiia-melnychuk</b>
          </a>
          <a
            className="fr"
            href={BEHANCE}
            target="_blank"
            rel="noopener"
            style={{ borderBottom: '1px solid var(--color-border-dark)' }}
          >
            <small>Behance</small>
            <b>behance.net/SofiiaMeln</b>
          </a>
        </div>
        <div className="fn rv" style={delay(0.15)}>
          <small>{T('Strona', 'Pages')}</small>
          {useNavItems().map(([to, label]) => (
            <RouteLink key={to} to={to}>
              {label}
            </RouteLink>
          ))}
          <CvButton className="fcv">CV (PDF)</CvButton>
        </div>
      </div>
      <div className="w fb">
        <span>© 2026 Sofiia Melnychuk</span>
        <span>{T('Zaprojektowane w Figmie', 'Designed in Figma')}</span>
      </div>
    </footer>
  );
}
