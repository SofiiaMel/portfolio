const $$ = <E extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) => [
  ...root.querySelectorAll<E>(selector),
];

const reducedMotion = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- liczniki ---------- */
function countUp(el: HTMLElement) {
  if (el.dataset.done || reducedMotion()) return;
  el.dataset.done = '1';
  const match = (el.dataset.cnt ?? '').match(/^(\d+)([.,]?)(\d*)(\D*)$/);
  if (!match) return;
  const [, whole, separator, fraction, suffix] = match;
  const target = parseFloat(`${whole}.${fraction || 0}`);
  const start = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, Math.max(0, now - start) / 1400);
    const value = target * (1 - Math.pow(1 - k, 3));
    el.textContent = (fraction ? value.toFixed(fraction.length).replace('.', separator) : Math.round(value)) + suffix;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- gwiazdki: omijają teksty, przyciski i karty ---------- */
const OBSTACLES =
  'h1,h2,h3,h4,p,a,button,.btn,.tag,small,b,li,.svc,.stp,.fc,.gc,.hc,.col,.apc,.sk,.area,.box,.wf,.ph,.stack,.edu,.tool,.fact,.st,.lst,.np,.cover,.map,.ch,.card,.qc,.colh,.lead,.txt,.sh,.fr,img:not(.spk):not(.wave)';

export function placeSparkles() {
  $$('.spk').forEach((sparkle) => {
    if (sparkle.dataset.st === undefined) sparkle.dataset.st = sparkle.getAttribute('style') ?? '';
    else sparkle.setAttribute('style', sparkle.dataset.st);
    const box = sparkle.offsetParent;
    if (!box) return;
    const area = box.getBoundingClientRect();
    const own = sparkle.getBoundingClientRect();
    const pad = 14;
    const rects = $$(OBSTACLES, box)
      .map((o) => o.getBoundingClientRect())
      .filter((o) => o.width && o.height);
    const hits = (x: number, y: number) =>
      rects.some(
        (o) => x - pad < o.right && x + own.width + pad > o.left && y - pad < o.bottom && y + own.height + pad > o.top,
      );
    if (!hits(own.left, own.top)) return;
    let best: [number, number] | null = null;
    let bestDistance = Infinity;
    const minX = Math.max(area.left, 0) + 8;
    const maxX = Math.min(area.right, innerWidth) - own.width - 8;
    for (let y = area.top + 8; y <= area.bottom - own.height - 8; y += 16)
      for (let x = minX; x <= maxX; x += 16) {
        const distance = (x - own.left) ** 2 + (y - own.top) ** 2;
        if (distance < bestDistance && !hits(x, y)) {
          bestDistance = distance;
          best = [x, y];
        }
      }
    if (!best) {
      sparkle.style.display = 'none';
      return;
    }
    Object.assign(sparkle.style, {
      left: `${Math.round(best[0] - area.left)}px`,
      top: `${Math.round(best[1] - area.top)}px`,
      right: 'auto',
      bottom: 'auto',
    });
  });
}

let sparkleTimer = 0;
export const placeSparklesSoon = (ms = 900) => {
  clearTimeout(sparkleTimer);
  sparkleTimer = window.setTimeout(placeSparkles, ms);
};

/* ---------- pojawianie się elementów przy przewijaniu ---------- */
export function observeReveals() {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        const el = target as HTMLElement;
        el.classList.add('on');
        $$('.bar i', el).forEach((bar) => (bar.style.width = `${bar.dataset.w}%`));
        if (el.matches('[data-cnt]')) countUp(el);
        $$('[data-cnt]', el).forEach(countUp);
        observer.unobserve(el);
        placeSparklesSoon();
      }),
    { rootMargin: '0px 0px 12% 0px' },
  );
  $$('.rv,.ln,.sk,.proc,.cover,.map,.area,.sw,.stack').forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/* ---------- kursor, przyciski „magnetyczne”, paralaksa, pasek postępu ---------- */
export function startPointerEffects(cursor: HTMLElement, progress: HTMLElement, getHeader: () => HTMLElement | null) {
  const abort = new AbortController();
  const { signal } = abort;
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0,
    frame = 0;

  addEventListener(
    'pointermove',
    (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const target = e.target as Element;
      cursor.classList.toggle('big', !!target.closest?.('a,button'));
      if (reducedMotion()) return;
      const magnet = target.closest?.<HTMLElement>('[data-mag]') ?? null;
      $$('[data-mag]').forEach((b) => b !== magnet && (b.style.transform = ''));
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        magnet.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      }
      $$('.hero .blob,.kh .blob,.ph2 .blob').forEach((b, i) => {
        b.style.translate = `${(e.clientX / innerWidth - 0.5) * (i + 1) * 30}px ${(e.clientY / innerHeight - 0.5) * (i + 1) * 30}px`;
      });
    },
    { signal },
  );
  addEventListener(
    'scroll',
    () => {
      progress.style.width = `${(scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100}%`;
      getHeader()?.classList.toggle('scr', scrollY > 10);
      placeSparklesSoon(250);
    },
    { passive: true, signal },
  );
  addEventListener('resize', () => placeSparklesSoon(), { signal });

  const loop = () => {
    x += (targetX - x) * 0.18;
    y += (targetY - y) * 0.18;
    cursor.style.left = `${x}px`;
    cursor.style.top = `${y}px`;
    frame = requestAnimationFrame(loop);
  };
  loop();
  return () => {
    abort.abort();
    cancelAnimationFrame(frame);
  };
}
