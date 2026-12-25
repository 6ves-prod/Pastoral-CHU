"use client";

import { useContext, useLayoutEffect, useRef } from "react";
import { A, ArrowUpRight } from "./components";
import { MotionContext } from "./motion-context";
import { gsap } from "./motion";

const scenes = [
  {
    image: "amitie-640",
    alt: "Des amis assis côte à côte, photographie illustrative",
    to: "/evenements/journee-fraternelle",
    label: "Découvrir la journée fraternelle",
  },
  {
    image: "bible-640",
    alt: "Une Bible ouverte, illustration",
    to: "/formations/entrer-dans-la-bible",
    label: "Explorer le parcours biblique",
  },
  {
    image: "partage-640",
    alt: "Trois amies face au coucher du soleil, illustration",
    to: "/galerie/ensemble",
    label: "Découvrir la galerie fraternelle",
  },
  {
    image: "eglise-originale",
    alt: "La façade de l’église de la communauté",
    to: "/la-pastorale",
    label: "Découvrir notre lieu de rencontre",
  },
  {
    image: "communaute-640",
    alt: "Une famille réunie, photographie illustrative",
    to: "/evenements/journee-fraternelle",
    label: "Partager une journée fraternelle",
  },
];

/** Separate global parallax and local tilt layers keep every photograph interruptible. */
export function EventsHero() {
  const root = useRef<HTMLElement>(null);
  const { enabled } = useContext(MotionContext);
  useLayoutEffect(() => {
    const section = root.current;
    if (!section || !enabled) return;
    const media = gsap.matchMedia();
    media.add(
      "(hover: hover) and (pointer: fine) and (min-width: 801px)",
      () => {
        const cards = [...section.querySelectorAll<HTMLElement>(".orbit-card")];
        const layers = cards.map((card, i) => {
          const parallax = card.querySelector<HTMLElement>(".orbit-parallax")!;
          const tilt = card.querySelector<HTMLElement>(".orbit-tilt")!;
          gsap.set(tilt, {
            transformPerspective: 850,
            transformOrigin: "50% 50%",
          });
          const options = { duration: 0.5, ease: "power3.out" };
          return {
            card,
            parallax,
            tilt,
            depth: i % 2 ? 15 : 10,
            x: gsap.quickTo(parallax, "x", options),
            y: gsap.quickTo(parallax, "y", options),
            rx: gsap.quickTo(tilt, "rotationX", {
              duration: 0.32,
              ease: "power3.out",
            }),
            ry: gsap.quickTo(tilt, "rotationY", {
              duration: 0.32,
              ease: "power3.out",
            }),
            z: gsap.quickTo(tilt, "z", { duration: 0.32, ease: "power3.out" }),
          };
        });
        const move = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const r = section.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
          layers.forEach((n) => {
            n.x(x * n.depth * 2);
            n.y(y * n.depth * 1.4);
          });
        };
        const leave = () =>
          layers.forEach((n) => {
            n.x(0);
            n.y(0);
            n.rx(0);
            n.ry(0);
            n.z(0);
          });
        const cleanups = layers.map((n) => {
          const local = (e: PointerEvent) => {
            if (e.pointerType === "touch") return;
            const r = n.card.getBoundingClientRect();
            const x = Math.max(
              -0.5,
              Math.min(0.5, (e.clientX - r.left) / r.width - 0.5),
            );
            const y = Math.max(
              -0.5,
              Math.min(0.5, (e.clientY - r.top) / r.height - 0.5),
            );
            // The corner beneath the pointer recedes, rather than lifting towards the viewer.
            n.rx(-y * 17);
            n.ry(x * 17);
            n.z(-9);
          };
          const reset = () => {
            n.rx(0);
            n.ry(0);
            n.z(0);
          };
          n.card.addEventListener("pointermove", local);
          n.card.addEventListener("pointerleave", reset);
          return () => {
            n.card.removeEventListener("pointermove", local);
            n.card.removeEventListener("pointerleave", reset);
          };
        });
        section.addEventListener("pointermove", move);
        section.addEventListener("pointerleave", leave);
        return () => {
          section.removeEventListener("pointermove", move);
          section.removeEventListener("pointerleave", leave);
          cleanups.forEach((fn) => fn());
        };
      },
      section,
    );
    return () => media.revert();
  }, [enabled]);
  return (
    <section
      className="events-orbit"
      ref={root}
      aria-labelledby="events-orbit-title"
      data-motion={enabled ? "on" : "off"}
    >
      <div className="orbit-copy">
        <span className="label">LES RENCONTRES DE LA PASTORALE</span>
        <h1 id="events-orbit-title" data-intro>
          La joie <br />
          de se <br />
          <em>rencontrer,</em> <br />
          ensemble.
        </h1>
        <p>
          Des visages. Des moments. Des liens.
          <br />
          Et une place pour chacun.
        </p>
        <a className="orbit-agenda-link" href="#agenda">
          Voir les rendez-vous <ArrowUpRight size={17} />
        </a>
      </div>
      {scenes.map((s, i) => (
        <A
          className={`orbit-card orbit-card-${i + 1}`}
          to={s.to}
          key={s.image}
          aria-label={s.label}
        >
          <div className="orbit-parallax">
            <div className="orbit-tilt">
              <img
                src={`/images/${s.image}.webp`}
                alt={s.alt}
                width="640"
                height="480"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </A>
      ))}
    </section>
  );
}
