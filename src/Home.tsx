"use client";

import { useContext, useEffect, useRef, useState } from "react";
import {
  A,
  Button,
  DemoNote,
  Picture,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "./components";
import { articles, authors } from "./data";
import { gsap } from "./motion";
import { MotionContext } from "./motion-context";
import { FaithCollage } from "./home-experience";
import { ParoleRibbon } from "./ParoleRibbon";
import { EventRail } from "./EventRail";
export function FeaturedArticle() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { enabled } = useContext(MotionContext);
  const article = articles[index];
  const author = authors.find((a) => a.id === article.author)!;
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => setVisible(e.isIntersecting),
      { threshold: 0.25 },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!enabled || paused || !visible) return;
    const call = gsap.delayedCall(7, () => setIndex((i) => (i + 1) % 3));
    return () => {
      call.kill();
    };
  }, [enabled, paused, visible, index]);
  useEffect(() => {
    if (!enabled) return;
    const ctx = gsap.context(() =>
      gsap.fromTo(
        panel.current,
        { opacity: 0.2, y: 12 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
      ),
    );
    return () => ctx.revert();
  }, [index, enabled]);
  return (
    <section
      className="featured section"
      ref={root}
      aria-label="Articles à la une"
      onFocusCapture={() => setPaused(true)}
      onMouseEnter={() => setPaused(true)}
    >
      <div className="section-top">
        <span className="label">LA PAROLE DES PÈRES</span>
        <A to="/articles" className="text-link">
          Toutes les lectures <ArrowUpRight size={16} />
        </A>
      </div>
      <div className="featured-panel" ref={panel}>
        <A to={`/articles/${article.id}`} className="featured-media">
          <Picture
            name={article.image}
            alt={`Illustration : ${article.category}`}
          />
          <span className="media-label">
            {article.format === "Texte"
              ? "À LIRE"
              : article.format === "Vidéo"
                ? "FORMAT VIDÉO · APERÇU"
                : "FORMAT AUDIO · APERÇU"}
            <ArrowUpRight size={20} />
          </span>
          <span className="featured-quote" aria-hidden="true">
            «
          </span>
        </A>
        <div className="featured-copy" aria-live="polite">
          <span className="label">
            {article.category} / {article.read}
          </span>
          <h2>{article.title}</h2>
          <p>{article.excerpt}</p>
          <A to={`/les-peres/${author.id}`} className="author">
            <span className="author-initial">{author.initials}</span>
            <span>
              {author.name}
              <small>Auteur de démonstration</small>
            </span>
          </A>
          <A to={`/articles/${article.id}`} className="text-link">
            Entrer dans la lecture <ArrowUpRight size={19} />
          </A>
        </div>
      </div>
      <div className="featured-bottom">
        <span className="label">UNE VOIX. UNE RENCONTRE.</span>
        <div className="carousel-controls">
          <span>
            0{index + 1}
            <i> / 03</i>
          </span>
          <button
            aria-label="Article précédent"
            onClick={() => setIndex((i) => (i + 2) % 3)}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            aria-label={
              paused
                ? "Reprendre le défilement des articles"
                : "Mettre les articles en pause"
            }
            onClick={() => setPaused(!paused)}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button
            aria-label="Article suivant"
            onClick={() => setIndex((i) => (i + 1) % 3)}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-topline">
          <span>UNE COMMUNAUTÉ. UNE MÊME ESPÉRANCE.</span>
          <span>ÉCOUTER · CROIRE · PARTAGER</span>
        </div>
        <div className="hero-layout">
          <div className="hero-copy">
            <h1>
              <span className="hero-line">
                <span>Une foi</span>
              </span>
              <span className="hero-line">
                <span>qui nous</span>
              </span>
              <span className="hero-line">
                <em>rassemble.</em>
              </span>
            </h1>
            <div className="hero-description">
              <p>
                Écouter la Parole. Grandir ensemble.
                <br />
                Porter l’espérance au cœur du monde.
              </p>
              <Button to="/la-pastorale" light>
                Découvrir la pastorale
              </Button>
            </div>
          </div>
          <div className="church-scene">
            <div className="arch-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span className="scene-star" aria-hidden="true">
              ✳
            </span>
            <div className="church-caption">
              <span>LES PORTES SONT OUVERTES</span>
              <em>À chacun.</em>
            </div>
            <img
              className="church"
              src="/images/eglise.webp"
              alt="L’église de la communauté et son clocher, détourés sur fond rouge"
              width="786"
              height="692"
              fetchPriority="high"
            />
            <a
              href="#ensemble"
              className="scroll-circle"
              aria-label="Découvrir la suite"
            >
              <ArrowUpRight size={26} />
            </a>
          </div>
        </div>
      </section>
      <FaithCollage />
      <ParoleRibbon />
      <FeaturedArticle />
      <section className="manifesto section">
        <span className="label">CE QUI NOUS ANIME</span>
        <h2 data-reading>
          {"Nous croyons à une Église qui écoute, qui accueille et qui marche avec chacun. Une communauté où la foi devient rencontre, et la rencontre devient espérance."
            .split(" ")
            .map((word, i) => (
              <span key={i}>{word} </span>
            ))}
        </h2>
        <A to="/la-pastorale" className="text-link">
          Notre chemin commun <ArrowUpRight size={18} />
        </A>
      </section>
      <section className="home-events section">
        <div className="events-heading">
          <span className="label">LE BONHEUR DE SE RETROUVER</span>
          <h2>
            Des rendez-vous
            <br />
            pour <em>faire communauté.</em>
          </h2>
          <p>Un temps de prière, une rencontre, un pas de plus ensemble.</p>
        </div>
        <EventRail />
      </section>
      <section className="full-image-call">
        <div className="full-image-bg">
          <Picture
            name="communaute"
            alt="Des personnes face à la lumière du soir, illustration"
            className="call-image"
          />
          <div className="image-scrim" />
        </div>
        <div className="call-content" data-reveal>
          <span className="label">ET SI LE PROCHAIN PAS ÉTAIT LE VÔTRE ?</span>
          <h2>
            La foi prend vie
            <br />
            <em>dans la rencontre.</em>
          </h2>
          <Button to="/formations" light>
            Grandir dans la foi
          </Button>
        </div>
        <span className="image-credit">
          Photographie illustrative · Unsplash
        </span>
      </section>
      <div className="home-demo">
        <DemoNote>
          Site de démonstration : identité, auteurs et rendez-vous à confirmer.
          Photographies illustratives.
        </DemoNote>
      </div>
    </>
  );
}
