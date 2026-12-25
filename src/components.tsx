"use client";

import { useContext, useEffect, useRef, useState } from "react";
import type { ReactNode, MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  X,
  Menu,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { gsap } from "./motion";
import { events } from "./data";
export {
  ArrowUpRight,
  ArrowRight,
  Search,
  X,
  Pause,
  Play,
  ChevronLeft,
  ChevronRight,
};
import { MotionContext } from "./motion-context";
export function A({
  to,
  children,
  className = "",
  ...rest
}: {
  to: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  onClick?: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { enabled } = useContext(MotionContext);
  function go(e: MouseEvent<HTMLAnchorElement>) {
    rest.onClick?.();
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      to === pathname ||
      to.startsWith("#")
    )
      return;
    e.preventDefault();
    const curtain = document.getElementById("curtain");
    if (!enabled || !curtain) {
      router.push(to);
      return;
    }
    gsap.killTweensOf(curtain);
    gsap.fromTo(
      curtain,
      { yPercent: 100, autoAlpha: 1 },
      {
        yPercent: 0,
        duration: 0.25,
        ease: "power3.inOut",
        onComplete: () => router.push(to),
      },
    );
  }
  return (
    <Link href={to} className={className} {...rest} onClick={go}>
      {children}
    </Link>
  );
}
export function Button({
  to,
  children,
  light = false,
  outline = false,
}: {
  to: string;
  children: ReactNode;
  light?: boolean;
  outline?: boolean;
}) {
  return (
    <A
      to={to}
      className={`button ${light ? "button-light" : ""} ${outline ? "button-outline" : ""}`}
    >
      <span>{children}</span>
      <ArrowUpRight size={18} />
    </A>
  );
}
export function Picture({
  name,
  alt = "",
  className = "",
  eager = false,
}: {
  name: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  const single = name === "eglise-originale";
  return (
    <img
      className={className}
      src={`/images/${name}${single ? "" : "-1280"}.webp`}
      srcSet={
        single
          ? undefined
          : `/images/${name}-640.webp 640w, /images/${name}-1280.webp 1280w`
      }
      sizes="(max-width: 700px) 100vw, 55vw"
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      width={1280}
      height={name === "nature" ? 2112 : 854}
    />
  );
}
const nav = [
  ["La pastorale", "/la-pastorale"],
  ["Articles", "/articles"],
  ["Événements", "/evenements"],
  ["Formations", "/formations"],
  ["Bibliographie", "/bibliographie"],
  ["Galerie", "/galerie"],
];
export function Cross({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="30"
      height="38"
      viewBox="0 0 30 38"
      fill="none"
      aria-hidden="true"
    >
      <path d="M15 1v36M3 13h24" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => {
    const wasOpen = dialog.current?.open;
    dialog.current?.close();
    setOpen(false);
    window.dispatchEvent(new Event("pastorale:start"));
    if (wasOpen) trigger.current?.focus();
  };
  useEffect(() => {
    dialog.current?.close();
    window.dispatchEvent(new Event("pastorale:start"));
  }, [pathname]);
  return (
    <>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <header className="header">
        <A to="/" className="brand">
          <Cross />
          <span>
            PASTORALE<small>UNE FOI VIVANTE</small>
          </span>
        </A>
        <nav className="desktop-nav" aria-label="Navigation principale">
          {nav.map(([label, to]) => (
            <A
              key={to}
              to={to}
              className={pathname.startsWith(to) ? "current" : ""}
            >
              {label}
            </A>
          ))}
        </nav>
        <div className="header-tools">
          <A to="/recherche" className="search-link" aria-label="Rechercher">
            <Search size={19} />
          </A>
          <button
            ref={trigger}
            className="menu-button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
              window.dispatchEvent(new Event("pastorale:stop"));
            }}
          >
            <span>Menu</span>
            <Menu size={21} />
          </button>
        </div>
      </header>
      <dialog
        className="mobile-menu"
        id="mobile-menu"
        ref={dialog}
        data-lenis-prevent
        onCancel={close}
        onClose={() => {
          setOpen(false);
          window.dispatchEvent(new Event("pastorale:start"));
        }}
      >
        <div className="menu-top">
          <span>PASTORALE</span>
          <button onClick={close} aria-label="Fermer le menu">
            <X />
          </button>
        </div>
        <nav aria-label="Navigation mobile">
          {nav.map(([label, to], i) => (
            <A key={to} to={to} onClick={close}>
              <small>0{i + 1}</small>
              {label}
              <ArrowUpRight />
            </A>
          ))}
          <A to="/les-peres" onClick={close}>
            Les pères
            <ArrowUpRight />
          </A>
          <A to="/contact" onClick={close}>
            Nous rencontrer
            <ArrowUpRight />
          </A>
        </nav>
        <p>Écouter. Partager. Faire Église.</p>
      </dialog>
    </>
  );
}
export function Crumb({
  label,
  parent,
}: {
  label: string;
  parent?: [string, string];
}) {
  return (
    <nav className="breadcrumb" aria-label="Fil d’Ariane">
      <A to="/">Accueil</A>
      <span>/</span>
      {parent && (
        <>
          <A to={parent[1]}>{parent[0]}</A>
          <span>/</span>
        </>
      )}
      <span aria-current="page">{label}</span>
    </nav>
  );
}
export function DemoNote({ children }: { children?: ReactNode }) {
  return (
    <p className="demo-note">
      <span aria-hidden="true">◈</span>
      {children ||
        "Contenu de démonstration. Noms, textes et programmes à valider avant publication."}
    </p>
  );
}
export function EventCard({
  event,
  index = 0,
}: {
  event: (typeof events)[number];
  index?: number;
}) {
  return (
    <A
      to={`/evenements/${event.id}`}
      className={`event-card event-card-${index % 3}`}
    >
      <div className="event-image">
        <Picture name={event.image} alt="" />
        <span className="event-tag">{event.category}</span>
        <span className="card-go">
          <ArrowUpRight />
        </span>
      </div>
      <div className="event-card-bottom">
        <div className="date-block">
          <strong>{event.day}</strong>
          <span>
            {event.month} {event.date.slice(0, 4)}
          </span>
        </div>
        <div>
          <small>PROGRAMME D’EXEMPLE</small>
          <h3>{event.title}</h3>
          <span className="event-location">{event.location}</span>
        </div>
      </div>
    </A>
  );
}
