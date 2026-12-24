# Lexique des éléments utilisés dans le code

### 1. JavaScript (JS) : Mots-clés et structures

* `const`
Sens : Constante.
Utilité : Déclare une variable dont la valeur ne pourra plus être réassignée par la suite. Utilisé pour les éléments fixes (comme les éléments du DOM récupérés par `getElementById` ou les configurations de base).


* `let`
Sens : Variable modifiable.
Utilité : Déclare une variable dont la valeur est appelée à changer au cours de l'exécution du programme (ex: l'argent du joueur, le nombre de clics, l'état d'une partie).


* `function`
Sens : Fonction.
Utilité : Permet de regrouper un bloc de code réutilisable pour effectuer une tâche précise (ex: calculer un gain, formater un nombre).


* `return`
Sens : Retourner (un résultat).
Utilité : Termine l'exécution d'une fonction et renvoie une valeur spécifique à l'endroit où elle a été appelée.


* `if / else`
Sens : Si / Sinon.
Utilité : Permet d'exécuter certaines portions de code conditionnellement (ex: vérifier si le joueur a assez d'argent pour acheter une amélioration).


* `forEach`
Sens : Pour chaque.
Utilité : Une méthode de boucle qui permet de parcourir chaque élément d'un tableau (par exemple, pour vérifier tous les succès un par un).


* `filter`
Sens : Filtrer.
Utilité : Crée un nouveau tableau contenant uniquement les éléments qui respectent une condition précise (ex: compter combien de succès ont le statut `debloque: true`).


* `addEventListener`
Sens : Écouteur d'événements.
Utilité : Permet d'attendre qu'une action de l'utilisateur se produise sur un élément (comme un clic sur un bouton ou une touche du clavier) pour déclencher une fonction.


* `setInterval` / `setTimeout`
Sens : Intervalle de temps / Chronomètre différé.
Utilité : `setInterval` répète une action à intervalles réguliers (ex: le revenu passif par seconde ou l'horloge). `setTimeout` exécute une action unique après un délai précis (ex: la fin de l'animation de la pièce au casino).


* `try / catch`
Sens : Essayer / Attraper (les erreurs).
Utilité : Permet de sécuriser du code potentiellement bloquant, comme l'accès au stockage local du navigateur (`localStorage`), en évitant que le script ne plante en cas de blocage.



---

### 2. HTML : Balises et structure

* `<!DOCTYPE html>`
Utilité : Indique au navigateur qu'il s'agit d'un document HTML5 moderne.


* `<main>`
Utilité : Conteneur principal qui regroupe le contenu central et significatif de la page.


* `<header>`
Utilité : En-tête de la page, utilisé ici pour le titre, la description et l'affichage global des couronnes.


