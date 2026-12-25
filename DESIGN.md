# Pastorale · Une foi vivante

## Brief
Site pastoral francophone React. Reprendre l'architecture éditoriale du Vatican, le rouge #800000 et la finesse du Figcraft client, en accentuant collage et mouvement. Conserver v01 intacte. Données locales de démonstration : pas de CMS, inscription ni envoi de message prétendument actifs.

## Trois concepts
| Territoire | Concept | Signature | Émotion | Cadre partagé | Ancrage | O/F/Faisabilité/Portabilité |
|---|---|---|---|---|---|---|
| Communauté | L'assemblée : des fragments différents forment une Église | Collage recomposé par le défilement | Accueil vivant | Église détourée et grands mots décalés | Église réelle fournie + demande explicite de collage | 4/5/5/1 |
| Matière | Le livre ouvert : des pages et des annotations révèlent les ressources | Transitions en pages | Recueillement | Bibliothèque typographique | Articles de pères et bibliographie | 3/4/5/3 |
| Architecture | Le seuil : traverser des arches vers chaque parcours | Masques architecturaux | Invitation | Portail monumental | Clocher et bâtiment réels | 4/4/4/2 |

Choix : L'assemblée, la plus fidèle au collage demandé. L'architecture fournit seulement des tracés et arches secondaires.

## Concept Card
Idea: Des voix, des images et des rencontres différentes s'assemblent en une même communauté.
Metaphor: Un collage pastoral, posé sur un parvis rouge liturgique.
Signature: L'église détourée est à droite, devant un disque architectural, et les fragments inférieurs se recomposent en progressant. GSAP scrub + intro séquencée.
Emotion: Chaleur, ampleur, confiance.
Motion verb: S'assembler, puis s'ouvrir.
Screenshot: Une foi qui nous rassemble, grand serif ivoire, église réelle, fragments rouge et papier.

## System
Palette : brand #800000 ; deep #480000 ; ground #F6F1E7 ; ink #302421 ; muted #69574F ; line #CFC2B2. Papier et serif maintenus parce qu'explicitement issus du Figcraft client, pas d'un choix générique terracotta.
Typographie : Cormorant Garamond Medium/Italic en display ; Inter Regular/Bold en corps. Fichiers locaux et licences OFL fournis. Tailles fluides 48–154 px display, 16–18 px corps, 12–14 px interface.
Grille : 12 colonnes desktop, marge fluide 24–72 px ; 4 colonnes téléphone. Alignements au début du titre, du média principal et du bord droit.
Angles droits, disque architectural et sceau circulaire comme exceptions significatives.
Mouvement : power3.out et expo.inOut ; 180–350 ms feedback, 800–1200 ms entrées ; stagger 50 ms. Un seul ticker GSAP pilote Lenis. Nettoyage par gsap.context à chaque route. Commande globale pour arrêter les animations et media query prefers-reduced-motion. Pas de loader artificiel. L'état immobile au repos est intentionnel : collage stable, carrousel contrôlable, aucune oscillation décorative.

## Composition de l'accueil
```
NAV  marque             liens                   recherche
HERO [titre ivoire 7 cols] [église détourée 5 cols]
     [CTA + texte]      [disque, sceau, repères]
COLLAGE       [UNE] [bible] [points]
        [croix] [FOI VIVANTE                       ]
                      [À PARTAGER.] [barre] [étoile]
RUBAN   Parole [image] qui éclaire / liens [image] qui font grandir
ARTICLE [image 7 cols] [texte + auteur 5 cols] [commandes + durée]
MANIFESTE     texte central révélé mot à mot au scroll
RENCONTRES [titre] [grande carte gauche] [petite] [petite] → glisser pour promouvoir
APPEL   [photo plein cadre] [texte et bouton sur scrim]
FOOTER [nav autour d’une croix] [photo d’église encadrant panneau papier ENSEMBLE] [crédits]
```

Pages : Articles = index chronologique à filtres ; Article = lecture étroite + sommaire + auteur + bibliographie + album reliés ; Événements = trois affiches décalées en hero et agenda filtré ; Formations = grandes bandes horizontales numérotées ; Bibliographie = catalogue typographique avec couvertures et liens inverses ; Galerie = mosaïque et visionneuse clavier ; Pastorale = manifeste et récit asymétrique ; Pères = annuaire typographique sans faux portraits ; Contact = état honnête sans adresse inventée ; Recherche = moteur local transversal ; Mentions = provenance et confidentialité ; 404 = seuil vide.

Genericness test : pas de grille de 3 cartes SaaS, pas de dégradé blob, pas de pictos dans des carrés. Collage signé par l'église client, ampleurs contrastées, rouge plein et compositions distinctes. Les pages partagent des composants mais pas un squelette identique.

## Publication
Nom Pastorale provisoire. Tous les textes communautaires, auteurs et rendez-vous sont des exemples marqués. Aucune information de contact inventée. Illustrations Unsplash identifiées ; ne pas utiliser Vatican Media en production. URL de production inconnue : noindex et robots disallow, pas de canonique ni sitemap inventés. Ajouter ces éléments après validation du domaine et des contenus. Pas de déploiement sans accord.

## Révision v04 : décisions actuelles prioritaires
- L’ouverture hero+collage est plus courte ; l’église est réduite et le collage conserve sa grille emboîtée. Le petit libellé architectural masqué par la photo a été retiré.
- Le ruban réserve seulement une espace typographique quand la photo disparaît. Une exception contrôlée à l’animation compositée est nécessaire : six petites cases inline varient en largeur, tandis que la piste reste en transform. Synchroniser les copies sur une seule phase pour garder le raccord.
- Pas de bouton pause ni de pause au survol dans le ruban ; pas de bouton d’animations au footer. Réduction du mouvement par la préférence système, sans ancien réglage local.
- Footer conventionnel : texte d’invitation et liste de vrais liens, sans timeline.
- Événements inspirés de Westbourne : titre central sur papier, rouge liturgique, cinq photos (3 gauche / 2 droite), pas de légende superposée ni de note sous le hero. Sur téléphone, trois photos en haut et deux sous le titre.
- Perspective en deux couches : parallaxe globale lente sur le conteneur, inclinaison locale du plan photo autour de son centre. Le coin sous le pointeur recule ; aucune déformation du texte ni capture du défilement tactile. GSAP suit les valeurs courantes avec quickTo, sans verrou d’interaction.


## Révision v06 : mouvement et hero
- Fonds et contenus inchangés. Hero : titre plus grand révélé ligne par ligne, église sous les arches avec légende centrée et ligne de parvis.
- Entrées en CSS (sans flash), listes révélées à l’entrée à l’écran sans état caché préalable, aucune boucle décorative. Tout est coupé par prefers-reduced-motion.
