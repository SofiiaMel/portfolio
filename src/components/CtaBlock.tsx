import { useApp } from '../lib/context';
import { LINKEDIN } from '../lib/site';
import { ButtonLink, CvButton, Sparkle } from './ui';

export default function CtaBlock({ title }: { title: string }) {
  const { T } = useApp();
  return (
    <section className="cta">
      <Sparkle size={30} color="accent-coral" style={{ left: '20%', top: 90 }} />
      <Sparkle size={24} style={{ right: '30%', bottom: 90 }} />
      <div className="w z rv">
        <h2>{title}</h2>
        <div className="bts">
          <ButtonLink href={LINKEDIN} magnetic>
            {T('Napisz na LinkedIn', 'Message me on LinkedIn')}
          </ButtonLink>
          <CvButton magnetic />
        </div>
      </div>
    </section>
  );
}
