"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import {
  A,
  ArrowUpRight,
  Button,
  ChevronLeft,
  ChevronRight,
  Crumb,
  Cross,
  DemoNote,
  Picture,
  Search,
  X,
} from "./components";
import {
  albums,
  articles,
  authors,
  events,
  normalize,
  references,
  trainings,
} from "./data";
import { ArticleRow, FilterBar } from "./editorial";
import { NotFound } from "./utility";
export function Gallery() {
  const [category, setCategory] = useState("Tout");
  const filtered = albums.filter(
    (a) => category === "Tout" || a.category === category,
  );
  return (
    <div className="page-shell gallery-page">
      <Crumb label="Galerie" />
      <div className="gallery-title">
        <span className="label">LES TRACES DE LA RENCONTRE</span>
        <h1 data-intro>
          Des visages.
          <br />
          Des liens.
          <br />
          <em>Une histoire.</em>
        </h1>
        <div>
          <span className="gallery-spark" aria-hidden="true">
            ✳
          </span>
          <p>
            La foi se raconte aussi en images.
            <br />
            Des instants à contempler, des liens à retrouver.
          </p>
        </div>
      </div>
      <FilterBar
        options={["Tout", "Fraternité", "Vie spirituelle", "Contemplation"]}
        value={category}
        onChange={setCategory}
      />
      <div className="gallery-grid">
        {filtered.map((a, i) => (
          <A
            to={`/galerie/${a.id}`}
            className={`album-card album-card-${i}`}
            key={a.id}
          >
            <div className="album-cover">
              <Picture
                name={a.image}
                alt={`Album illustratif : ${a.category}`}
              />
              <span>
                {a.photos.length} PHOTOS <ArrowUpRight size={18} />
              </span>
            </div>
            <div className="album-meta">
              <span>{a.category} · Album illustratif</span>
              <h2>{a.title}</h2>
            </div>
          </A>
        ))}
      </div>
      <DemoNote>
        Tous les albums sont illustratifs. Les photos Unsplash ne sont pas des
        reportages sur votre communauté.
      </DemoNote>
    </div>
  );
}
export function Album() {
  const { id } = useParams<{ id: string }>();
  const album = albums.find((a) => a.id === id);
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastButton = useRef<HTMLButtonElement | null>(null);
  const related = articles.filter((a) => a.album === id);
  useEffect(
    () => () => {
      window.dispatchEvent(new Event("pastorale:start"));
    },
    [],
  );
  if (!album) return <NotFound />;
  const close = () => {
    dialog.current?.close();
    window.dispatchEvent(new Event("pastorale:start"));
    lastButton.current?.focus();
  };
  return (
    <div className="page-shell album-page">
      <Crumb label={album.title} parent={["Galerie", "/galerie"]} />
      <div className="album-heading">
        <span className="label">
          {album.category} / {album.photos.length} PHOTOGRAPHIES
        </span>
        <h1 data-intro>{album.title}</h1>
        <p>{album.description}</p>
      </div>
      <div className="album-photos">
        {album.photos.map((photo, i) => (
          <button
            className={`photo photo-${i}`}
            key={photo}
            onClick={(e) => {
              setActive(i);
              lastButton.current = e.currentTarget;
              dialog.current?.showModal();
              window.dispatchEvent(new Event("pastorale:stop"));
            }}
          >
            <Picture name={photo} alt="" />
            <span>
              Agrandir la photo {i + 1} <ArrowUpRight size={22} />
            </span>
          </button>
        ))}
      </div>
      <section className="album-related">
        <span className="label">IMAGES ET PAROLES SE RENCONTRENT</span>
        <h2>À lire avec cet album.</h2>
        {related.map((a) => (
          <ArticleRow article={a} key={a.id} />
        ))}
      </section>
      <A to="/galerie" className="text-link">
        Tous les albums <ArrowUpRight size={18} />
      </A>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Visionneuse de photographies"
        data-lenis-prevent
        onCancel={close}
        onClose={() => window.dispatchEvent(new Event("pastorale:start"))}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            setActive((i) => (i + 1) % album.photos.length);
          }
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            setActive(
              (i) => (i + album.photos.length - 1) % album.photos.length,
            );
          }
        }}
      >
        <div className="lightbox-top">
          <span>{album.title}</span>
          <button aria-label="Fermer la visionneuse" onClick={close}>
            <X />
          </button>
        </div>
        <div className="lightbox-image">
          <Picture
            name={album.photos[active]}
            alt={`Photo ${active + 1} : ${album.photos[active]}`}
            eager
          />
        </div>
        <div className="lightbox-bottom">
          <button
            aria-label="Photo précédente"
            onClick={() =>
              setActive(
                (i) => (i + album.photos.length - 1) % album.photos.length,
              )
            }
          >
            <ChevronLeft />
          </button>
          <span className="lightbox-count" aria-live="polite">
            {active + 1} / {album.photos.length}
          </span>
          <button
            aria-label="Photo suivante"
            onClick={() => setActive((i) => (i + 1) % album.photos.length)}
          >
            <ChevronRight />
          </button>
          <p>
            {album.photos[active] === "eglise-originale"
              ? "Église · image fournie par le client"
              : "Image illustrative · Unsplash"}
          </p>
        </div>
      </dialog>
    </div>
  );
}
export function About() {
  return (
    <div className="about-page">
      <div className="page-shell">
        <Crumb label="La pastorale" />
        <div className="about-hero">
          <span className="label">UNE PRÉSENCE, AU PLUS PRÈS DE LA VIE</span>
          <h1 data-intro>
            Faire Église.
            <br />
            <em>Faire place à chacun.</em>
          </h1>
          <div>
            <p className="standfirst">
              La foi n’est pas un chemin solitaire. Elle grandit quand on la
              partage.
            </p>
            <Cross />
          </div>
        </div>
        <div className="about-portrait">
          <Picture
            name="eglise-originale"
            alt="L’église fournie par le client, sous un ciel nuageux"
            eager
          />
          <div className="about-image-caption">
            <span>UN LIEU POUR SE RETROUVER</span>
            <p>
              Des portes ouvertes.
              <br />
              <em>Des liens qui demeurent.</em>
            </p>
          </div>
        </div>
        <section className="about-mission">
          <span className="label">NOTRE RAISON D’ÊTRE</span>
          <div>
            <h2>
              Accueillir la vie.
              <br />
              <em>Y reconnaître l’espérance.</em>
            </h2>
            <p>
              Notre pastorale veut être un lieu d’écoute, de prière, de
              formation et de rencontre. Un espace où l’on peut venir avec sa
              foi, ses questions ou simplement le désir de faire un pas.
            </p>
            <p>
              À travers les paroles des pères, les temps communautaires et les
              ressources partagées, nous cherchons à relier l’Évangile à ce qui
              se vit chaque jour.
            </p>
            <DemoNote>
              Ce texte de présentation est une proposition éditoriale à valider
              par la communauté.
            </DemoNote>
          </div>
        </section>
      </div>
      <section className="about-pillars section">
        <div>
          <span>ÉCOUTER</span>
          <h2>
            Une Parole
            <br />
            qui rejoint.
          </h2>
          <p>Accueillir les textes et les voix qui nourrissent notre foi.</p>
          <A to="/articles" className="text-link">
            Les lectures <ArrowUpRight size={18} />
          </A>
        </div>
        <div>
          <span>GRANDIR</span>
          <h2>
            Un chemin
            <br />à partager.
          </h2>
          <p>Apprendre, questionner et approfondir, sans avancer seul.</p>
          <A to="/formations" className="text-link">
            Les parcours <ArrowUpRight size={18} />
          </A>
        </div>
        <div>
          <span>RENCONTRER</span>
          <h2>
            Des liens
            <br />
            qui font vivre.
          </h2>
          <p>Créer les occasions de se connaître et de servir ensemble.</p>
          <A to="/evenements" className="text-link">
            Les rendez-vous <ArrowUpRight size={18} />
          </A>
        </div>
      </section>
      <section className="about-fathers section">
        <div>
          <span className="label">DES VOIX POUR VOUS ACCOMPAGNER</span>
          <h2>
            Sur le chemin,
            <br />
            <em>les pères à vos côtés.</em>
          </h2>
          <Button to="/les-peres">Rencontrer les pères</Button>
        </div>
        <Picture
          name="bible"
          alt="La Bible ouverte, photographie illustrative"
        />
      </section>
    </div>
  );
}
export function Fathers() {
  return (
    <div className="page-shell fathers-page">
      <Crumb label="Les pères" />
      <div className="fathers-intro">
        <Cross />
        <h1 data-intro>
          Des voix.
          <br />
          <em>Une même mission.</em>
        </h1>
        <p>
          Écouter, accompagner, transmettre.
          <br />
          Les pères donnent à lire et à partager ce qui les anime.
        </p>
      </div>
      <DemoNote>
        Les noms et profils sont des exemples. Aucun portrait de personne réelle
        n’est utilisé comme faux membre de votre équipe.
      </DemoNote>
      <div className="father-index">
        {authors.map((a) => (
          <A to={`/les-peres/${a.id}`} key={a.id}>
            <span className="father-monogram">
              {a.initials}
              <Cross />
            </span>
            <div>
              <span className="label">{a.role}</span>
              <h2>{a.name}</h2>
              <span>Profil de démonstration</span>
            </div>
            <span>
              {articles.filter((x) => x.author === a.id).length} lectures
            </span>
            <ArrowUpRight />
          </A>
        ))}
      </div>
    </div>
  );
}
export function Father() {
  const { id } = useParams<{ id: string }>();
  const a = authors.find((a) => a.id === id);
  if (!a) return <NotFound />;
  return (
    <div className="page-shell father-page">
      <Crumb label={a.name} parent={["Les pères", "/les-peres"]} />
      <div className="father-profile">
        <div className="father-identity" aria-hidden="true">
          <Cross />
          <span>{a.initials}</span>
          <small>ÉCOUTER & ACCOMPAGNER</small>
        </div>
        <div>
          <span className="label">{a.role}</span>
          <h1 data-intro>{a.name}</h1>
          <p className="standfirst">{a.bio}</p>
          <DemoNote>
            Profil de démonstration : nom, mission et biographie à remplacer.
          </DemoNote>
          <Button to="/contact" outline>
            Prendre contact
          </Button>
        </div>
      </div>
      <section>
        <h2>Les paroles qu’il partage.</h2>
        {articles
          .filter((x) => x.author === a.id)
          .map((x) => (
            <ArticleRow article={x} key={x.id} />
          ))}
      </section>
    </div>
  );
}
const searchIndex = [
  ...articles.map((a) => ({
    title: a.title,
    type: "Articles",
    text: a.excerpt,
    to: `/articles/${a.id}`,
  })),
  ...events.map((e) => ({
    title: e.title,
    type: "Événements",
    text: e.description,
    to: `/evenements/${e.id}`,
  })),
  ...trainings.map((t) => ({
    title: t.short,
    type: "Formations",
    text: t.description,
    to: `/formations/${t.id}`,
  })),
  ...references.map((r) => ({
    title: r.title,
    type: "Bibliographie",
    text: r.description + " " + r.author,
    to: `/bibliographie/${r.id}`,
  })),
  ...albums.map((a) => ({
    title: a.title,
    type: "Galerie",
    text: a.description,
    to: `/galerie/${a.id}`,
  })),
  ...authors.map((a) => ({
    title: a.name,
    type: "Les pères",
    text: a.bio + " " + a.role,
    to: `/les-peres/${a.id}`,
  })),
];
export function SearchPage() {
  const params = useSearchParams();
  const search = (value: string, replace = false) => {
    const url = value
      ? `/recherche?${new URLSearchParams({ q: value })}`
      : "/recherche";
    window.history[replace ? "replaceState" : "pushState"](null, "", url);
  };
  const q = params.get("q") || "";
  const [type, setType] = useState("Tout");
  const results = q.trim()
    ? searchIndex.filter(
        (r) =>
          normalize(r.title + " " + r.text).includes(normalize(q.trim())) &&
          (type === "Tout" || r.type === type),
      )
    : [];
  return (
    <div className="page-shell search-page">
      <Crumb label="Recherche" />
      <h1 data-intro>
        Que cherchez-vous
        <br />
        <em>sur le chemin ?</em>
      </h1>
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="search-box">
          <Search />
          <span className="sr-only">Rechercher sur le site</span>
          <input
            type="search"
            value={q}
            placeholder="Une parole, une formation, un auteur…"
            onChange={(e) =>
              search(e.target.value, true)
            }
          />
        </label>
      </form>
      <FilterBar
        options={[
          "Tout",
          "Articles",
          "Événements",
          "Formations",
          "Bibliographie",
          "Galerie",
          "Les pères",
        ]}
        value={type}
        onChange={setType}
      />
      <div className="search-count" role="status">
        {q.trim()
          ? `${results.length} résultat${results.length > 1 ? "s" : ""} pour « ${q} »`
          : "Saisissez un mot pour explorer les contenus du site."}
      </div>
      <div className="search-results">
        {results.map((r) => (
          <A className="search-result" to={r.to} key={r.to}>
            <span className="label">{r.type}</span>
            <div>
              <h2>{r.title}</h2>
              <p>{r.text}</p>
            </div>
            <ArrowUpRight />
          </A>
        ))}
      </div>
      {q.trim() && !results.length && (
        <div className="empty-state">
          <h2>Essayons un autre mot.</h2>
          <p>
            Aucun contenu trouvé. Vous pouvez chercher « Bible », « prière » ou
            « fraternité ».
          </p>
        </div>
      )}
      {!q.trim() && (
        <div className="search-suggestions">
          {["Bible", "fraternité", "prière", "espérance"].map((s) => (
            <button
              className="text-link"
              onClick={() => search(s)}
              key={s}
            >
              {s}
              <ArrowUpRight size={16} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
export function Contact() {
  return (
    <div className="contact-page">
      <div className="page-shell">
        <Crumb label="Contact" />
        <div className="contact-layout">
          <div>
            <span className="label">TOUT COMMENCE PAR UNE RENCONTRE</span>
            <h1 data-intro>
              Et si l’on
              <br />
              <em>se parlait ?</em>
            </h1>
            <p className="standfirst">
              Une question, une envie de rejoindre la communauté, un besoin
              d’être écouté.
            </p>
            <p>
              Vous n’avez pas besoin de savoir exactement où vous en êtes pour
              faire le premier pas.
            </p>
            <Cross />
          </div>
          <div className="contact-card">
            <span className="label">NOUS RENCONTRER</span>
            <h2>
              Nous aimerions
              <br />
              <em>vous accueillir.</em>
            </h2>
            <dl className="detail-facts">
              <div>
                <dt>Adresse</dt>
                <dd>À renseigner</dd>
              </div>
              <div>
                <dt>Courriel</dt>
                <dd>À renseigner</dd>
              </div>
              <div>
                <dt>Téléphone</dt>
                <dd>À renseigner</dd>
              </div>
              <div>
                <dt>Accueil</dt>
                <dd>Horaires à confirmer</dd>
              </div>
            </dl>
            <div className="contact-status">
              <span>CONTACT NON CONFIGURÉ</span>
              <p>
                Le service de contact est non configuré. Aucun message ne peut
                être envoyé depuis ce prototype et aucune donnée n’est
                collectée.
              </p>
            </div>
            <DemoNote>
              Les coordonnées officielles et un service d’envoi sécurisé sont
              nécessaires pour activer le contact.
            </DemoNote>
          </div>
        </div>
        <section className="contact-faq">
          <h2>Avant de se rencontrer.</h2>
          <details>
            <summary>Puis-je venir sans connaître la communauté ?</summary>
            <p>
              Le site est conçu pour accueillir aussi les personnes qui
              découvrent la pastorale. Les modalités de venue seront précisées
              avec les coordonnées officielles.
            </p>
          </details>
          <details>
            <summary>
              Comment participer à un événement ou une formation ?
            </summary>
            <p>
              Consultez les fiches pour découvrir le format. Les programmes
              présentés sont des exemples ; les inscriptions seront ouvertes
              après validation par la communauté.
            </p>
          </details>
          <details>
            <summary>Où trouver les textes cités dans les articles ?</summary>
            <p>
              Chaque lecture comporte des références reliées à la bibliothèque.
              Les notices proposent un lien vers la source officielle.
            </p>
            <A to="/bibliographie" className="text-link">
              Ouvrir la bibliothèque <ArrowUpRight size={16} />
            </A>
          </details>
        </section>
      </div>
    </div>
  );
}
export function Legal() {
  return (
    <div className="page-shell legal-page">
      <Crumb label="Mentions & crédits" />
      <h1>
        Les repères
        <br />
        <em>en toute transparence.</em>
      </h1>
      <div className="legal-content">
        <section>
          <h2>Un site de démonstration</h2>
          <p>
            « Pastorale » est un nom de travail. Les noms de pères, biographies,
            articles, programmes, dates et lieux sont des contenus de
            démonstration à remplacer et à valider avant publication. Ils ne
            constituent ni des annonces officielles ni des propos attribués à
            des personnes identifiées.
          </p>
        </section>
        <section>
          <h2>Éditeur et contact</h2>
          <p>
            Le nom officiel de l’organisme, le responsable de publication,
            l’adresse de contact et les informations de l’hébergeur restent à
            renseigner. Ce prototype n’est pas prêt à être publié tel quel.
          </p>
        </section>
        <section>
          <h2>Photographies et polices</h2>
          <p>
            L’église et sa silhouette détourée proviennent des ressources
            fournies par le client. Les photographies ci-dessous sont des
            illustrations Unsplash et ne représentent pas votre communauté. Les
            droits et autorisations nécessaires devront être vérifiés avant
            publication.
          </p>
          <ul>
            <li>
              <a
                href="https://images.unsplash.com/photo-1504052434569-70ad5836ab65"
                target="_blank"
                rel="noreferrer"
              >
                Bible : photographie Unsplash, identifiant
                photo-1504052434569-70ad5836ab65
              </a>
            </li>
            <li>
              <a
                href="https://images.unsplash.com/photo-1511632765486-a01980e01a18"
                target="_blank"
                rel="noreferrer"
              >
                Communauté : photographie Unsplash
              </a>
            </li>
            <li>
              <a
                href="https://images.unsplash.com/photo-1497633762265-9d179a990aa6"
                target="_blank"
                rel="noreferrer"
              >
                Livres : photographie Unsplash
              </a>
            </li>
            <li>
              <a
                href="https://images.unsplash.com/photo-1472396961693-142e6e269027"
                target="_blank"
                rel="noreferrer"
              >
                Nature : photographie Unsplash
              </a>
            </li>
            <li>
              <a
                href="https://images.unsplash.com/photo-1529156069898-49953e39b3ac"
                target="_blank"
                rel="noreferrer"
              >
                Amitié : photographie illustrative Unsplash
              </a>
            </li>
            <li>
              <a
                href="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
                target="_blank"
                rel="noreferrer"
              >
                Partage : photographie illustrative Unsplash
              </a>
            </li>
          </ul>
          <p>
            Aucune image Vatican Media de la maquette n’est utilisée dans ce
            site. Les sources du Vatican ont inspiré l’organisation éditoriale,
            sans affiliation revendiquée.
          </p>
          <p>
            Cormorant Garamond et Inter sont auto-hébergées sous licence SIL
            Open Font License. Les licences sont incluses dans le dossier
            public/fonts des sources.
          </p>
        </section>
        <section>
          <h2>Vie privée</h2>
          <p>
            Pas de statistiques d’audience, de traceur tiers ou de formulaire
            d’envoi dans ce prototype. La réduction des animations suit les
            préférences système de votre appareil. Aucun réglage d’animation
            n’est enregistré par cette version ni envoyé à un serveur.
          </p>
          <p>
            Les recherches portent uniquement sur les données locales du site.
            Le terme recherché est visible dans l’URL de votre navigateur. Les
            liens externes ouvrent les sites officiels, soumis à leurs propres
            politiques.
          </p>
        </section>
        <section>
          <h2>Accessibilité et mouvement</h2>
          <p>
            Le site propose une navigation clavier, des commandes explicites
            pour les carrousels et une visionneuse refermable avec Échap. Le
            réglage système de réduction des animations est respecté, y compris
            pour les photographies en perspective de la page Événements. Le
            ruban devient statique lorsque cette préférence est activée.
          </p>
        </section>
      </div>
    </div>
  );
}
