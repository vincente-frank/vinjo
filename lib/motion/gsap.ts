import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

function numberItems() {
  document.querySelectorAll<HTMLElement>('[data-8b-items]').forEach(group => {
    const selector = group.getAttribute('data-8b-items');
    if (!selector) return;
    const items = group.querySelectorAll<HTMLElement>(selector);
    items.forEach((item, index) => {
      item.style.setProperty('--i', String(index));
      item.style.setProperty('--n', String(items.length));
    });
  });
}

function addMotionEffects() {
  document.querySelectorAll<HTMLElement>('[data-8b-section]').forEach(section => {
    (['rule', 'post'] as const).forEach(name => {
      section.querySelectorAll<HTMLElement>(`[data-8b-motion~="${name}"]`).forEach((element, index) => {
        const right = element.dataset.post === 'right';
        const start = element.style.getPropertyValue('--post-translate-x-from') || (right ? '36px' : '-36px');
        const delay = element.style.getPropertyValue('--post-delay') || (right ? '0.12s' : '0s');
        const trigger = {
          id: `effect:${name}:${section.id}:${index}`,
          trigger: element,
          start: `top ${element.getAttribute('data-8b-enter') || '90%'}`,
          once: true
        };

        if (name === 'rule') {
          const tall = element.offsetHeight > element.offsetWidth;
          const origin = element.style.getPropertyValue('--rule-origin') || (tall ? '50% 0%' : '0% 50%');
          gsap.fromTo(element, tall ? { scaleY: 0 } : { scaleX: 0 }, {
            ...(tall ? { scaleY: 1 } : { scaleX: 1 }),
            transformOrigin: origin,
            duration: 1.1,
            ease: 'power3.inOut',
            scrollTrigger: trigger
          });
        } else {
          gsap.fromTo(element, { x: start, opacity: 0 }, {
            x: 0,
            opacity: 1,
            duration: 0.9,
            delay: Number.parseFloat(delay) || 0,
            ease: 'power3.out',
            scrollTrigger: trigger
          });
        }
      });
    });
  });
}

function addOpeningScene() {
  const section = document.getElementById('opening');
  if (!section) return;
  const secondScreen = section.querySelector<HTMLElement>('.op-two');
  const rule = section.querySelector<HTMLElement>('.op-rule');
  const left = section.querySelectorAll<HTMLElement>('.op-one .op-a .ln__i');
  const right = section.querySelectorAll<HTMLElement>('.op-one .op-h1 .ln__i, .op-one .op-sub .l-b .ln__i');
  const rows = [...section.querySelectorAll<HTMLElement>('.op-say .l-a')];
  const rowText = rows.map(row => row.firstElementChild).filter((element): element is HTMLElement => element instanceof HTMLElement);
  const tiles = section.querySelectorAll<HTMLElement>('.op-tile');
  const paragraph = section.querySelector<HTMLElement>('.op-para');
  if (!secondScreen || !rule || !paragraph) return;

  const slit = () => {
    const width = secondScreen.clientWidth;
    const leftPercent = rule.offsetLeft / width * 100;
    return `inset(0% ${(100 - leftPercent - 100 / width).toFixed(3)}% 0% ${leftPercent.toFixed(3)}%)`;
  };
  const rise = [150, 240, 190, 280];
  const timeline = gsap.timeline({
    scrollTrigger: {
      id: 'opening',
      trigger: section,
      start: 'top top',
      end: () => `+=${secondScreen.offsetTop}`,
      scrub: 0.6,
      invalidateOnRefresh: true
    }
  });

  timeline
    .to(left, { x: () => -innerWidth * 0.08, ease: 'power2.in', duration: 0.6 }, 0)
    .to(right, { x: () => innerWidth * 0.08, ease: 'power2.in', duration: 0.6 }, 0)
    .fromTo(secondScreen, { clipPath: slit }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 0.7 }, 0.12)
    .fromTo(tiles, { y: index => rise[index % rise.length] ?? 0 }, { y: 0, ease: 'power2.out', duration: 0.62 }, 0.3)
    .fromTo(paragraph, { y: 70 }, { y: 0, ease: 'power2.out', duration: 0.5 }, 0.42)
    .fromTo(rowText, { x: index => rule.offsetLeft - (rows[index]?.offsetLeft ?? 0) }, {
      x: 0,
      ease: 'power3.out',
      duration: 0.42,
      stagger: 0.08
    }, 0.5);
}

