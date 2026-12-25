"use client";

import { useContext } from "react";
import { A, Cross, Picture } from "./components";
import { MotionContext } from "./motion-context";

/** A framed photograph with an inset paper panel, drawn from the client reference. */
export function CommunityFooter() {
  const { enabled } = useContext(MotionContext);
  return (
    <footer className="footer footer-rebuilt">
      <div className="footer-reference-nav">
        <nav aria-label="La communauté">
          <A to="/la-pastorale">La pastorale</A>
          <A to="/les-peres">Les pères</A>
          <A to="/articles">Articles</A>
        </nav>
        <A
          to="/"
          className="footer-center-cross"
          aria-label="Pastorale, accueil"
        >
          <Cross />
        </A>
        <nav aria-label="Explorer la pastorale">
          <A to="/evenements">Événements</A>
          <A to="/bibliographie">Bibliographie</A>
          <A to="/galerie">Galerie</A>
        </nav>
      </div>
      <div className="footer-photo-frame">
        <Picture
          name="eglise-originale"
          alt="L’église de la communauté, dans le cadre du pied de page"
          className="footer-photo"
        />
        <div className="footer-photo-shade" aria-hidden="true" />
        <div className="footer-paper" data-reveal>
          <span className="footer-paper-label">
            IL Y A UNE PLACE POUR VOUS ICI
          </span>
          <h2>ENSEMBLE.</h2>
          <p className="footer-paper-intro">
            Une foi qui se partage.
            <br />
            <em>Une communauté qui se construit.</em>
          </p>
          <div className="footer-practical">
            <div>
              <span className="label">POUR ALLER PLUS LOIN</span>
              <p>
                Un premier pas,
                <br />
                <em>à votre rythme.</em>
              </p>
            </div>
            <nav aria-label="Liens pratiques">
              <A to="/articles">
                Lire les articles <span aria-hidden="true">↗</span>
              </A>
              <A to="/formations">
                Découvrir les formations <span aria-hidden="true">↗</span>
              </A>
              <A to="/contact">
                Nous contacter <span aria-hidden="true">↗</span>
              </A>
            </nav>
          </div>
          <div className="footer-paper-signature">
            <span>PASTORALE</span>
            <span>ÉCOUTER · CROIRE · PARTAGER</span>
          </div>
        </div>
      </div>
      <div className="footer-new-bottom">
        <span>© Pastorale · Prototype de démonstration</span>
        <div>
          <A to="/recherche">Rechercher</A>
          <A to="/mentions">Mentions & crédits</A>

          <a
            href="#main"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: enabled ? "smooth" : "instant",
              })
            }
          >
            Haut de page ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
