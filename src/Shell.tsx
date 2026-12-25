"use client";

import {
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { Header } from "./components";
import { CommunityFooter as Footer } from "./CommunityFooter";
import { MotionContext } from "./motion-context";
import { gsap, useMotion } from "./motion";

const query = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const mq = matchMedia(query);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Everything that persists from one page to the next. */
export function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
  const enabled = !reduced;
  const enabledRef = useRef(enabled);
  const previous = useRef(pathname);
  useLayoutEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const curtain = document.getElementById("curtain");
    if (curtain)
      gsap.to(curtain, {
        yPercent: -100,
        duration: enabledRef.current ? 0.45 : 0,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(curtain, { autoAlpha: 0 });
        },
      });
    // Move focus to the content after a navigation, not on the first load.
    if (previous.current !== pathname)
      document.getElementById("main")?.focus({ preventScroll: true });
    previous.current = pathname;
  }, [pathname]);
  useMotion(pathname, enabled);
  return (
    <MotionContext value={{ enabled }}>
      <Header />
      <div className="reading-progress" aria-hidden="true" />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <div id="curtain" aria-hidden="true">
        <span>
          Pastorale<small>Une foi vivante</small>
        </span>
      </div>
    </MotionContext>
  );
}
