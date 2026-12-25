"use client";

import { useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  A,
  ArrowUpRight,
  Crumb,
  DemoNote,
  Picture,
  Search,
} from "./components";
import { articles, authors, references, normalize, frenchDate } from "./data";
import { NotFound } from "./utility";
export function ArticleRow({
  article,
}: {
  article: (typeof articles)[number];
}) {
  const author = authors.find((a) => a.id === article.author)!;
  return (
    <A className="article-row" to={`/articles/${article.id}`}>
      <time dateTime={article.date}>{frenchDate(article.date)}</time>
      <div>
        <small>
          {article.category} · {article.format}
        </small>
        <h2>{article.title}</h2>
        <p>
          {author.name} <span>· {article.read}</span>
        </p>
      </div>
      <Picture name={article.image} alt="" />
      <ArrowUpRight size={23} />
    </A>
  );
}
export function FilterBar({
  options,
  value,
  onChange,
  label = "Filtrer par catégorie",
}: {
  options: string[];
  value: string;
  onChange: (s: string) => void;
  label?: string;
}) {
  return (
    <div className="filter-bar" role="group" aria-label={label}>
      {options.map((s) => (
        <button key={s} aria-pressed={value === s} onClick={() => onChange(s)}>
          {s}
        </button>
      ))}
    </div>
  );
}
export function Articles() {
  const params = useSearchParams();
  const router = useRouter();
  const setCategory = (v: string) =>
    router.push(
      v === "Tout" ? "/articles" : `/articles?${new URLSearchParams({ categorie: v })}`,
      { scroll: false },
    );
  const category = params.get("categorie") || "Tout";
  const [author, setAuthor] = useState("Tous");
  const [year, setYear] = useState("2026");
  const filtered = articles.filter(
    (a) =>
      (category === "Tout" || a.category === category) &&
      (author === "Tous" || a.author === author) &&
      a.date.startsWith(year),
  );
  return (
    <div className="editorial-index">
      <div className="page-shell">
        <Crumb label="Articles" />
        <div className="article-index-hero">
          <div>
            <span className="label">ÉCOUTER ET LAISSER RÉSONNER</span>
            <h1 data-intro>
              Paroles
              <br />
              <em>pour aujourd’hui.</em>
            </h1>
          </div>
          <div className="index-side-note">
            <span className="small-cross">✝</span>
            <p>
              Méditations, enseignements et regards des pères. Des mots pour
              éclairer le quotidien.
            </p>
            <A to="/les-peres" className="text-link">
              Rencontrer les pères <ArrowUpRight size={16} />
            </A>
          </div>
        </div>
        <FilterBar
          options={[
            "Tout",
            "Méditation",
            "Vie de communauté",
            "Spiritualité",
            "Formation",
          ]}
          value={category}
          onChange={setCategory}
        />
        <div className="archive-layout">
          <aside className="archive-aside">
            <label htmlFor="article-year">Les archives</label>
            <select
              id="article-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option>2026</option>
              <option>2025</option>
            </select>
            <label htmlFor="article-author">Une voix à écouter</label>
            <select
              id="article-author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            >
              <option value="Tous">Tous les pères</option>
              {authors.map((a) => (
                <option value={a.id} key={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
            <p>
              Prendre le temps.
              <br />
              Laisser un mot
              <br />
              <em>faire son chemin.</em>
            </p>
          </aside>
          <div>
            <div className="result-count" role="status">
              {filtered.length} lecture{filtered.length !== 1 ? "s" : ""}
            </div>
            {filtered.length ? (
              filtered.map((a) => <ArticleRow key={a.id} article={a} />)
            ) : (
              <div className="empty-state">
                <h2>Une page encore à écrire.</h2>
                <p>Aucune lecture ne correspond à ces critères.</p>
                <button
                  className="text-link"
                  onClick={() => {
                    setCategory("Tout");
                    setAuthor("Tous");
                    setYear("2026");
                  }}
                >
                  Réinitialiser les filtres <ArrowUpRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
        <DemoNote />
      </div>
    </div>
  );
}
export function ReferenceLinks({ ids }: { ids: string[] }) {
  return (
    <div className="reference-links">
      {references
        .filter((r) => ids.includes(r.id))
        .map((r) => (
          <A to={`/bibliographie/${r.id}`} key={r.id}>
            <span className="ref-mini">{r.cover}</span>
            <div>
              <span>
                {r.author} · {r.year || "Texte biblique"}
              </span>
              <h3>{r.title}</h3>
            </div>
            <ArrowUpRight size={21} />
          </A>
        ))}
    </div>
  );
}
export function Article() {
  const { id } = useParams<{ id: string }>();
  const article = articles.find((a) => a.id === id);
  const [large, setLarge] = useState(false);
  const [copied, setCopied] = useState(false);
  if (!article) return <NotFound />;
  const author = authors.find((a) => a.id === article.author)!;
  return (
    <article className="article-detail">
      <div className="page-shell">
        <Crumb label={article.title} parent={["Articles", "/articles"]} />
        <div className="reading-header">
          <span className="label">
            {article.category} · {article.format} · {article.read} DE LECTURE
          </span>
          <h1 data-intro>{article.title}</h1>
          <p className="standfirst">{article.excerpt}</p>
          <div className="reading-meta">
            <A to={`/les-peres/${author.id}`} className="author">
              <span className="author-initial">{author.initials}</span>
              <span>
                {author.name}
                <small>Profil de démonstration</small>
              </span>
            </A>
            <time dateTime={article.date}>{frenchDate(article.date)}</time>
          </div>
          <DemoNote />
        </div>
        <div className="article-cover" data-reveal>
          <Picture
            name={article.image}
            alt="Photographie illustrative accompagnant la lecture"
            eager
          />
          <span>ILLUSTRATION · UNSPLASH</span>
        </div>
        <div className="reading-layout">
          <aside className="reading-aside">
            <span className="label">DANS CETTE LECTURE</span>
            <a href="#ecouter">Prendre le temps d’écouter</a>
            <a href="#quotidien">Un pas dans le quotidien</a>
            <a href="#references">Pour aller plus loin</a>
            <div className="reading-tools">
              <button onClick={() => setLarge((v) => !v)} aria-pressed={large}>
                A{large ? "−" : "+"} <span>Taille du texte</span>
              </button>
              <button onClick={() => window.print()}>
                Imprimer la lecture ↗
              </button>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(window.location.href);
                    setCopied(true);
                  } catch {
                    setCopied(false);
                  }
                }}
              >
                {copied ? "Lien copié ✓" : "Copier le lien ↗"}
              </button>
            </div>
          </aside>
          <div className={`reading-body ${large ? "large-reading" : ""}`}>
            <section id="ecouter">
              <h2>Prendre le temps d’écouter</h2>
              <p className="dropcap">
                {article.excerpt} Il n’est pas nécessaire de tout comprendre
                immédiatement. Il suffit parfois de s’arrêter, d’ouvrir un
                espace et de consentir à être rejoint.
              </p>
              <p>
                La vie spirituelle n’est pas séparée de nos journées. Elle se
                tisse dans les rencontres ordinaires, dans l’attention portée à
                une personne et dans les gestes discrets qui nous rendent plus
                disponibles.
              </p>
              <blockquote>
                Ce qui nous rassemble n’efface pas nos différences. Cela nous
                apprend à en faire un chemin.
              </blockquote>
            </section>
            <section id="quotidien">
              <h2>Un pas dans le quotidien</h2>
              <p>
                Choisir un moment calme, lire quelques lignes, puis garder un
                mot. Le reprendre au fil de la journée, sans chercher à produire
                quelque chose. Une parole accueillie devient parfois un regard
                neuf sur ce que nous vivons.
              </p>
              <p>
                On peut aussi partager cette expérience avec une autre personne
                : qu’est-ce qui m’a touché ? Qu’est-ce qui m’interroge ? Quel
                petit pas puis-je poser aujourd’hui ? L’écoute de l’autre ouvre
                souvent ce que nous n’aurions pas trouvé seuls.
              </p>
              <div className="practice">
                <span className="label">POUR CETTE SEMAINE</span>
                <h3>Un geste. Une rencontre.</h3>
                <p>
                  Prendre cinq minutes de silence, puis aller vers une personne
                  à qui l’on ne parle pas souvent. Écouter sans préparer sa
                  réponse.
                </p>
              </div>
              {article.format !== "Texte" && (
                <DemoNote>
                  Le fichier {article.format.toLowerCase()} n’a pas été fourni.
                  Le texte est disponible ; aucun faux lecteur n’est affiché.
                </DemoNote>
              )}
            </section>
            <section id="references">
              <h2>Pour aller plus loin</h2>
              <p className="reference-intro">
                Les ressources qui accompagnent cette lecture, conservées dans
                une bibliothèque commune.
              </p>
              <ReferenceLinks ids={article.refs} />
            </section>
            <section className="related-album">
              <span className="label">PROLONGER EN IMAGES</span>
              <A to={`/galerie/${article.album}`}>
                <Picture name={article.image} alt="Album illustratif associé" />
                <div>
                  <h3>Les images de cette lecture</h3>
                  <span>
                    Ouvrir l’album <ArrowUpRight size={20} />
                  </span>
                </div>
              </A>
            </section>
          </div>
        </div>
        <div className="reading-end">
          <span>CONTINUER LE CHEMIN</span>
          <A
            to={`/articles/${articles[(articles.indexOf(article) + 1) % articles.length].id}`}
          >
            {articles[(articles.indexOf(article) + 1) % articles.length].title}
            <ArrowUpRight />
          </A>
        </div>
      </div>
    </article>
  );
}
export function Bibliography() {
  const [type, setType] = useState("Tout");
  const [q, setQ] = useState("");
  const [origin, setOrigin] = useState("Toutes");
  const filtered = references.filter(
    (r) =>
      (type === "Tout" || r.type === type) &&
      normalize(r.title + " " + r.author + " " + r.subtitle).includes(
        normalize(q),
      ) &&
      (origin === "Toutes" || r.origin === origin),
  );
  return (
    <div className="bibliography">
      <div className="page-shell">
        <Crumb label="Bibliographie" />
        <div className="library-hero">
          <div>
            <span className="label">LES MOTS QUI NOUS ACCOMPAGNENT</span>
            <h1 data-intro>
              La foi se nourrit
              <br />
              <em>aussi de lectures.</em>
            </h1>
            <p>
              Écritures, textes de l’Église et ouvrages cités par les pères. Une
              bibliothèque pour approfondir et retrouver ses sources.
            </p>
          </div>
          <div className="book-sculpture" aria-hidden="true">
            <span>LA PAROLE</span>
            <span>LA RENCONTRE</span>
            <span>L’ESPÉRANCE</span>
          </div>
        </div>
        <div className="library-search">
          <label>
            <Search size={20} />
            <span className="sr-only">Rechercher une référence</span>
            <input
              type="search"
              placeholder="Un titre, un auteur, un mot…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>
          <select
            aria-label="Origine de la référence"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          >
            <option value="Toutes">Toutes les origines</option>
            <option value="article">Citées dans un article</option>
            <option value="direct">Ajoutées directement</option>
          </select>
        </div>
        <FilterBar
          options={[
            "Tout",
            "Écriture",
            "Exhortation",
            "Encyclique",
            "Catéchisme",
          ]}
          value={type}
          onChange={setType}
        />
        <div className="result-count" role="status">
          {filtered.length} référence{filtered.length > 1 ? "s" : ""}
        </div>
        <div className="books-grid">
          {filtered.map((r, i) => (
            <A to={`/bibliographie/${r.id}`} className="book-card" key={r.id}>
              <div className={`book-cover book-cover-${i % 3}`}>
                <span>PASTORALE / BIBLIOTHÈQUE</span>
                <strong>{r.cover}</strong>
                <em>{r.title}</em>
                <span>
                  {r.author} {r.year && `/ ${r.year}`}
                </span>
              </div>
              <div className="book-meta">
                <small>
                  {r.type} ·{" "}
                  {r.origin === "article"
                    ? "Cité dans les articles"
                    : "Ajout direct"}
                </small>
                <h2>{r.title}</h2>
                <span>{r.subtitle}</span>
                <ArrowUpRight size={20} />
              </div>
            </A>
          ))}
        </div>
        {!filtered.length && (
          <div className="empty-state">
            <h2>Aucune référence trouvée.</h2>
            <p>Essayez un titre plus court ou un autre type de document.</p>
          </div>
        )}
        <DemoNote>
          Les documents liés sont réels ; leur sélection et leurs associations
          aux articles illustrent le fonctionnement éditorial.
        </DemoNote>
      </div>
    </div>
  );
}
export function Reference() {
  const { id } = useParams<{ id: string }>();
  const r = references.find((r) => r.id === id);
  if (!r) return <NotFound />;
  const citations = articles.filter((a) => a.refs.includes(r.id));
  return (
    <div className="page-shell reference-detail">
      <Crumb label={r.title} parent={["Bibliographie", "/bibliographie"]} />
      <div className="reference-detail-grid">
        <div className="reference-object">
          <div className="book-cover">
            <span>BIBLIOTHÈQUE PASTORALE</span>
            <strong>{r.cover}</strong>
            <em>{r.title}</em>
            <span>{r.author}</span>
          </div>
        </div>
        <div>
          <span className="label">
            {r.type} {r.year && `/ ${r.year}`}
          </span>
          <h1 data-intro>{r.title}</h1>
          <p className="standfirst">{r.subtitle}</p>
          <dl className="detail-facts">
            <div>
              <dt>Auteur</dt>
              <dd>{r.author}</dd>
            </div>
            <div>
              <dt>Publication</dt>
              <dd>{r.year || "Traduction liturgique"}</dd>
            </div>
            <div>
              <dt>Entrée dans la bibliothèque</dt>
              <dd>
                {r.origin === "article"
                  ? "Ajoutée depuis un article"
                  : "Ajout direct"}
              </dd>
            </div>
          </dl>
          <p>{r.description}</p>
          <a
            className="button"
            href={r.source}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Lire à la source officielle</span>
            <ArrowUpRight size={18} />
          </a>
          <p className="external-note">
            Ouverture du site officiel dans un nouvel onglet. Aucun fichier à
            télécharger n’a été fourni.
          </p>
        </div>
      </div>
      <section className="citations">
        <span className="label">LES TEXTES SE RÉPONDENT</span>
        <h2>Cité dans</h2>
        {citations.length ? (
          citations.map((a) => <ArticleRow article={a} key={a.id} />)
        ) : (
          <p>
            Cette ressource n’est pas encore citée dans les articles de
            démonstration.
          </p>
        )}
      </section>
      <A to="/bibliographie" className="text-link">
        Revenir à la bibliothèque <ArrowUpRight size={18} />
      </A>
    </div>
  );
}
