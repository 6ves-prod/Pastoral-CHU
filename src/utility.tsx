"use client";

import { Button, Cross } from "./components";
export function NotFound() {
  return (
    <section className="not-found section">
      <Cross />
      <span className="error-number">404</span>
      <h1>
        Ce chemin
        <br />
        <em>reste à ouvrir.</em>
      </h1>
      <p>
        Cette page n’existe pas, ou a changé d’adresse.
        <br />
        Reprenons le chemin ensemble.
      </p>
      <Button to="/">Revenir à l’accueil</Button>
    </section>
  );
}
