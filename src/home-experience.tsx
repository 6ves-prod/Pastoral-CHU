"use client";

import { A, Cross, Picture } from "./components";

/** A single interlocking lockup, not a row of independent cards. */
export function FaithCollage() {
  return (
    <section
      className="faith-collage"
      id="ensemble"
      aria-label="Une foi vivante, à partager"
    >
      <div className="faith-board">
        <div className="faith-block faith-photo" data-faith-piece>
          <Picture name="bible" alt="Une Bible ouverte, au cœur de notre foi" />
        </div>
        <span className="faith-block faith-prefix" data-faith-piece>
          UNE
        </span>
        <span
          className="faith-block faith-dots faith-top-dots"
          data-faith-piece
          aria-hidden="true"
        />
        <div
          className="faith-block faith-cross"
          data-faith-piece
          aria-hidden="true"
        >
          <Cross />
          <span />
        </div>
        <h2 className="faith-block faith-main" data-faith-piece>
          FOI VIVANTE
        </h2>
        <span
          className="faith-block faith-end-cap"
          data-faith-piece
          aria-hidden="true"
        />
        <span
          className="faith-block faith-side-patch"
          data-faith-piece
          aria-hidden="true"
        />
        <p className="faith-block faith-secondary" data-faith-piece>
          À PARTAGER.
        </p>
        <span
          className="faith-block faith-gold-bar"
          data-faith-piece
          aria-hidden="true"
        />
        <span
          className="faith-block faith-star"
          data-faith-piece
          aria-hidden="true"
        >
          ✳
        </span>
        <span
          className="faith-block faith-dots faith-bottom-dots"
          data-faith-piece
          aria-hidden="true"
        />
        <span
          className="faith-block faith-bottom-patch"
          data-faith-piece
          aria-hidden="true"
        />
        <span
          className="faith-block faith-rule"
          data-faith-piece
          aria-hidden="true"
        >
          <i />
          <b>✧</b>
        </span>
        <A
          to="/la-pastorale"
          className="faith-block faith-invitation"
          data-faith-piece
        >
          DE CŒUR
          <br />À CŒUR ↗
        </A>
        <span
          className="faith-block faith-tail"
          data-faith-piece
          aria-hidden="true"
        />
      </div>
      <div className="faith-baseline">
        <span>ÉCOUTER ✳ CROIRE ✳ PARTAGER</span>
        <p>Des mots, des gestes, des liens.</p>
      </div>
    </section>
  );
}