* `<nav>`
Utilité : Zone de navigation (contient ici les boutons permettant de changer d'onglet).


* `<section>`
Utilité : Divise la page en blocs thématiques logiques (le clicker, la boutique, le casino, le classement, etc.).


* `<button>`
Utilité : Élément interactif cliquable pour lancer des actions (cliquer, acheter, lancer un mini-jeu).


* `<input>`
Utilité : Champ de saisie permettant à l'utilisateur d'écrire du texte (pseudo) ou de rentrer un nombre (montant du pari au casino).



---

### 3. CSS : Propriétés et sélecteurs

* `:root`
Utilité : Pseudo-classe définissant des variables globales (couleurs, rayons de bordure, polices) réutilisables partout dans la feuille de style.


* `display: flex` / `display: grid`
Utilité : Modèles de mise en page puissants pour aligner, espacer et organiser facilement les éléments en lignes, colonnes ou grilles.


* `clamp()`
Utilité : Fonction mathématique CSS permettant d'ajuster dynamiquement une taille de police ou un espacement selon la taille de l'écran (responsive fluide).


* `@keyframes`
Utilité : Permet de créer des animations personnalisées image par image (comme la rotation de la pièce de monnaie ou l'apparition des couronnes).


* `transition`
Utilité : Adoucit les changements d'état visuels (ex: survol d'un bouton ou changement de couleur).


* `@media (max-width: 980px)`
Utilité : Une règle adaptative (Media Query) qui modifie l'affichage de la page pour qu'elle s'adapte parfaitement aux écrans plus étroits (tablettes, smartphones).

---

### 4. JavaScript : compléments (langage)

| Terme | Explication | Utilité dans le jeu |
|---|---|---|
| `=>` | Fonction fléchée, écriture courte | Actions des boutons et calculs sur les listes |
| `{ }` / `[ ]` | Objet (clés et valeurs) / tableau (liste) | Créatures, talents, artefacts |
| `...` | Décomposition (spread) | Fusionner les trois listes de succès |
| Gabarit `` `${x}` `` | Texte contenant des variables | Messages et HTML généré |
| `? :` | Condition en une ligne (ternaire) | Choisir un texte ou une classe |
| `?.` | Accès sécurisé si la valeur est absente | `creaturesPC[0]?.uid` |
| `&&`, `\\|\\|`, `!` | Et, ou, non | Vérifier les conditions, valeurs par défaut |
| `++`, `+=`, `-=` | Augmenter ou diminuer une variable | Argent, doublons, clics |
| `for` / `for...of` | Boucles | Tirages du gacha et des raretés |
| `void` | Évalue sans garder le résultat | Relancer une animation avec `offsetWidth` |

---

### 5. JavaScript : méthodes et objets intégrés

| Terme | Explication | Utilité dans le jeu |
|---|---|---|
| `map` | Transforme chaque élément d'un tableau | Calculer les stats de l'équipe |
| `find` | Premier élément qui correspond | Retrouver une créature ou un artefact |
| `every` | Vrai si tous respectent la condition | Vérifier un set complet |
| `reduce` | Réduit un tableau à une valeur | Puissance de l'équipe |
| `includes` | Contient la valeur ? | Monstre déjà dans l'équipe |
| `push` | Ajoute à la fin | Nouveaux monstres et artefacts |
| `sort` / `slice` / `join` | Trier / extraire / assembler en texte | Classement et fiche créature |
| `Object.values` / `Object.fromEntries` | Liste des valeurs / construit un objet | Modes, équipement, talents |
| `Math.random` | Nombre aléatoire entre 0 et 1 | Gacha, casino, marché, cibles |
| `Math.floor` / `ceil` / `round` | Arrondir en bas / en haut / au plus proche | Prix, temps, stats |
| `Math.max` / `min` / `pow` / `log2` | Maximum / minimum / puissance / logarithme | Limites et formules |
| `Number` / `parseInt` / `isNaN` | Convertir et vérifier un nombre | Saisie de la mise et de l'étage |
| `toFixed` / `toLocaleString` | Décimales / format du pays | Affichage à la française |
| `toString` / `padStart` | Convertir en texte / compléter avec des zéros | Minuteur mm:ss |
| `trim` / `toLowerCase` / `toUpperCase` | Retirer les espaces / changer la casse | Pseudo, touches, pile ou face |
| `Date.now` | Heure actuelle en millisecondes | Délai du donjon |
| `clearTimeout` / `clearInterval` | Annule un minuteur | Toast et Aim Lab |
| `localStorage` (`getItem`, `setItem`, `removeItem`) | Stockage conservé dans le navigateur | Classement |
| `JSON.parse` / `JSON.stringify` | Texte vers objet / objet vers texte | Sauvegarde du classement |

---

### 6. JavaScript : manipuler la page (DOM)

| Terme | Explication | Utilité dans le jeu |
|---|---|---|
| DOM | Représentation de la page que le JS peut modifier | Base de tout l'affichage |
| `document.getElementById` | Trouve un élément par son id | Compteurs et boutons |
| `querySelector` / `querySelectorAll` | Trouve par sélecteur CSS (un / tous) | Onglets, cibles |
| `createElement` / `appendChild` / `append` | Crée et insère des éléments | Cartes et listes |
| `remove` | Supprime un élément | Cibles, voile de verrou |
| `textContent` / `innerHTML` | Texte seul / contenu HTML | Mettre à jour l'écran |
| `classList` (`add`, `remove`, `toggle`) / `className` | Gérer les classes CSS | Afficher, masquer, activer |
| `style` / `setProperty` | Modifier un style | Position des cibles, couleur des couronnes |
| `getAttribute` | Lit un attribut HTML | `data-cible` |
| `disabled` / `value` / `selected` | État ou valeur d'un champ | Boutons grisés, saisies |
| `clientWidth` / `offsetWidth` | Largeur d'un élément | Placement des cibles, animations |
| `activeElement` | Élément en cours de saisie | Ignorer le code Konami |
| `window`, événements `click`, `change`, `keydown` | Fenêtre et actions de l'utilisateur | Interactions |

---

### 7. HTML : compléments

| Terme | Explication | Utilité dans le jeu |
|---|---|---|
| `<html lang>` / `<head>` / `<body>` | Racine et langue / réglages / contenu visible | Structure de base |
| `<meta>` / `<title>` / `<link>` / `<script>` | Réglages, titre, fichiers liés | Encodage, mobile, CSS, polices, JS |
| `<div>` / `<span>` | Conteneur en bloc / en ligne | Organiser et cibler |
| `<aside>` | Contenu à côté du principal | Boutons latéraux |
| `<h1>`, `<h2>`, `<h3>` / `<p>` | Titres par niveau / paragraphe | Hiérarchie des textes |
| `<strong>` / `<small>` / `<br>` | Important / petit / retour à la ligne | Mise en valeur |
| `<label>` | Étiquette d'un champ (`for`) | Accessibilité |
| `<select>` / `<option>` | Liste déroulante | Choisir le monstre |
| `<ul>` / `<ol>` / `<li>` | Liste / liste numérotée / élément | Succès, classement |
| `<svg>`, `<path>`, `<rect>` | Dessin vectoriel | Cadenas et couronnes |
| `id` / `class` | Identifiant unique / groupe de style | Liens avec CSS et JS |
| `data-cible`, `data-mode`, `data-mode-tab` | Attributs personnalisés | Navigation et verrous |
| `aria-label`, `aria-hidden`, `aria-live`, `role` | Accessibilité | Lecteurs d'écran |
| `type`, `min`, `max`, `value`, `maxlength`, `placeholder`, `autocomplete`, `disabled` | Réglages des champs et boutons | Contrôler la saisie |
| `&amp;` / `<!-- -->` | Le caractère & / commentaire | Texte et documentation |

---

### 8. CSS : sélecteurs

| Terme | Explication | Utilité dans le jeu |
|---|---|---|
| `.nom` / `#nom` / `balise` | Par classe / par id / par élément | Cibler les éléments |
| `*` | Tous les éléments | Réinitialisation |
| `A B` / `A > B` / `A.b` | Descendant / enfant direct / les deux à la fois | Thèmes et états |
| `:hover` / `:active` / `:disabled` / `:not()` | Survol / clic / désactivé / exclusion | États des boutons |
| `::before` / `::after` | Pseudo-éléments | Étoile d'invocation |
| `var()` et `--nom` | Variables CSS | Couleurs communes |
| `!important` | Priorité forcée | Classe `.cache` |

---

### 9. CSS : propriétés et fonctions

| Terme | Explication | Utilité dans le jeu |
|---|---|---|
| `box-sizing` | Mode de calcul des tailles | Éviter les débordements |
| `margin` / `padding` / `gap` | Espace extérieur / intérieur / entre éléments | Aérer |
| `width`, `height`, `min-*`, `max-*` | Dimensions | Tailles et limites |
| `position`, `top`, `left`, `right`, `inset`, `z-index` | Placement et superposition | Rails, toast, verrous |
| `justify-content`, `align-items`, `flex-wrap`, `flex`, `justify-items`, `align-content` | Alignement flex et grid | Mise en page |
| `grid-template-columns`, `repeat()`, `minmax()`, `auto-fit`, `auto-fill`, `fr` | Colonnes de grille adaptatives | Talents, PC, artefacts |
| `color`, `background`, `opacity` | Couleurs, fond, transparence | Apparence |
| `linear-`, `radial-`, `conic-`, `repeating-linear-gradient()` | Dégradés | Or, halos, chaînes |
| `rgba()` / `#hex` | Écritures de couleur | Palette |
| `border`, `border-radius` | Bordure et arrondi | Cartes et pastilles |
| `box-shadow` / `filter` (`blur`, `brightness`, `drop-shadow`) | Ombres et effets | Halos, verrouillage |
| `font`, `font-family`, `font-size`, `font-weight`, `line-height`, `letter-spacing` | Typographie | Lisibilité et style |
| `text-align`, `text-transform`, `white-space` | Alignement, majuscules, retours à la ligne | Titre, journal |
| `font-variant-numeric` | Forme des chiffres | Compteurs stables |
| `background-clip: text` | Fond découpé par le texte | Titre doré |
| `transform` (`translate`, `scale`, `rotate`, `rotateY`) | Déplacer, agrandir, tourner | Animations |
| `animation` / `cubic-bezier()` | Lance une animation / règle sa vitesse | Gacha, pièces |
| `display: none`, `block`, `inline-flex` | Mode d'affichage | Masquer ou montrer |
| `overflow`, `pointer-events`, `cursor`, `content` | Débordement, clics, curseur, contenu ajouté | Effets et ergonomie |
| `px`, `rem`, `%`, `vw`, `vh`, `ch`, `s` | Unités de taille et de temps | Dimensions et durées |
