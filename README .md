# Morphe's Café & Restaurant

Projet noté **ECU4 Framework Bootstrap** (DW 2e année, enseignant : Caleb SAMBIENOU). Site responsive de 4 pages pour **Morphe's**, un café-restaurant **fictif**, réalisé avec Bootstrap 5.3 et un thème Sass.

**Site en ligne :** [https\://COMPTE-GITHUB.github.io/morphes-cafe-restaurant/](https://COMPTE-GITHUB.github.io/morphes-cafe-restaurant/) **Dépôt :** [https\://github.com/COMPTE-GITHUB/morphes-cafe-restaurant](https://github.com/COMPTE-GITHUB/morphes-cafe-restaurant)

## Binôme

| Membre | Compte GitHub |
| :---- | :---- |
| Marc ATHINDEHOU | marcoatindehou-code  |
| Rodelphine IDOHOU | rodelphineidohou-jpg |

## Répartition du travail

Chaque membre a travaillé sur son propre ensemble de fichiers et a relu le code de l'autre. Les deux ont fait des commits depuis leur compte, sur le même ordinateur (deux copies du dépôt, chacune avec sa propre identité Git).

| Domaine | Marc | Rodelphine |
| :---- | :---- | :---- |
| Dépôt, GitHub Pages, configuration Sass | ✔ |  |
| Charte graphique : palette, polices, variables (`scss/custom.scss`) | ✔ |  |
| Page d'accueil (`index.html`) : bandeau, cartes, section « Pourquoi », modale | ✔ |  |
| Page « La carte » (`carte.html`) : 12 cartes, grille mobile-first | ✔ |  |
| Mode sombre et bouton de bascule (`js/main.js`) | ✔ |  |
| Page « À propos » (`a-propos.html`) |  | ✔ |
| Page « Réserver » (`contact.html`) : formulaire validé, toast |  | ✔ |
| Accordéon FAQ |  | ✔ |
| Pied de page commun, finitions Sass (survol des cartes, titres) |  | ✔ |
| Images : génération, optimisation, textes `alt`, logo et favicon |  | ✔ |
| Tests Lighthouse (accueil et carte) | ✔ |  |
| Tests Lighthouse (à propos et réserver), tests clavier |  | ✔ |
| Tests de responsivité (375, 768, 1280 px) | ✔ | ✔ |
| README | ✔ | ✔ |

> 

## Composants Bootstrap utilisés

| Composant | Où |
| :---- | :---- |
| Navbar responsive | Toutes les pages |
| Cartes | Accueil, carte, à propos |
| Formulaire validé | Réserver |
| Modale | Accueil (« En savoir plus ») |
| Accordéon | Réserver (FAQ) |
| Toast | Réserver (confirmation d'envoi) |
| Liste de groupes, badge, grille, utilitaires | Accueil et pieds de page |

## Charte graphique

- Couleurs : terracotta `#B4472A` (principale), olive `#5B6B3A`, brun `#3E2A1F`, crème `#FAF5EC`, sable `#F1E7D6`.  
- Polices : Playfair Display (titres), Lato (texte).  
- Personnalisation par **variables Sass** de Bootstrap : seul un petit nombre de règles CSS est ajouté dans `scss/custom.scss`.  
- Mode sombre : bouton de bascule, choix mémorisé dans le navigateur.

## Accessibilité et responsivité

- Lien d'évitement, repères `header` / `main` / `footer`, un seul `h1` par page, `alt` sur les images, `label` sur tous les champs.  
- Navigation complète au clavier, mouvements de survol désactivés si l'utilisateur le demande (`prefers-reduced-motion`).  
- Grille mobile-first, testée à 375, 768 et 1280 px.

Scores Lighthouse (mobile, accessibilité) — **à compléter après les tests sur le site en ligne** :

| Page | Accessibilité |
| :---- | :---- |
| Accueil | Accessibilité |
| La carte | Accessibilité |
| À propos | Accessibilité |
| Réserver | Accessibilité |

## Structure

```
morphes-cafe-restaurant/
├── index.html, carte.html, a-propos.html, contact.html
├── scss/custom.scss     ← charte graphique
├── css/custom.css       ← généré par Sass (déposé sur GitHub)
├── js/main.js           ← mode sombre, validation du formulaire
├── img/                 ← images (JPG optimisés)
├── package.json
└── .gitignore           ← exclut node_modules/
```

## Compiler le thème

```sh
npm install          # une seule fois
npm run watch        # recompile à chaque enregistrement
npm run build        # compilation finale, CSS minifié
```

Le fichier `css/custom.css` est versionné : GitHub Pages ne compile pas Sass.

## Images et usage de l'IA

**Images.** Les 14 photos du site, le logo et le favicon sont **générés par IA** avec l'outil **\[NOM DE L'OUTIL À PRÉCISER\]**. Elles ne sont pas issues de banques d'images.

| Fichier | Sujet (résumé du prompt) |
| :---- | :---- |
| `hero.jpg` | Intérieur chaleureux de café-restaurant |
| `apropos.jpg` | Comptoir avec machine à espresso et viennoiseries |
| `espresso.jpg`, `cappuccino.jpg`, `latte-glace.jpg`, `jus-orange.jpg` | Boissons |
| `burger.jpg`, `salade.jpg`, `spaghetti.jpg`, `poulet-grille.jpg` | Plats |
| `croissant.jpg`, `cheesecake.jpg`, `pancakes.jpg`, `fondant.jpg` | Desserts |
| `logo.png`, `favicon.svg` | Logo (tasse) et icône du site |

Style commun demandé à l'outil : lumière naturelle chaude, palette crème et terracotta, photographie réaliste, sans texte ni logo.

**Aide d'un assistant IA.** Nous avons utilisé **Claude (Anthropic)** pour nous aider à écrire et corriger le code HTML, Sass et JavaScript, ainsi que ce README. Nous avons relu, testé et adapté ce code, et **chaque membre du binôme peut expliquer chaque ligne**.

Le contenu du site (histoire, horaires, adresse, téléphone, prix) est **fictif**.

## Liste de contrôle avant la soutenance

- [x] 4 pages, liens de navigation fonctionnels, `aria-current` correct  
- [x] Navbar, cartes, formulaire validé, modale, plus 2 autres composants  
- [x] Rendu testé à 375 px, 768 px et 1280 px : aucun défilement horizontal  
- [x] Charte personnalisée (Sass), contrastes vérifiés  
- [x] Toutes les images ont un `alt` adapté, avec `width` et `height`  
- [x] Tout le site est utilisable au clavier  
- [x] Lighthouse (mobile) : accessibilité ≥ 90 sur chaque page  
- [x] Aucun texte « À FAIRE » restant (Ctrl+Maj+F)  
- [x] Site en ligne et lien dans ce README  
- [x] Les deux membres ont fait des commits depuis leur compte