function addMonthScene(responsive: gsap.MatchMedia) {
  responsive.add({
    wide: '(min-width: 701px)',
    narrow: '(max-width: 700px)'
  }, context => {
    const section = document.getElementById('month');
    const board = section?.querySelector<HTMLElement>('.mo-board');
    const fill = section?.querySelector<HTMLElement>('.mo-fill');
    const marker = section?.querySelector<HTMLElement>('.mo-marker');
    const tasks = section ? [...section.querySelectorAll<HTMLElement>('.mo-task')] : [];
    if (!section || !board || !fill || !marker || !tasks.length) return;

    const wide = Boolean(context.conditions?.wide);
    section.setAttribute('data-month', '');
    const mark = (progress: number) => tasks.forEach((task, index) => task.classList.toggle('is-on', progress >= index / tasks.length + 0.012));
    const timeline = gsap.timeline({
      onUpdate() {
        mark(this.progress());
      },
      scrollTrigger: {
        id: 'month',
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        invalidateOnRefresh: true
      }
    });

    timeline
      .fromTo(fill, wide ? { scaleX: 0 } : { scaleY: 0 }, wide ? { scaleX: 1, ease: 'none', duration: 1 } : { scaleY: 1, ease: 'none', duration: 1 }, 0)
      .fromTo(marker, wide ? { x: () => -board.clientWidth } : { y: () => -board.clientHeight }, { x: 0, y: 0, ease: 'none', duration: 1 }, 0);
    mark(timeline.progress());

    return () => {
      section.removeAttribute('data-month');
      tasks.forEach(task => task.classList.remove('is-on'));
    };
  });
}

function addClientsScene(responsive: gsap.MatchMedia) {
  responsive.add({
    wide: '(min-width: 701px)',
    narrow: '(max-width: 700px)'
  }, context => {
    const section = document.getElementById('clients');
    const title = section?.querySelector<HTMLElement>('.cl-title');
    const globe = section?.querySelector<HTMLElement>('.cl-globe');
    const firstHalf = section?.querySelector<HTMLElement>('.cl-half--a');
    const secondHalf = section?.querySelector<HTMLElement>('.cl-half--b');
    if (!section || !title || !globe || !firstHalf || !secondHalf) return;

    const wide = Boolean(context.conditions?.wide);
    const gap = () => Number.parseFloat(getComputedStyle(title).fontSize) * 0.26;
    const together = () => {
      const centerX = title.clientWidth / 2;
      if (wide) {
        const start = centerX - (firstHalf.offsetWidth + gap() + secondHalf.offsetWidth) / 2;
        return {
          ax: start - firstHalf.offsetLeft,
          bx: start + firstHalf.offsetWidth + gap() - secondHalf.offsetLeft,
          ay: 0,
          by: 0
        };
      }
      const centerY = title.clientHeight / 2;
      return {
        ax: centerX - firstHalf.offsetWidth / 2 - firstHalf.offsetLeft,
        bx: centerX - secondHalf.offsetWidth / 2 - secondHalf.offsetLeft,
        ay: centerY - firstHalf.offsetHeight - firstHalf.offsetTop,
        by: centerY - secondHalf.offsetTop
      };
    };
    const timeline = gsap.timeline({
      scrollTrigger: {
        id: 'clients',
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        invalidateOnRefresh: true
      }
    });

    timeline
      .fromTo(globe, { y: () => innerHeight * 0.8 }, { y: 0, ease: 'power2.out', duration: 0.5 }, 0)
      .fromTo(globe, { rotationY: -330, rotationX: 22 }, { rotationY: 0, rotationX: 0, ease: 'power1.out', duration: 1 }, 0)
      .fromTo(firstHalf, { x: () => together().ax, y: () => together().ay }, { x: 0, y: 0, ease: 'power2.inOut', duration: 0.42 }, 0.1)
      .fromTo(secondHalf, { x: () => together().bx, y: () => together().by }, { x: 0, y: 0, ease: 'power2.inOut', duration: 0.42 }, 0.1);
  });
}

