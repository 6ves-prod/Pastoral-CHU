"use client";

import { useState } from "react";
import { EventsHero } from "./EventsHero";
import { useParams } from "next/navigation";
import {
  A,
  ArrowUpRight,
  Button,
  Crumb,
  DemoNote,
  EventCard,
  Picture,
} from "./components";
import { authors, events, frenchDate, trainings } from "./data";
import { FilterBar, ReferenceLinks } from "./editorial";
import { NotFound } from "./utility";
export function Events() {
  const [category, setCategory] = useState("Tout");
  const [month, setMonth] = useState("Tous");
  const filtered = events.filter(
    (e) =>
      (category === "Tout" || e.category === category) &&
      (month === "Tous" || e.date.startsWith(month)),
  );
  return (
    <div className="events-page">
      <div className="page-shell">
        <Crumb label="Événements" />
      </div>
      <EventsHero />
      <div className="page-shell">
        <section className="agenda" id="agenda">
          <div className="agenda-title">
            <div>
              <span className="label">À VOTRE RYTHME</span>
              <h2>Les prochains rendez-vous.</h2>
            </div>
            <select
              aria-label="Filtrer par mois"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              <option value="Tous">Tous les mois</option>
              <option value="2026-11">Novembre 2026</option>
              <option value="2026-12">Décembre 2026</option>
              <option value="2027-01">Janvier 2027</option>
            </select>
          </div>
          <FilterBar
            options={["Tout", "Rencontre", "Retraite", "Célébration"]}
            value={category}
            onChange={setCategory}
          />
          <div className="result-count" role="status">
            {filtered.length} rendez-vous
          </div>
          {filtered.map((e) => (
            <A to={`/evenements/${e.id}`} className="agenda-row" key={e.id}>
              <div className="date-block">
                <strong>{e.day}</strong>
                <span>
                  {e.month} {e.date.slice(0, 4)}
                </span>
              </div>
              <div>
                <span className="label">{e.category}</span>
                <h3>{e.title}</h3>
              </div>
              <div className="agenda-place">
                <span>{e.location}</span>
                <small>{e.time} · Horaire d’exemple</small>
              </div>
              <ArrowUpRight />
            </A>
          ))}
          {!filtered.length && (
            <div className="empty-state">
              <h2>Un temps de respiration.</h2>
              <p>Aucun rendez-vous pour cette sélection.</p>
              <button
                className="text-link"
                onClick={() => {
                  setCategory("Tout");
                  setMonth("Tous");
                }}
              >
                Voir tout l’agenda <ArrowUpRight size={18} />
              </button>
            </div>
          )}
        </section>
      </div>
      <section className="event-invite section">
        <span className="label">UN PREMIER PAS SUFFIT</span>
        <h2>
          Vous venez pour la première fois ?<br />
          <em>Vous êtes déjà les bienvenus.</em>
        </h2>
        <Button to="/contact" light>
          Préparer notre rencontre
        </Button>
      </section>
    </div>
  );
}
function calendar(e: (typeof events)[number]) {
  const escape = (s: string) =>
    s
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  const stamp = e.date.replaceAll("-", "");
  const text =
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Pastorale//Demonstration//FR",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${e.id}-demo@pastorale.local`,
      `DTSTAMP:${stamp}T000000Z`,
      `DTSTART;VALUE=DATE:${stamp}`,
      `SUMMARY:${escape("[DÉMONSTRATION] " + e.title)}`,
      `LOCATION:${escape(e.location)}`,
      `DESCRIPTION:${escape("Programme de démonstration, date et lieu à confirmer. " + e.description)}`,
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n") + "\r\n";
  const url = URL.createObjectURL(
    new Blob([text], { type: "text/calendar;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = `pastorale-demo-${e.id}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function Event() {
  const { id } = useParams<{ id: string }>();
  const e = events.find((e) => e.id === id);
  if (!e) return <NotFound />;
  return (
    <div className="event-detail">
      <div className="page-shell">
        <Crumb label={e.title} parent={["Événements", "/evenements"]} />
      </div>
      <div className="event-detail-hero">
        <Picture
          name={e.image}
          alt="Photographie illustrative du rendez-vous"
          eager
        />
        <div className="image-scrim" />
        <div className="event-detail-title">
          <span className="label">{e.category} · PROGRAMME D’EXEMPLE</span>
          <h1 data-intro>{e.title}</h1>
          <div className="event-date-line">
            <strong>{e.day}</strong>
            <div>
              <span>{frenchDate(e.date)}</span>
              <small>
                {e.time} · {e.location}
              </small>
            </div>
          </div>
        </div>
      </div>
      <div className="page-shell">
        <div className="event-detail-layout">
          <div>
            <span className="label">PRENDRE UN TEMPS ENSEMBLE</span>
            <h2>Une rencontre à vivre.</h2>
            <p className="standfirst">{e.description}</p>
            <p>
              Chacun peut trouver sa place, venir avec ses questions et prendre
              le temps de la rencontre. Les informations pratiques et le
              programme définitif seront précisés par l’équipe pastorale.
            </p>
            <section className="program">
              <h2>Le fil de la journée</h2>
              {e.program.map(([time, label]) => (
                <div key={time}>
                  <time>{time}</time>
                  <span>{label}</span>
                </div>
              ))}
            </section>
          </div>
          <aside className="registration-box">
            <span className="label">LES REPÈRES PRATIQUES</span>
            <dl>
              <div>
                <dt>Quand</dt>
                <dd>
                  {frenchDate(e.date)}
                  <br />
                  {e.time} · à confirmer
                </dd>
              </div>
              <div>
                <dt>Où</dt>
                <dd>{e.location}</dd>
              </div>
              <div>
                <dt>Participation</dt>
                <dd>Modalités à préciser</dd>
              </div>
            </dl>
            <button className="button" onClick={() => calendar(e)}>
              <span>Ajouter au calendrier</span>
              <ArrowUpRight size={18} />
            </button>
            <p className="calendar-note">
              Fichier .ics marqué « DÉMONSTRATION », journée entière. L’horaire
              n’est pas confirmé.
            </p>
            <A to="/contact" className="text-link">
              Demander des informations <ArrowUpRight size={16} />
            </A>
            <DemoNote>
              Aucune inscription n’est enregistrée sur ce prototype.
            </DemoNote>
          </aside>
        </div>
        <div className="other-events">
          <h2>Et si l’on se retrouvait aussi…</h2>
          <div className="other-events-grid">
            {events
              .filter((x) => x.id !== e.id)
              .slice(0, 2)
              .map((x, i) => (
                <EventCard event={x} index={i} key={x.id} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export function Trainings() {
  const [level, setLevel] = useState("Tous");
  const filtered = trainings.filter(
    (t) => level === "Tous" || t.level === level,
  );
  return (
    <div className="trainings-page">
      <div className="training-intro">
        <div className="page-shell">
          <Crumb label="Formations" />
          <div className="training-title">
            <span className="label">COMPRENDRE. APPROFONDIR. TRANSMETTRE.</span>
            <h1 data-intro>
              Une foi qui cherche.
              <br />
              <em>Un chemin qui s’ouvre.</em>
            </h1>
            <div>
              <span className="training-symbol" aria-hidden="true">
                ✳
              </span>
              <p>
                On n’a jamais fini d’apprendre à croire.
                <br />
                Des parcours pour les premiers pas comme pour aller plus loin.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="page-shell training-list">
        <FilterBar
          options={["Tous", "Découverte", "Approfondissement"]}
          value={level}
          onChange={setLevel}
          label="Niveau des formations"
        />
        <div className="result-count" role="status">
          {filtered.length} parcours
        </div>
        {filtered.map((t, i) => (
          <A to={`/formations/${t.id}`} className="training-band" key={t.id}>
            <span className="training-index">0{i + 1}</span>
            <div>
              <span className="label">
                {t.level} · {t.sessions}
              </span>
              <h2>{t.short}</h2>
              <p>{t.description}</p>
            </div>
            <Picture name={t.image} alt="" />
            <span className="training-arrow">
              <ArrowUpRight />
            </span>
          </A>
        ))}
        <DemoNote>
          Parcours de démonstration. Les dates, intervenants et modalités
          d’inscription restent à définir.
        </DemoNote>
        <section className="learning-note">
          <h2>
            Pas de prérequis.
            <br />
            <em>Juste votre désir d’avancer.</em>
          </h2>
          <p>
            Chaque parcours propose un cadre simple, des échanges et des
            ressources à retrouver à votre rythme.
          </p>
          <Button to="/bibliographie" outline>
            Explorer la bibliothèque
          </Button>
        </section>
      </div>
    </div>
  );
}
export function Training() {
  const { id } = useParams<{ id: string }>();
  const t = trainings.find((t) => t.id === id);
  if (!t) return <NotFound />;
  const a = authors.find((a) => a.id === t.author)!;
  return (
    <div className="training-detail">
      <div className="page-shell">
        <Crumb label={t.short} parent={["Formations", "/formations"]} />
        <div className="training-detail-hero">
          <div>
            <span className="label">
              {t.level} / {t.sessions}
            </span>
            <h1 data-intro>{t.title}</h1>
            <p className="standfirst">{t.description}</p>
            <A to={`/les-peres/${a.id}`} className="text-link">
              Avec {a.name} · profil d’exemple <ArrowUpRight size={18} />
            </A>
          </div>
          <div className="training-detail-image">
            <Picture
              name={t.image}
              alt="Illustration du parcours de formation"
              eager
            />
            <span>
              APPRENDRE
              <br />
              <em>ensemble.</em>
            </span>
          </div>
        </div>
        <DemoNote />
        <div className="training-detail-layout">
          <div>
            <section>
              <span className="label">AU BOUT DU CHEMIN</span>
              <h2>Ce que l’on explore.</h2>
              <ul className="objectives">
                {t.objectives.map((o, i) => (
                  <li key={o}>
                    <span>0{i + 1}</span>
                    {o}
                  </li>
                ))}
              </ul>
            </section>
            <section className="course-program">
              <h2>Le parcours</h2>
              {t.program.map((s, i) => (
                <details key={s} open={i === 0}>
                  <summary>
                    <span>Rencontre {i + 1}</span>
                    {s}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>
                    Un temps d’enseignement, une mise en pratique et un échange
                    en groupe autour de « {s.toLowerCase()} ». Le contenu
                    définitif sera validé par l’intervenant.
                  </p>
                </details>
              ))}
            </section>
            <section>
              <h2>À lire sur le chemin.</h2>
              <ReferenceLinks ids={t.refs} />
            </section>
          </div>
          <aside className="registration-box">
            <span className="label">VOTRE PARCOURS</span>
            <dl>
              <div>
                <dt>Format</dt>
                <dd>{t.sessions}, en groupe</dd>
              </div>
              <div>
                <dt>Pour qui</dt>
                <dd>
                  {t.level === "Découverte"
                    ? "Ouvert à tous, sans prérequis"
                    : "Personnes déjà engagées"}
                </dd>
              </div>
              <div>
                <dt>Dates et lieu</dt>
                <dd>À confirmer</dd>
              </div>
              <div>
                <dt>Participation</dt>
                <dd>Conditions à préciser</dd>
              </div>
            </dl>
            <Button to="/contact">En savoir plus</Button>
            <DemoNote>
              Pas d’inscription en ligne active. Contact officiel à renseigner.
            </DemoNote>
          </aside>
        </div>
      </div>
    </div>
  );
}
