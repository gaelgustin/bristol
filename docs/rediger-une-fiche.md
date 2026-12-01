# Rédiger une fiche Bristol

Le guide pour quiconque écrit une fiche, humain ou IA. Le format exact et la palette des dessins sont dans `README.md`. Deux exemples : `fiches/mus-002-swing.md` et `fiches/bel-001-adolphe-sax.md` (anciens : un seul dessin ; la règle est maintenant **un dessin par carte**).

## Le lecteur

Gaël, adulte belge (Wallonie), curieux. Ingénieur DevOps, il joue dans deux groupes de musique, a trois enfants et bricole sa maison. On écrit en français, au tutoiement, avec l’apostrophe typographique ’ et les guillemets « » avec espaces. L’usage belge est bienvenu (septante, nonante). Pas de vie privée ; un clin d’œil (« en répète », « à la maison ») est permis au plus une fois par fiche.

## Une fiche

En-tête :
- `id`, `theme`, `num`. Nom du fichier : `<code>-<num sur 3 chiffres>-<id>.md`.
- `titre` : 8 mots maximum, qui intrigue.
- `accroche` : 20 mots maximum, qui crée un manque sans donner la réponse de la question `{devine}`.

Exactement **4 cartes**. Chacune :
```
## Phrase-titre qui dit l’idée à elle seule (12 mots max).

<svg …>…</svg>

25 à 40 mots. Concret : dates, lieux, personnes, chiffres. 1 à 3 passages **surlignés**.
```
Progression : carte 1 = la situation ou la surprise ; cartes 2–3 = le mécanisme ; carte 4 = la conséquence, ce qu’on peut en faire, ou une nuance. Pas de digression, pas d’anecdote qui ne sert pas l’idée.

Quiz : exactement **4 questions**.
- Au moins 3 types différents parmi : choix multiple, vrai/faux, estimation, remise en ordre.
- Une seule question `{devine}`, de type choix multiple ou vrai/faux. Sa réponse est dite clairement dans les cartes.
- **Toutes** les réponses figurent dans les cartes.
- Choix multiple : 4 choix plausibles, un seul `[x]`.
- Estimation : la réponse tombe sur min + k × pas ; tolérance raisonnable.
- Remise en ordre : 3 ou 4 éléments, dont l’ordre se déduit des cartes.
- Explication `>` : 1 ou 2 phrases, qui apportent un petit plus.

## Exactitude (le plus important)

- N’écrire que ce dont on est sûr. Vérifier tout chiffre, date ou nom incertain.
- Si un point est discuté ou relève de la légende, le dire (« selon la légende », « l’hypothèse la plus citée »).
- Ne jamais inventer une étude, un chiffre ou une citation. Ne pas recopier de texte protégé.

## Les dessins (un par carte)

- Une seule ligne, juste sous la phrase-titre : `<svg viewBox="0 0 360 H" role="img" aria-label="description courte">…</svg>`, avec H entre 90 et 150.
- Tout tient dans 0..360 × 0..H.
- Couleurs **uniquement par classes** (`ink acc soft paper f1…f6` pour remplir, `st sta ln s1…s6` pour les traits, `lbl mono` pour le texte). Jamais de `fill="#…"`, de `style="fill:…"`, de `<defs>`, de dégradé, d’image, de script.
- Texte : `lbl` fait 13 px (environ 8 px par caractère), `mono` 18 px (environ 11 px par caractère). Étiquettes de 20 caractères maximum. `text-anchor="middle"` pour centrer.
- Flèches : une pointe en chevron avec un petit `<path>`, pas de marker.
- Chaque dessin **porte une information** : schéma du mécanisme, comparaison, ligne du temps, carte simplifiée, avant/après, graphique. Pas de décoration. Quatre dessins différents par fiche.
- Pas de chevauchement. XML valide (`&amp;` pour &).
- Pas de personnage, logo ou œuvre protégée : schématiser.

## Une étape de parcours de langue

Même format qu’une fiche, avec `langue: nl` (thème `neerlandais`) ou `langue: en` (thème `anglais`) dans l’en-tête. `num` est le rang de l’étape : l’étape 5 peut supposer l’étape 4. Exemples : `fiches/ned-001-saluer-en-flandre.md` et `fiches/eng-001-fautes-francophones.md`.

- Niveau visé : néerlandais scolaire à réveiller (structures, mots courants, usage de Flandre) ; anglais courant à affiner (calques du français, idiomes, nuances).
- Tout mot ou phrase dans la langue apprise s’écrit entre accents graves : `` `Tot straks!` · à tout à l’heure ``. Jamais d’accent grave dans `titre` ni `accroche` (utiliser « »).
- Une carte : la règle ou la tournure en phrase-titre, puis 2 à 4 exemples courts avec leur traduction, un par paragraphe. Pas de dessin obligatoire.
- Quiz : 4 questions, dont si possible une à écrire (`: réponse`, un seul mot ou une tournure courte, sans ambiguïté) ou des paires (`* gauche = droite`, côtés droits tous différents). La remise en ordre sert à l’ordre des mots.
- Exactitude : n’écrire que des phrases qu’un locuteur natif dirait. Si deux formes sont correctes, le dire.

## Vérifier

```bash
node scripts/build-index.mjs
python3 -I scripts/check_fiches.py fiches/<fichiers>.md
```
Le premier contrôle le format de toutes les fiches, le second les dessins et la longueur des cartes. Corriger toutes les ERREUR, regarder les ATTENTION.
