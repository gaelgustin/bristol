# Bristol

Trois fiches courtes par jour, un quiz après chacune, puis c’est fini.
Une app à installer sur le téléphone à la place d’Instagram ou YouTube.

- Pas de serveur : GitHub Pages sert les fichiers, l’app lit les fiches Markdown de `fiches/`.
- La progression (série, réponses, révisions) reste dans le navigateur du téléphone.
- Hors ligne : les fiches déjà ouvertes restent lisibles sans réseau.

## Installer sur Android

1. Ouvrir l’adresse GitHub Pages du dépôt dans Chrome.
2. Menu ⋮ → **Installer l’application**.
3. Mettre l’icône à la place d’Instagram sur l’écran d’accueil.

## Ajouter ou corriger une fiche

Créer ou modifier un fichier dans `fiches/`, puis pousser sur `main`.
La publication vérifie toutes les fiches : si l’une est mal formée, rien n’est publié et l’erreur s’affiche dans l’onglet Actions.

Nom du fichier : `<code thème>-<numéro>-<id>.md`, par exemple `mus-002-swing.md`.

Le guide de rédaction (ton, longueur, quiz, dessins, exactitude) est dans [`docs/rediger-une-fiche.md`](docs/rediger-une-fiche.md). Les dessins et la longueur des cartes se vérifient avec :

```bash
python3 -I scripts/check_fiches.py fiches/*-[0-9]*.md
```

Vérifier en local, puis ouvrir http://localhost:8642 :

```bash
npm run serve
```

### Format d’une fiche

```markdown
---
id: swing
theme: musique
num: 2
titre: Le swing, ou l’art d’être un peu en retard
accroche: Une phrase qui donne envie, affichée sur la carte de la fiche.
---

## Phrase-titre de la carte 1, qui dit l’idée à elle seule.

<svg viewBox="0 0 360 120">…</svg>

Une ou deux phrases, environ 35 mots. **Surligné** pour l’essentiel.

## Phrase-titre de la carte 2.

…

# Quiz

? Une question à choix multiple {devine}
- [x] La bonne réponse
- [ ] Une mauvaise réponse
> L’explication affichée après la réponse.

? Une affirmation à juger.
= faux
> Explication.

? Une estimation.
~ 66 min=50 max=80 pas=1 tol=2 unité=%
> Explication.

? Remets dans l’ordre.
1. Premier
2. Deuxième
3. Troisième
> Explication.
```

- **Thèmes** : musique, cerveau, histoire, tech, nature, psycho, langue, belgique, maison, enfants, sciences, culture.
- **`{devine}`** : cette question est posée avant la lecture, sans note, puis de nouveau dans le quiz. Uniquement pour un choix multiple ou un vrai/faux.
- **Dessin** : une ligne `<svg …>` dans une carte, juste sous la phrase-titre. Uniquement des classes, jamais de couleur écrite en dur, pour suivre le thème clair ou sombre :
  - remplissage : `ink` (encre), `acc` (bleu), `soft` (gris clair), `paper` (fond de carte), `f1` à `f6` (rose, bleu ciel, vert, ambre, rouge, jaune) ;
  - trait : `st` (encre), `sta` (bleu), `ln` (ligne discrète), `s1` à `s6` (mêmes couleurs que `f1` à `f6`) ;
  - texte : `lbl` (petit, gris), `lbl acc`, `lbl ink`, `mono` (gros chiffres), `mono acc`.
- **Audio** : le bouton « Écouter » lit les cartes avec la voix du téléphone. `audio: non` dans l’en-tête le masque.
- **Parcours de langue** : une fiche avec `langue: nl` ou `langue: en` dans l’en-tête est une étape de parcours (thèmes `neerlandais` et `anglais`, fichiers `ned-…` et `eng-…`). Les étapes se suivent dans l’ordre de `num` ; la dose du jour en contient une (deux dans la dose de 5). Le dessin y est facultatif.
  - Tout ce qui est écrit entre accents graves, comme `` `tot straks` ``, est dans la langue apprise : on le touche pour l’entendre, et « Écouter » le lit avec la voix de cette langue.
  - Deux types de questions en plus : la réponse à écrire (`: réponse | autre réponse acceptée`) et les paires à associer (au moins trois lignes `* gauche = droite`).
- **`fiches/a-venir.md`** : la liste des sujets proposés, une ligne `- Titre | Thème`.

### Règles d’écriture

Tirées d’études sur la lecture à l’écran et la mémorisation :

1. Une question à deviner avant de lire (`{devine}`).
2. Une idée par carte, la phrase-titre en premier.
3. Environ 35 mots par carte, sans digression.
4. Un dessin par carte.
