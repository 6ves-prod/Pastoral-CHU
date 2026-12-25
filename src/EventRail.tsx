"use client";

import { useContext, useLayoutEffect, useRef, useState } from "react";
import { A, ArrowUpRight, Picture } from "./components";
import { events } from "./data";
import { MotionContext } from "./motion-context";
import { gsap } from "./motion";

/** Variable-width rail. One position drives layout, focus and dominance. */
export function EventRail() {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { enabled } = useContext(MotionContext);
  const [active, setActive] = useState(0);
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const slides = [...el.querySelectorAll<HTMLAnchorElement>(".rail-slide")];
    const geometry = {
      width: el.clientWidth,
      big: 0,
      small: 0,
      height: 0,
      shortHeight: 0,
      stride: 0,
      max: 0,
    };
    const state = { offset: 0, target: 0, velocity: 0 };
    type Gesture = {
      id: number;
      x: number;
      y: number;
      offset: number;
      lastX: number;
      lastTime: number;
      moved: boolean;
    };
    const animation = {
      ticking: false,
      lastFrame: 0,
      suppressUntil: 0,
      current: Math.round(progress.current),
      gesture: null as Gesture | null,
      wheelEnd: null as gsap.core.Tween | null,
    };
    const clamp = (v: number) => Math.max(0, Math.min(geometry.max, v));
    const render = () => {
      if (!geometry.stride) return;
      const p = Math.max(
        0,
        Math.min(events.length - 1, state.offset / geometry.stride),
      );
      progress.current = p;
      const weights = slides.map((_, i) => Math.max(0, 1 - Math.abs(i - p)));
      let accumulated = 0;
      slides.forEach((slide, i) => {
        const w = geometry.small + (geometry.big - geometry.small) * weights[i];
        const h =
          geometry.shortHeight +
          (geometry.height - geometry.shortHeight) * weights[i];
        const x = i * geometry.stride + accumulated - state.offset;
        const top = (geometry.height - h) / 2;
        const ratio = w / geometry.big;
        accumulated += (geometry.big - geometry.small) * weights[i];
        // Counter-scale the contents: the frame changes size, never the lettering.
        slide.style.transform = `translate3d(${x}px,0,0) scaleX(${ratio})`;
        const visual = slide.querySelector<HTMLElement>(".rail-visual")!;
        const meta = slide.querySelector<HTMLElement>(".rail-meta")!;
        visual.style.transform = `translate3d(0,${top}px,0) scaleX(${1 / ratio})`;
        visual.style.clipPath = `inset(0 0 ${geometry.height - h}px 0)`;
        meta.style.transform = `translate3d(0,${top + h + 23}px,0) scaleX(${1 / ratio})`;
        const outside = x + w <= 0 || x >= geometry.width;
        slide.inert = outside;
        slide.setAttribute("aria-hidden", String(outside));
        slide.dataset.dominance = String(weights[i]);
      });
      const index = Math.round(p);
      if (index !== animation.current) {
        animation.current = index;
        setActive(index);
      }
    };
    const stop = () => {
      if (animation.ticking) {
        gsap.ticker.remove(tick);
        animation.ticking = false;
      }
    };
    const tick = (time: number) => {
      const dt = Math.min(
        0.035,
        animation.lastFrame ? time - animation.lastFrame : 1 / 60,
      );
      animation.lastFrame = time;
      // Exact solution of a critically damped spring, preserving release velocity.
      const omega = 17;
      const d = state.offset - state.target;
      const c = state.velocity + omega * d;
      const decay = Math.exp(-omega * dt);
      state.offset = state.target + (d + c * dt) * decay;
      state.velocity = (state.velocity - omega * c * dt) * decay;
      if (
        Math.abs(state.offset - state.target) < 0.15 &&
        Math.abs(state.velocity) < 1
      ) {
        state.offset = state.target;
        state.velocity = 0;
        stop();
      }
      render();
    };
    const animate = () => {
      if (!enabled) {
        stop();
        state.offset = state.target;
        state.velocity = 0;
        render();
        return;
      }
      if (!animation.ticking) {
        animation.lastFrame = 0;
        animation.ticking = true;
        gsap.ticker.add(tick);
      }
    };
    const go = (index: number) => {
      state.target = clamp(index * geometry.stride);
      animate();
    };
    const settle = () => {
      state.target =
        Math.round(
          clamp(state.offset + state.velocity * 0.18) / geometry.stride,
        ) * geometry.stride;
      animate();
    };
    const measure = () => {
      const p = progress.current;
      stop();
      geometry.width = el.clientWidth;
      geometry.big =
        geometry.width < 620
          ? geometry.width * 0.85
          : Math.min(560, geometry.width * 0.47);
      geometry.small = geometry.big * (geometry.width < 620 ? 0.6 : 0.62);
      geometry.height = geometry.big * (geometry.width < 620 ? 1.2 : 0.88);
      geometry.shortHeight = geometry.height * 0.7;
      geometry.stride = geometry.small + (geometry.width < 620 ? 20 : 30);
      geometry.max = (events.length - 1) * geometry.stride;
      el.style.height = `${geometry.height + 240}px`;
      el.style.setProperty("--rail-big", `${geometry.big}px`);
      el.style.setProperty("--rail-small", `${geometry.small}px`);
      el.style.setProperty("--rail-image-height", `${geometry.height}px`);
      state.offset = clamp(p * geometry.stride);
      state.target = Math.round(p) * geometry.stride;
      state.velocity = 0;
      render();
    };
    const down = (event: PointerEvent) => {
      if (event.button !== 0 || !event.isPrimary) return;
      stop();
      animation.wheelEnd?.kill();
      state.velocity = 0;
      animation.gesture = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        offset: state.offset,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        moved: false,
      };
    };
    const move = (event: PointerEvent) => {
      if (!animation.gesture || animation.gesture.id !== event.pointerId)
        return;
      const dx = event.clientX - animation.gesture.x,
        dy = event.clientY - animation.gesture.y;
      if (!animation.gesture.moved) {
        if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(dy)) return;
        animation.gesture.moved = true;
        el.setPointerCapture(event.pointerId);
        el.classList.add("is-dragging");
        el.focus({ preventScroll: true });
      }
      event.preventDefault();
      let offset = animation.gesture.offset - dx;
      if (offset < 0)
        offset = -(
          (-offset * geometry.width * 0.35) /
          (geometry.width + -offset * 0.35)
        );
      if (offset > geometry.max) {
        const over = offset - geometry.max;
        offset =
          geometry.max +
          (over * geometry.width * 0.35) / (geometry.width + over * 0.35);
      }
      const dt = event.timeStamp - animation.gesture.lastTime;
      if (dt > 0) {
        const v = (-(event.clientX - animation.gesture.lastX) / dt) * 1000;
        state.velocity = state.velocity * 0.55 + v * 0.45;
      }
      state.offset = offset;
      animation.gesture.lastX = event.clientX;
      animation.gesture.lastTime = event.timeStamp;
      render();
    };
    const up = (event: PointerEvent) => {
      if (!animation.gesture || animation.gesture.id !== event.pointerId)
        return;
      if (animation.gesture.moved) {
        animation.suppressUntil = performance.now() + 220;
        if (event.timeStamp - animation.gesture.lastTime > 100)
          state.velocity = 0;
        if (el.hasPointerCapture(event.pointerId))
          el.releasePointerCapture(event.pointerId);
        el.classList.remove("is-dragging");
        settle();
      }
      animation.gesture = null;
    };
    const cancel = (event: PointerEvent) => {
      if (!animation.gesture || animation.gesture.id !== event.pointerId)
        return;
      if (el.hasPointerCapture(event.pointerId))
        el.releasePointerCapture(event.pointerId);
      animation.gesture = null;
      el.classList.remove("is-dragging");
      state.velocity = 0;
      settle();
    };
    const click = (event: MouseEvent) => {
      if (performance.now() < animation.suppressUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    const key = (event: KeyboardEvent) => {
      const mapping: Record<string, number> = {
        ArrowRight: animation.current + 1,
        ArrowLeft: animation.current - 1,
        Home: 0,
        End: events.length - 1,
      };
      if (event.key in mapping) {
        event.preventDefault();
        state.velocity = 0;
        go(mapping[event.key]);
      }
    };
    const focus = (event: FocusEvent) => {
      const slide = (event.target as HTMLElement).closest<HTMLElement>(
        ".rail-slide",
      );
      if (slide && !animation.gesture) {
        const index = Number(slide.dataset.index);
        if (index !== animation.current) {
          state.velocity = 0;
          go(index);
        }
      }
    };
    const wheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      stop();
      state.offset = clamp(state.offset + event.deltaX);
      state.velocity = 0;
      render();
      animation.wheelEnd?.kill();
      animation.wheelEnd = gsap.delayedCall(0.15, settle);
    };
    const drag = (event: DragEvent) => event.preventDefault();
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move, { passive: false });
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", cancel);
    el.addEventListener("click", click, true);
    el.addEventListener("keydown", key);
    el.addEventListener("focusin", focus);
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("dragstart", drag);
    return () => {
      stop();
      resize.disconnect();
      animation.wheelEnd?.kill();
      el.classList.remove("is-dragging");
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", cancel);
      el.removeEventListener("click", click, true);
      el.removeEventListener("keydown", key);
      el.removeEventListener("focusin", focus);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("dragstart", drag);
    };
  }, [enabled]);
  return (
    <>
      <p id="event-rail-help" className="sr-only">
        Faites glisser horizontalement les événements. Au clavier, utilisez les
        flèches gauche et droite, Début ou Fin. Entrée ouvre la fiche.
      </p>
      <div
        ref={root}
        className="event-rail"
        role="region"
        aria-roledescription="carrousel"
        aria-label="Les événements à explorer"
        aria-describedby="event-rail-help"
        tabIndex={0}
        data-active={active}
      >
        {events.map((event, i) => (
          <A
            key={event.id}
            to={`/evenements/${event.id}`}
            className="rail-slide"
            data-index={i}
          >
            <div className="rail-visual">
              <Picture name={event.image} alt="" />
              <span className="rail-category">{event.category}</span>
              <span className="rail-open">
                <ArrowUpRight size={22} />
              </span>
            </div>
            <div className="rail-meta">
              <span className="rail-date">
                {event.day} {event.month} {event.date.slice(0, 4)}{" "}
                <i>· PROGRAMME D’EXEMPLE</i>
              </span>
              <h3>{event.title}</h3>
              <span className="rail-place">{event.location}</span>
            </div>
          </A>
        ))}
      </div>
      <div className="rail-bottom">
        <span className="rail-gesture">
          <i aria-hidden="true">↔</i>CLIQUER · GLISSER
          <span className="rail-fraction" aria-live="polite">
            0{active + 1} / 0{events.length}
          </span>
        </span>
        <A to="/evenements" className="text-link">
          Tous les événements <ArrowUpRight size={18} />
        </A>
      </div>
    </>
  );
}
