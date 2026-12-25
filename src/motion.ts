"use client";

import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { heroDepth, revealOnScroll } from "./page-motion";
gsap.registerPlugin(ScrollTrigger);
export { gsap };
export function useMotion(path: string, enabled: boolean) {
  useLayoutEffect(() => {
    if (!enabled) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: true, autoRaf: false });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    const stop = () => lenis.stop(),
      start = () => lenis.start();
    window.addEventListener("pastorale:stop", stop);
    window.addEventListener("pastorale:start", start);
    const ctx = gsap.context(() => {
      const church = document.querySelector(".church");
      if (church)
        gsap.fromTo(
          church,
          { y: 0 },
          {
            y: -34,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      // Keep the poster interlocked throughout its entrance, including narrow phones.
      if (document.querySelector(".faith-board"))
        gsap.from(".faith-board", {
          y: 18,
          opacity: 0.7,
          ease: "none",
          scrollTrigger: {
            trigger: ".faith-collage",
            start: "top 97%",
            end: "top 78%",
            scrub: 0.6,
          },
        });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(10% 0 100% 0)",
          y: 25,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          clearProps: "all",
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      const phrase = document.querySelector("[data-reading]");
      if (phrase)
        gsap.fromTo(
          phrase.querySelectorAll("span"),
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 1,
            ease: "none",
            scrollTrigger: {
              trigger: phrase,
              start: "top 80%",
              end: "bottom 40%",
              scrub: 1,
            },
          },
        );

      gsap.to(".reading-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    });
    const stopReveals = revealOnScroll();
    const stopDepth = heroDepth();
    let alive = true;
    document.fonts.ready.then(() => {
      if (alive) ScrollTrigger.refresh();
    });
    return () => {
      alive = false;
      stopReveals();
      stopDepth();
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.removeEventListener("pastorale:stop", stop);
      window.removeEventListener("pastorale:start", start);
    };
  }, [path, enabled]);
}
