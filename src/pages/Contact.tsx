import { useRef } from 'react';
import { Arrow, Blob, CvButton, Sparkle, Tag } from '../components/ui';
import { useApp } from '../lib/context';
import { BEHANCE, delay, EMAIL, img, LINKEDIN, PHONE } from '../lib/site';

export default function Contact() {
  const { T, lang, toast } = useApp();
  const cv = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  const channels = [
    {
      key: 'linkedin',
      color: 'lilac',
      label: 'LinkedIn',
      value: 'in/sofiia-melnychuk',
      action: T('Otwórz profil', 'Open profile'),
      href: LINKEDIN,
    },
    {
      key: 'behance',
      color: 'sky',
      label: 'Behance',
      value: 'behance.net/SofiiaMeln',
      action: T('Zobacz projekty', 'See projects'),
      href: BEHANCE,
    },
    {
      key: 'gmail',
      color: 'peach',
      label: 'Email',
      value: EMAIL,
      action: T('Napisz maila', 'Send an email'),
      href: `mailto:${EMAIL}`,
    },
  ];
  const info = [
    ['pin', T('Lokalizacja', 'Location'), T('Kraków, Polska', 'Kraków, Poland')],
    ['laptop', T('Forma pracy', 'Work mode'), T('Hybrydowo lub zdalnie', 'Hybrid or remote')],
  ];
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast(T('Skopiowano adres email', 'Email address copied'));
    } catch {
      toast(EMAIL);
    }
  };

  return (
    <>
      <section className="kh">
        <Blob color="card-sky" w={520} h={400} style={{ right: -60, top: -60 }} />
        <Blob color="card-pink" w={320} h={260} opacity={0.8} style={{ right: '4%', top: 240 }} />
        <Sparkle size={30} style={{ left: '56%', top: 110 }} />
        <div className="w z">
          <div className="tags rv">
            <Tag>{T('Kontakt', 'Contact')}</Tag>
          </div>
          <h1 className="big" style={{ marginTop: 18 }}>
            <span className="ln">
              <span style={delay(0.15)}>
                {lang === 'en' ? 'Get in ' : 'Napisz '}
                <span className="it">{T('do mnie.', 'touch.')}</span>
              </span>
            </span>
          </h1>
          <p className="rv" style={delay(0.3)}>
            {T(
              'Masz pytanie albo ofertę? Najszybciej odpowiem na LinkedIn albo mailowo.',
              'Have a question or an offer? LinkedIn or email is the fastest way to reach me.',
            )}
          </p>
        </div>
      </section>
      <section style={{ paddingBottom: 120 }}>
        <div className="w">
          <div className="g3">
            {channels.map((c, i) => (
              <div className="ch rv" key={c.key} style={delay(i * 0.1, { background: `var(--color-card-${c.color})` })}>
                <div className="tp">
                  <img src={img(`logo-${c.key}.svg`)} alt="" />
                  <img className="ar" src={img('icon-arrow.svg')} alt="" />
                </div>
                {c.key === 'gmail' && (
                  <button type="button" className="cpy" onClick={copyEmail}>
                    {T('Kopiuj', 'Copy')}
                  </button>
                )}
                <div>
                  <small>{c.label}</small>
                  <b>{c.value}</b>
                </div>
                {/* Link rozciąga się na całą kartę (patrz .ch a.go::after) */}
                <a className="go" href={c.href} target="_blank" rel="noopener">
                  {c.action}
                  <Arrow to="r" />
                </a>
              </div>
            ))}
          </div>
          <div className="k2">
            <div className="ch rv" style={{ background: 'var(--color-card-sage)' }}>
              <div className="tp">
                <img src={img('logo-phone.svg')} alt="" />
                <img className="ar" src={img('icon-arrow.svg')} alt="" />
              </div>
              <div>
                <small>{T('Telefon', 'Phone')}</small>
                <b>{PHONE}</b>
              </div>
              <span className="go">
                {T('Zadzwoń', 'Call')}
                <Arrow to="r" />
              </span>
            </div>
            <div
              className="cv rv"
              ref={cv}
              style={delay(0.1)}
              onMouseMove={(e) => {
                const r = cv.current!.getBoundingClientRect();
                glow.current!.style.left = `${e.clientX - r.left - 180}px`;
                glow.current!.style.top = `${e.clientY - r.top - 130}px`;
              }}
            >
              <div className="gl" ref={glow} />
              <img src={img('tile-file.svg')} alt="" />
              <div>
                <small>{T('CV w PDF', 'CV in PDF')}</small>
                <b>
                  {T(
                    'Doświadczenie, edukacja i narzędzia na jednej stronie',
                    'Experience, education and tools on one page',
                  )}
                </b>
              </div>
              <CvButton className="btn" />
            </div>
          </div>
          <div className="k2">
            {info.map(([icon, label, value], i) => (
              <div className="inf rv" key={icon} style={delay(i * 0.1)}>
                <img src={img(`tile-${icon}.svg`)} alt="" />
                <div>
                  <small>{label}</small>
                  <b>{value}</b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
