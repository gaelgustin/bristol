---
id: mots-de-passe
theme: tech
num: 9
titre: Pourquoi la longueur bat la complexité
accroche: « P@ssw0rd! » coche toutes les cases des vieux formulaires. Les règles officielles ont pourtant bien changé.
---

## Chaque caractère ajouté multiplie le travail de l’attaquant.

<svg viewBox="0 0 360 120" role="img" aria-label="Échelle logarithmique : 95 puissance 8 vaut environ 6,6 fois 10 puissance 15 ; 26 puissance 16 vaut environ 4,4 fois 10 puissance 22"><text class="lbl" x="20" y="16">8 car. parmi 95</text><rect class="soft" x="20" y="22" width="190" height="20" rx="2"/><text class="lbl ink" x="204" y="37" text-anchor="end">6,6 × 10¹⁵</text><text class="lbl" x="20" y="66">16 minuscules</text><rect class="f3" x="20" y="72" width="271" height="20" rx="2"/><text class="lbl ink" x="285" y="87" text-anchor="end">4,4 × 10²²</text><text class="lbl" x="20" y="112">échelle logarithmique</text></svg>

Avec 95 caractères possibles, 8 caractères donnent 95⁸, soit environ **6,6 millions de milliards** de combinaisons. Avec 26 minuscules tirées au hasard, **16 lettres** en donnent 6 500 fois plus. La longueur est un **exposant**.

## L’entropie compte les bits de vrai hasard.

<svg viewBox="0 0 360 124" role="img" aria-label="Un caractère parmi 95 vaut 6,6 bits, un mot parmi 7 776 vaut 12,9 bits"><text class="lbl" x="20" y="22">1 caractère</text><rect class="soft" x="20" y="28" width="132" height="20" rx="2"/><text class="lbl ink" x="158" y="43">6,6 bits</text><text class="lbl" x="20" y="70">1 mot parmi 7 776</text><rect class="f2" x="20" y="76" width="258" height="20" rx="2"/><text class="lbl ink" x="284" y="91">12,9 bits</text><g class="ln"><line x1="20" y1="100" x2="20" y2="106"/><line x1="40" y1="100" x2="40" y2="106"/><line x1="60" y1="100" x2="60" y2="106"/><line x1="80" y1="100" x2="80" y2="106"/><line x1="100" y1="100" x2="100" y2="106"/><line x1="120" y1="100" x2="120" y2="106"/><line x1="140" y1="100" x2="140" y2="106"/><line x1="160" y1="100" x2="160" y2="106"/><line x1="180" y1="100" x2="180" y2="106"/><line x1="200" y1="100" x2="200" y2="106"/><line x1="220" y1="100" x2="220" y2="106"/><line x1="240" y1="100" x2="240" y2="106"/><line x1="260" y1="100" x2="260" y2="106"/></g><text class="lbl" x="20" y="120">1 cran = 1 bit = ×2</text></svg>

On mesure la force en **bits d’entropie** : chaque bit double le nombre d’essais. Un caractère tiré parmi 95 vaut 6,6 bits ; un mot tiré parmi 7 776 vaut **12,9 bits**. À condition que le **hasard** choisisse, pas toi.

## Six mots tirés aux dés : 77 bits.

<svg viewBox="0 0 360 124" role="img" aria-label="Six mots tirés aux dés, 12,9 bits chacun, environ 77 bits au total"><text class="lbl" x="20" y="16">5 dés = 1 mot</text><g class="st"><rect x="20" y="30" width="48" height="28" rx="4"/><rect x="74" y="30" width="48" height="28" rx="4"/><rect x="128" y="30" width="48" height="28" rx="4"/><rect x="182" y="30" width="48" height="28" rx="4"/><rect x="236" y="30" width="48" height="28" rx="4"/><rect x="290" y="30" width="48" height="28" rx="4"/></g><text class="lbl ink" x="44" y="49" text-anchor="middle">mot</text><text class="lbl ink" x="98" y="49" text-anchor="middle">mot</text><text class="lbl ink" x="152" y="49" text-anchor="middle">mot</text><text class="lbl ink" x="206" y="49" text-anchor="middle">mot</text><text class="lbl ink" x="260" y="49" text-anchor="middle">mot</text><text class="lbl ink" x="314" y="49" text-anchor="middle">mot</text><text class="lbl" x="44" y="76" text-anchor="middle">12,9</text><text class="lbl" x="98" y="76" text-anchor="middle">12,9</text><text class="lbl" x="152" y="76" text-anchor="middle">12,9</text><text class="lbl" x="206" y="76" text-anchor="middle">12,9</text><text class="lbl" x="260" y="76" text-anchor="middle">12,9</text><text class="lbl" x="314" y="76" text-anchor="middle">12,9</text><path class="sta" d="M20 86 L20 94 L338 94 L338 86"/><text class="lbl acc" x="180" y="116" text-anchor="middle">6 × 12,9 ≈ 77 bits</text></svg>

Méthode **Diceware** : cinq lancers de dé désignent un mot dans une liste de 7 776 (6⁵). **Six mots** donnent environ 2 × 10²³ combinaisons, soit **77 bits** : plus que 11 caractères complexes tirés au hasard.

## NIST : de la longueur, pas de rotation forcée.

<svg viewBox="0 0 360 120" role="img" aria-label="Règles NIST : 15 caractères exigés, rotation forcée et règles de composition proscrites, contrôle des fuites exigé"><path class="s3" d="M22 22 L28 28 L40 16"/><path class="s5" d="M24 44 L36 56 M36 44 L24 56"/><path class="s5" d="M24 72 L36 84 M36 72 L24 84"/><path class="s3" d="M22 106 L28 112 L40 100"/><text class="lbl ink" x="56" y="27">15 caractères min.</text><text class="lbl ink" x="56" y="55">rotation tous 90 j</text><text class="lbl ink" x="56" y="83">majuscule+chiffre</text><text class="lbl ink" x="56" y="111">liste des fuites</text><text class="lbl" x="340" y="27" text-anchor="end">exigé</text><text class="lbl" x="340" y="55" text-anchor="end">proscrit</text><text class="lbl" x="340" y="83" text-anchor="end">proscrit</text><text class="lbl" x="340" y="111" text-anchor="end">exigé</text></svg>

La norme **NIST SP 800-63B** (révisée en 2025) exige 15 caractères pour un mot de passe seul, bannit les changements périodiques et les règles de composition, et **refuse les mots de passe déjà fuités**. Ajoute un gestionnaire et la double authentification.

# Quiz

? Le NIST recommande de forcer un changement de mot de passe tous les 90 jours. {devine}
= faux
> C’est même proscrit : on ne force le changement qu’en cas de soupçon de fuite. Les rotations poussent à des variantes prévisibles.

? Combien de bits d’entropie apportent six mots tirés aux dés dans une liste de 7 776 ?
~ 77 min=20 max=150 pas=1 tol=5 unité=bits
> 6 × 12,9 ≈ 77 bits, soit environ 2 × 10²³ combinaisons.

? Quelle longueur minimale le NIST exige-t-il pour un mot de passe utilisé seul ?
- [x] 15 caractères
- [ ] 8 caractères
- [ ] 12 caractères
- [ ] 20 caractères
> Avec une double authentification, il tolère 8 caractères au minimum.

? Lequel est le plus difficile à deviner, à supposer que tout soit tiré au hasard ?
- [x] 16 minuscules
- [ ] 8 caractères parmi 95
- [ ] 10 chiffres
- [ ] 6 minuscules et 2 chiffres
> 26¹⁶ fait environ 6 500 fois 95⁸ : la longueur l’emporte sur la variété des caractères.