function addSwitchScene() {
  const section = document.getElementById('switch');
  const tiles = section ? [...section.querySelectorAll<HTMLElement>('.sw-tile')] : [];
  if (!section || !tiles.length) return;

  section.setAttribute('data-switch', '');
  const timeline = gsap.timeline({
    onUpdate() {
      const progress = this.progress();
      tiles.forEach((tile, index) => tile.classList.toggle('is-done', progress >= (index + 1) / tiles.length - 0.03));
    },
    scrollTrigger: { id: 'switch', trigger: section, start: 'top top', end: 'bottom bottom', scrub: 0.4 }
  });
  tiles.forEach((tile, index) => {
    const arc = tile.querySelector<SVGCircleElement>('.sw-ring__arc');
    if (arc) timeline.fromTo(arc, { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', duration: 1 }, index);
  });
}

function addTeamScene() {
  const section = document.getElementById('team');
  const row = section?.querySelector<HTMLElement>('.tm-row');
  const cards = row ? [...row.querySelectorAll<HTMLElement>('.tm-card')] : [];
  if (!row || !cards.length) return;

  const tilt = [-7, 5, -3, 8, -5, 3];
  const middle = (cards.length - 1) / 2;
  const timeline = gsap.timeline({
    scrollTrigger: {
      id: 'team',
      trigger: row,
      start: 'top 92%',
      end: 'center 52%',
      scrub: 0.6,
      invalidateOnRefresh: true
    }
  });
  cards.forEach((card, index) => {
    timeline.fromTo(card, {
      x: () => row.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2) + (index - middle) * 16,
      y: () => row.clientHeight / 2 - (card.offsetTop + card.offsetHeight / 2) + (index % 2 ? -12 : 12),
      rotation: tilt[index % tilt.length] ?? 0
    }, { x: 0, y: 0, rotation: 0, ease: 'power2.inOut', duration: 1 }, index * 0.08);
  });
}

function addPrincipleScene() {
  const section = document.getElementById('principle');
  if (!section) return;
  const lines = [...section.querySelectorAll<HTMLElement>('.pc-l')];
  lines.forEach((line, index) => {
    gsap.fromTo(line, { fontWeight: 300 }, {
      fontWeight: 500,
      ease: 'none',
      scrollTrigger: { id: `principle:l${index}`, trigger: line, start: 'top 92%', end: 'top 46%', scrub: 0.3 }
    });
  });
  const last = lines.at(-1);
  const dot = section.querySelector<HTMLElement>('.pc-dot');
  if (last && dot) {
    gsap.fromTo(dot, { scale: 0, transformOrigin: '50% 80%' }, {
      scale: 1,
      ease: 'back.out(3)',
      transformOrigin: '50% 80%',
      scrollTrigger: { id: 'principle:dot', trigger: last, start: 'top 62%', end: 'top 46%', scrub: 0.3 }
    });
  }
}

function addReviewsScene() {
  const section = document.getElementById('reviews');
  const stack = section?.querySelector<HTMLElement>('.rv-stack');
  const sheets = stack ? [...stack.querySelectorAll<HTMLElement>('.rv-sheet')] : [];
  if (!stack || sheets.length < 2) return;

  const flowTop = (index: number) => sheets.slice(0, index).reduce((sum, sheet) => {
    return sum + sheet.offsetHeight + Number.parseFloat(getComputedStyle(sheet).marginBottom);
  }, 0);
  sheets.slice(0, -1).forEach((sheet, index) => {
    const next = sheets[index + 1];
    if (!next) return;
    gsap.fromTo(sheet, { scale: 1, transformOrigin: '50% 0%' }, {
      scale: 0.92,
      ease: 'none',
      transformOrigin: '50% 0%',
      scrollTrigger: {
        id: `reviews:s${index}`,
        trigger: stack,
        scrub: true,
        invalidateOnRefresh: true,
        start: () => `top+=${flowTop(index + 1)} bottom`,
        end: () => `top+=${flowTop(index + 1)} ${Number.parseFloat(getComputedStyle(next).top) || 0}px`
      }
    });
  });
}

function addFooterScene() {
  const footer = document.getElementById('footer');
  const word = footer?.querySelector<HTMLElement>('.ft-word');
  if (!footer || !word) return;
  const halves = [footer.querySelector<HTMLElement>('.ft-a'), footer.querySelector<HTMLElement>('.ft-b')].filter((element): element is HTMLElement => Boolean(element));
  const ghosts = [footer.querySelector<HTMLElement>('.ghost__a'), footer.querySelector<HTMLElement>('.ghost__b')].filter((element): element is HTMLElement => Boolean(element));
  if (halves.length !== 2 || ghosts.length !== 2) return;
  const [firstHalf, secondHalf] = halves;
  const [firstGhost, secondGhost] = ghosts;
  if (!firstHalf || !secondHalf || !firstGhost || !secondGhost) return;

  const ratio = () => Number.parseFloat(getComputedStyle(firstGhost).fontSize) / Number.parseFloat(getComputedStyle(word).fontSize);
  gsap.timeline({
    scrollTrigger: {
      id: 'footer',
      trigger: word,
      start: 'top bottom',
      end: () => ScrollTrigger.maxScroll(window),
      scrub: 0.6,
      invalidateOnRefresh: true
    }
  })
    .to([firstGhost, secondGhost], { yPercent: 130, ease: 'power2.in', duration: 0.35 }, 0)
    .fromTo(firstHalf, { scale: ratio, transformOrigin: '0% 100%' }, { scale: 1, transformOrigin: '0% 100%', ease: 'power2.inOut', duration: 0.75 }, 0.25)
    .fromTo(secondHalf, { scale: ratio, transformOrigin: '100% 100%' }, { scale: 1, transformOrigin: '100% 100%', ease: 'power2.inOut', duration: 0.75 }, 0.25);
}

export function startGsapMotion() {
  numberItems();
  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    const nav = document.getElementById('nav');
    const lenis = new Lenis({ lerp: 0.085, anchors: { offset: -(nav?.offsetHeight ?? 0) } });
    window.pageLenis = lenis;
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const responsive = gsap.matchMedia();
    addMotionEffects();
    addOpeningScene();
    addMonthScene(responsive);
    addClientsScene(responsive);
    addSwitchScene();
    addTeamScene();
    addPrincipleScene();
    addReviewsScene();
    addFooterScene();

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    void document.fonts.ready.then(refresh);

    return () => {
      window.removeEventListener('load', refresh);
      responsive.revert();
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      window.pageLenis = undefined;
      document.getElementById('switch')?.removeAttribute('data-switch');
      document.querySelectorAll('.sw-tile.is-done').forEach(tile => tile.classList.remove('is-done'));
    };
  });

  return () => motion.revert();
}
