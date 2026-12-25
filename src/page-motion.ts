import { gsap } from "gsap";

const revealed = [
  ".article-row",
  ".agenda-row",
  ".training-band",
  ".book-card",
  ".album-card",
  ".photo",
  ".father-index > a",
  ".search-result",
  ".about-portrait",
  ".about-mission > *",
  ".about-pillars > div",
  ".about-fathers > *",
  ".course-program",
  ".registration-box",
  ".events-heading > *",
].join(",");

/**
 * Lists rise into place as they enter the screen. Nothing is hidden beforehand,
 * so a card can never stay invisible, including after a filter change.
 */
export function revealOnScroll() {
  const main = document.getElementById("main");
  if (!main) return () => {};
  const seen = new WeakSet<Element>();
  const running: Animation[] = [];
  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach((entry, i) => {
        observer.unobserve(entry.target);
        running.push(
          entry.target.animate(
            [
              { opacity: 0, translate: "0 34px" },
              { opacity: 1, translate: "0 0" },
            ],
            {
              duration: 850,
              delay: Math.min(i, 5) * 90,
              easing: "cubic-bezier(.16, 1, .3, 1)",
              fill: "backwards",
            },
          ),
        );
      });
  });
  const scan = () =>
    main.querySelectorAll(revealed).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      observer.observe(el);
    });
  scan();
  const mutations = new MutationObserver(scan);
  mutations.observe(main, { childList: true, subtree: true });
  return () => {
    mutations.disconnect();
    observer.disconnect();
    running.forEach((animation) => animation.cancel());
  };
}

/** Home hero: the layers of the church scene shift gently with the mouse. */
export function heroDepth() {
  const hero = document.querySelector<HTMLElement>(".hero");
  if (!hero) return () => {};
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const layers: [string, number, boolean][] = [
    [".arch-lines", -10, true],
    [".church", 7, false], // vertical axis belongs to the scroll movement
    [".church-caption", 14, true],
    [".scene-star", 24, true],
  ];
  const ctx = gsap.context(() => {});
  const movers: ((x: number, y: number) => void)[] = [];
  // Wait for the CSS entrance to end: GSAP would otherwise freeze its
  // in-between values (tiny star, shifted caption) into inline styles.
  const start = () => ctx.add(() => {
    (mouse ? layers : []).forEach(([selector, depth, vertical]) => {
      const el = hero.querySelector(selector);
      if (!el) return;
      const options = { duration: 0.9, ease: "power3.out" };
      const toX = gsap.quickTo(el, "x", options);
      const toY = vertical ? gsap.quickTo(el, "y", options) : null;
      movers.push((x, y) => {
        toX(x * depth);
        toY?.(y * depth);
      });
    });
    gsap.to(".scene-star", {
      rotation: 180,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  });
  const ready = setTimeout(start, 2300);
  const move = (e: PointerEvent) => {
    const box = hero.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    movers.forEach((m) => m(x, y));
  };
  const rest = () => movers.forEach((m) => m(0, 0));
  hero.addEventListener("pointermove", move);
  hero.addEventListener("pointerleave", rest);
  return () => {
    clearTimeout(ready);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", rest);
    ctx.revert();
  };
}
