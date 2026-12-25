"use client";

import { useContext, useLayoutEffect, useRef } from "react";
import { Picture } from "./components";
import { MotionContext } from "./motion-context";
import { gsap } from "./motion";

const words = [
  { before: "Une Parole", image: "bible", after: "qui éclaire." },
  { before: "Des liens", image: "communaute", after: "qui font grandir." },
  { before: "Une foi", image: "nature", after: "qui se partage." },
];
export function ParoleRibbon() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const { enabled } = useContext(MotionContext);
  useLayoutEffect(() => {
    const section = root.current,
      belt = track.current;
    if (!enabled || !section || !belt) return;
    const groups = [...belt.querySelectorAll<HTMLElement>(".ribbon-group")];
    const slots = [...belt.querySelectorAll<HTMLElement>(".ribbon-image")];
    const shutters = slots.map((n) =>
      n.querySelector<HTMLElement>(".ribbon-shutter")!,
    );
    const geometry = { photo: 0, space: 0, base: 0 };
    const clock = { elapsed: 0, offset: 0, visible: false, alive: true };
    const ease = gsap.parseEase("power3.inOut");
    const setX = gsap.quickSetter(belt, "x", "px");
    // Deliberate inline reflow: words reclaim the space, unlike scaleX masking.
    // Only six small slots change width; marquee translation is composited.
    const measure = () => {
      if (!clock.alive) return;
      geometry.photo = shutters[0]
        .querySelector("img")!
        .getBoundingClientRect().width;
      geometry.space =
        parseFloat(
          getComputedStyle(belt.querySelector(".ribbon-word")!).fontSize,
        ) * 0.28;
      geometry.base =
        groups[0].getBoundingClientRect().width -
        slots
          .slice(0, 3)
          .reduce((s, n) => s + n.getBoundingClientRect().width, 0);
    };
    const reveal = (phase: number) =>
      phase < 1.15
        ? ease(phase / 1.15)
        : phase < 3.15
          ? 1
          : phase < 4.3
            ? 1 - ease((phase - 3.15) / 1.15)
            : 0;
    const tick = (_time: number, delta: number) => {
      if (!clock.visible || document.hidden || !geometry.photo) return;
      const dt = Math.min(delta, 64) / 1000;
      clock.elapsed += dt;
      const widths = words.map(
        (_, i) => geometry.photo * reveal((clock.elapsed + i * 1.4) % 6),
      );
      slots.forEach((slot, i) => {
        const w = widths[i % 3];
        slot.style.width = `${geometry.space + w}px`;
        shutters[i].style.width = `${w}px`;
        shutters[i].style.opacity = String(Math.min(1, w / 14));
      });
      const distance =
        geometry.base + geometry.space * 3 + widths.reduce((s, w) => s + w, 0);
      clock.offset = (clock.offset + 70 * dt) % distance;
      setX(-clock.offset);
    };
    measure();
    document.fonts.ready.then(measure);
    const resize = new ResizeObserver(measure);
    resize.observe(section);
    const observer = new IntersectionObserver(
      ([entry]) => {
        clock.visible = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(section);
    gsap.ticker.add(tick);
    return () => {
      clock.alive = false;
      gsap.ticker.remove(tick);
      observer.disconnect();
      resize.disconnect();
      belt.style.removeProperty("transform");
      slots.forEach((n) => n.style.removeProperty("width"));
      shutters.forEach((n) => {
        n.style.removeProperty("width");
        n.style.removeProperty("opacity");
      });
    };
  }, [enabled]);
  return (
    <section
      className="parole-ribbon"
      ref={root}
      data-motion={enabled ? "on" : "off"}
      aria-labelledby="ribbon-title"
    >
      <h2 id="ribbon-title" className="sr-only">
        Une Parole qui éclaire. Des liens qui font grandir. Une foi qui se
        partage.
      </h2>
      <div className="ribbon-viewport" aria-hidden="true">
        <div className="ribbon-track" ref={track}>
          {[0, 1].map((copy) => (
            <div className="ribbon-group" key={copy}>
              {words.map((phrase, i) => (
                <div className="ribbon-phrase" key={phrase.image}>
                  <span className="ribbon-word">{phrase.before}</span>
                  <span className="ribbon-image">
                    <span className="ribbon-shutter">
                      <Picture name={phrase.image} alt="" />
                    </span>
                  </span>
                  <span
                    className={`ribbon-word ${i === 1 ? "ribbon-italic" : ""}`}
                  >
                    {phrase.after}
                  </span>
                  <span className="ribbon-separator">✳</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="ribbon-caption">
        <p>Prendre le temps de croire. Et le bonheur de le vivre ensemble.</p>
      </div>
    </section>
  );
}
