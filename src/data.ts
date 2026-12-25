export const site = {
  name: "Pastorale",
  placeholder: true,
  description:
    "Une communauté pour écouter la Parole, grandir ensemble et porter l’espérance au cœur du monde.",
};
export const authors = [
  {
    id: "jean",
    name: "Père Jean",
    initials: "J",
    role: "Parole & vie spirituelle",
    bio: "Dans cette démonstration, le père Jean accompagne la lecture de la Bible et la prière au quotidien. Ce profil doit être remplacé par une biographie validée.",
    placeholder: true,
  },
  {
    id: "paul",
    name: "Père Paul",
    initials: "P",
    role: "Fraternité & engagement",
    bio: "Ce profil de démonstration présente un accompagnateur des initiatives fraternelles et de la vie communautaire. Nom et biographie à valider.",
    placeholder: true,
  },
  {
    id: "andre",
    name: "Père André",
    initials: "A",
    role: "Formation & transmission",
    bio: "Ce profil de démonstration accompagne les parcours de formation et les questions de foi. Nom et biographie à valider.",
    placeholder: true,
  },
];
export const articles = [
  {
    id: "une-parole-pour-la-route",
    title: "Une Parole pour la route.",
    category: "Méditation",
    format: "Texte",
    author: "jean",
    date: "2026-11-01",
    read: "5 min",
    image: "bible",
    excerpt:
      "Et si nous laissions une parole de l’Évangile habiter nos journées ? Une invitation à écouter, à ralentir et à faire un premier pas.",
    refs: ["evangelii-gaudium", "bible"],
    album: "ecouter",
    placeholder: true,
  },
  {
    id: "la-fraternite-se-cultive",
    title: "La fraternité se cultive.",
    category: "Vie de communauté",
    format: "Vidéo",
    author: "paul",
    date: "2026-10-25",
    read: "4 min",
    image: "communaute",
    excerpt:
      "Elle commence par un visage, un prénom, une porte que l’on ouvre. Quelques pistes pour prendre soin des liens qui nous unissent.",
    refs: ["fratelli-tutti"],
    album: "ensemble",
    placeholder: true,
  },
  {
    id: "apprendre-a-faire-silence",
    title: "Apprendre à faire silence.",
    category: "Spiritualité",
    format: "Audio",
    author: "andre",
    date: "2026-10-18",
    read: "6 min",
    image: "nature",
    excerpt:
      "Le silence n’est pas une absence. C’est un espace à ouvrir pour accueillir la présence de Dieu et retrouver ce qui compte.",
    refs: ["bible"],
    album: "chemins",
    placeholder: true,
  },
  {
    id: "transmettre-la-joie",
    title: "Transmettre la joie de croire.",
    category: "Formation",
    format: "Texte",
    author: "andre",
    date: "2026-10-10",
    read: "7 min",
    image: "livres",
    excerpt:
      "La foi se transmet aussi par nos gestes, nos questions et la place que nous faisons à ceux qui cherchent.",
    refs: ["evangelii-gaudium"],
    album: "ecouter",
    placeholder: true,
  },
  {
    id: "accueillir-sans-condition",
    title: "Une place pour chacun.",
    category: "Vie de communauté",
    format: "Texte",
    author: "paul",
    date: "2026-09-27",
    read: "4 min",
    image: "communaute",
    excerpt:
      "Accueillir, c’est consentir à être transformé par la rencontre. Une réflexion pour bâtir une communauté vraiment ouverte.",
    refs: ["fratelli-tutti"],
    album: "ensemble",
    placeholder: true,
  },
  {
    id: "prier-avec-les-psaumes",
    title: "Prier avec les psaumes.",
    category: "Méditation",
    format: "Texte",
    author: "jean",
    date: "2026-09-13",
    read: "5 min",
    image: "bible",
    excerpt:
      "Des mots anciens pour nos joies, nos attentes et nos fragilités d’aujourd’hui. Entrer simplement dans la prière des psaumes.",
    refs: ["bible"],
    album: "ecouter",
    placeholder: true,
  },
];
export const references = [
  {
    id: "evangelii-gaudium",
    title: "Evangelii gaudium",
    subtitle: "La joie de l’Évangile",
    author: "Pape François",
    year: "2013",
    type: "Exhortation",
    cover: "EG",
    origin: "article",
    source:
      "https://www.vatican.va/content/francesco/fr/apost_exhortations/documents/papa-francesco_esortazione-ap_20131124_evangelii-gaudium.html",
    description:
      "Exhortation apostolique sur l’annonce de l’Évangile dans le monde d’aujourd’hui. Une ressource pour réfléchir à une pastorale de la rencontre et de la joie.",
  },
  {
    id: "fratelli-tutti",
    title: "Fratelli tutti",
    subtitle: "Sur la fraternité et l’amitié sociale",
    author: "Pape François",
    year: "2020",
    type: "Encyclique",
    cover: "FT",
    origin: "article",
    source:
      "https://www.vatican.va/content/francesco/fr/encyclicals/documents/papa-francesco_20201003_enciclica-fratelli-tutti.html",
    description:
      "Une invitation à penser la fraternité comme une responsabilité partagée, ouverte à chaque personne et attentive aux plus fragiles.",
  },
  {
    id: "bible",
    title: "La Bible",
    subtitle: "Traduction liturgique",
    author: "AELF",
    year: "",
    type: "Écriture",
    cover: "B",
    origin: "article",
    source: "https://www.aelf.org/bible",
    description:
      "La traduction liturgique de la Bible proposée par l’Association épiscopale liturgique pour les pays francophones. Lire les textes dans leur contexte et prolonger la méditation.",
  },
  {
    id: "catechisme",
    title: "Catéchisme de l’Église catholique",
    subtitle: "Un repère pour approfondir la foi",
    author: "Église catholique",
    year: "1992",
    type: "Catéchisme",
    cover: "CEC",
    origin: "direct",
    source: "https://www.vatican.va/archive/FRA0013/_INDEX.HTM",
    description:
      "Un exposé de la foi catholique organisé autour du Credo, de la liturgie, de la vie chrétienne et de la prière.",
  },
];
export const events = [
  {
    id: "journee-fraternelle",
    title: "Se retrouver. Tout simplement.",
    category: "Rencontre",
    date: "2026-11-22",
    day: "22",
    month: "NOV",
    time: "09:00",
    location: "Lieu à confirmer",
    image: "communaute",
    description:
      "Un temps pour faire connaissance, partager un repas et imaginer ensemble les prochains pas de notre communauté.",
    program: [
      ["09:00", "Accueil et temps de prière"],
      ["10:00", "Rencontres et échanges"],
      ["12:00", "Repas partagé"],
      ["14:00", "Ateliers fraternels"],
    ],
    placeholder: true,
  },
  {
    id: "retraite-avent",
    title: "Ouvrir un chemin à l’espérance.",
    category: "Retraite",
    date: "2026-12-05",
    day: "05",
    month: "DÉC",
    time: "08:30",
    location: "Lieu à confirmer",
    image: "nature",
    description:
      "Une journée de retrait pour préparer son cœur à Noël, entre silence, méditation de la Parole et accompagnement.",
    program: [
      ["08:30", "Accueil"],
      ["09:00", "Enseignement et méditation"],
      ["11:00", "Temps de silence"],
      ["15:00", "Prière de conclusion"],
    ],
    placeholder: true,
  },
  {
    id: "veillee-noel",
    title: "Une lumière dans la nuit.",
    category: "Célébration",
    date: "2026-12-24",
    day: "24",
    month: "DÉC",
    time: "20:00",
    location: "Église, lieu à confirmer",
    image: "bible",
    description:
      "Entrer ensemble dans la joie de Noël. Une veillée de chants, de lectures et de prière ouverte à chacun.",
    program: [
      ["20:00", "Accueil musical"],
      ["20:30", "Lectures et chants"],
      ["21:30", "Temps fraternel"],
    ],
    placeholder: true,
  },
  {
    id: "marche-creation",
    title: "Marcher, contempler, rendre grâce.",
    category: "Rencontre",
    date: "2027-01-16",
    day: "16",
    month: "JAN",
    time: "07:30",
    location: "Parcours à confirmer",
    image: "nature",
    description:
      "Une marche accessible pour retrouver le goût de la contemplation et partager un temps de fraternité en plein air.",
    program: [
      ["07:30", "Rassemblement"],
      ["08:00", "Départ de la marche"],
      ["11:00", "Prière et partage"],
    ],
    placeholder: true,
  },
];
export const trainings = [
  {
    id: "entrer-dans-la-bible",
    title: "Ouvrir la Bible. Se laisser rejoindre.",
    short: "Entrer dans la Bible",
    level: "Découverte",
    sessions: "4 rencontres",
    image: "bible",
    author: "jean",
    description:
      "Apprendre à se repérer dans la Bible et à lire un passage de l’Évangile en groupe, sans connaissances préalables.",
    objectives: [
      "Se repérer dans les livres bibliques",
      "Lire un texte dans son contexte",
      "Relier la Parole à la vie quotidienne",
    ],
    program: [
      "Une bibliothèque, une histoire",
      "Rencontrer les Évangiles",
      "Lire, écouter et partager",
      "Construire une habitude de lecture",
    ],
    refs: ["bible"],
    placeholder: true,
  },
  {
    id: "servir-la-communaute",
    title: "Le service, une manière d’aimer.",
    short: "Servir la communauté",
    level: "Approfondissement",
    sessions: "3 rencontres",
    image: "communaute",
    author: "paul",
    description:
      "Un parcours pour les personnes engagées ou désireuses de s’engager, attentif à l’écoute, à la coopération et au soin des plus fragiles.",
    objectives: [
      "Discerner sa place dans la communauté",
      "Pratiquer une écoute attentive",
      "Construire une action collective",
    ],
    program: [
      "Écouter avant d’agir",
      "Servir ensemble",
      "Relire son engagement",
    ],
    refs: ["fratelli-tutti"],
    placeholder: true,
  },
  {
    id: "accompagner-la-priere",
    title: "Faire place à l’essentiel.",
    short: "Accompagner la prière",
    level: "Découverte",
    sessions: "5 rencontres",
    image: "nature",
    author: "andre",
    description:
      "Découvrir différentes manières de prier et apprendre à préparer un temps simple de prière communautaire.",
    objectives: [
      "Découvrir les formes de prière",
      "Préparer un temps communautaire",
      "Respecter le rythme de chacun",
    ],
    program: [
      "Entrer dans le silence",
      "Prier avec un psaume",
      "Méditer l’Évangile",
      "Préparer un temps commun",
      "Relire le chemin parcouru",
    ],
    refs: ["bible", "catechisme"],
    placeholder: true,
  },
];
export const albums = [
  {
    id: "ensemble",
    title: "La joie d’être ensemble.",
    image: "communaute",
    category: "Fraternité",
    photos: ["communaute", "eglise-originale", "bible"],
    description:
      "Sélection illustrative pour la vie fraternelle. Ces photographies ne représentent pas les activités réelles de la pastorale.",
    placeholder: true,
  },
  {
    id: "ecouter",
    title: "Au fil de la Parole.",
    image: "bible",
    category: "Vie spirituelle",
    photos: ["bible", "livres", "eglise-originale"],
    description:
      "Des images pour accompagner l’écoute et la méditation. Album illustratif de démonstration.",
    placeholder: true,
  },
  {
    id: "chemins",
    title: "Chemins de contemplation.",
    image: "nature",
    category: "Contemplation",
    photos: ["nature", "communaute", "eglise-originale"],
    description:
      "Une sélection de paysages pour évoquer la contemplation. Album illustratif, non reportage de la communauté.",
    placeholder: true,
  },
];
export function frenchDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
