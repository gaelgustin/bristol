---
id: git-hash
theme: tech
num: 2
titre: Comment Git range tes fichiers
accroche: Dans Git, un fichier ne s’appelle pas par son nom, mais par l’empreinte de son contenu.
---

## Une empreinte pour chaque contenu.

<svg viewBox="0 0 360 100" role="img" aria-label="SHA-1 de « bonjour » et de « Bonjour » : une majuscule change toute l’empreinte"><text class="lbl ink" x="10" y="33">bonjour</text><line class="st" x1="80" y1="28" x2="112" y2="28"/><path class="st" d="M107 23 L113 28 L107 33"/><rect class="soft" x="118" y="14" width="66" height="28" rx="4"/><text class="lbl ink" x="151" y="33" text-anchor="middle">SHA-1</text><line class="st" x1="188" y1="28" x2="208" y2="28"/><path class="st" d="M203 23 L209 28 L203 33"/><text class="lbl ink" x="216" y="33">1f71e0f4ac…</text><text class="lbl acc" x="10" y="79">Bonjour</text><line class="st" x1="80" y1="74" x2="112" y2="74"/><path class="st" d="M107 69 L113 74 L107 79"/><rect class="soft" x="118" y="60" width="66" height="28" rx="4"/><text class="lbl ink" x="151" y="79" text-anchor="middle">SHA-1</text><line class="st" x1="188" y1="74" x2="208" y2="74"/><path class="st" d="M203 69 L209 74 L203 79"/><text class="lbl acc" x="216" y="79">f30ecbf5b1…</text></svg>

Une **fonction de hachage** résume n’importe quel contenu en empreinte fixe. Un octet change, tout change. Git utilise **SHA-1** : **40 caractères** hexadécimaux, dont tu vois souvent les 7 premiers.

## Le fichier est rangé sous son empreinte, pas sous son nom.

<svg viewBox="0 0 360 110" role="img" aria-label="Un commit pointe vers un tree, qui pointe vers un blob"><rect class="st" x="10" y="20" width="90" height="40" rx="4"/><rect class="st" x="135" y="20" width="90" height="40" rx="4"/><rect class="sta" x="260" y="20" width="90" height="40" rx="4"/><text class="lbl" x="55" y="45" text-anchor="middle">commit</text><text class="lbl" x="180" y="45" text-anchor="middle">tree</text><text class="lbl" x="305" y="45" text-anchor="middle">blob</text><line class="st" x1="104" y1="40" x2="129" y2="40"/><path class="st" d="M124 35 L130 40 L124 45"/><line class="st" x1="229" y1="40" x2="254" y2="40"/><path class="st" d="M249 35 L255 40 L249 45"/><text class="lbl" x="55" y="84" text-anchor="middle">auteur, date</text><text class="lbl" x="180" y="84" text-anchor="middle">noms → empreintes</text><text class="lbl" x="305" y="84" text-anchor="middle">contenu</text></svg>

Le contenu devient un **blob**, rangé sous son empreinte. Le nom est ailleurs, dans un **tree** qui associe noms et empreintes. Deux fichiers identiques ne sont donc stockés qu’une fois.

## Toucher au passé change tout l’historique.

<svg viewBox="0 0 360 116" role="img" aria-label="Modifier le premier commit change son empreinte et celles de tous les commits suivants"><text class="lbl" x="4" y="35">avant</text><rect class="st" x="96" y="16" width="64" height="28" rx="4"/><rect class="st" x="184" y="16" width="64" height="28" rx="4"/><rect class="st" x="272" y="16" width="64" height="28" rx="4"/><text class="lbl ink" x="128" y="35" text-anchor="middle">a1f3c9</text><text class="lbl ink" x="216" y="35" text-anchor="middle">7c2e05</text><text class="lbl ink" x="304" y="35" text-anchor="middle">e90b41</text><path class="st" d="M182 30 H164 M169 25 L163 30 L169 35"/><path class="st" d="M270 30 H252 M257 25 L251 30 L257 35"/><text class="lbl" x="4" y="85">après</text><rect class="sta" x="96" y="66" width="64" height="28" rx="4"/><rect class="sta" x="184" y="66" width="64" height="28" rx="4"/><rect class="sta" x="272" y="66" width="64" height="28" rx="4"/><text class="lbl acc" x="128" y="85" text-anchor="middle">5d02b7</text><text class="lbl acc" x="216" y="85" text-anchor="middle">c4e81f</text><text class="lbl acc" x="304" y="85" text-anchor="middle">9b7a2d</text><path class="sta" d="M182 80 H164 M169 75 L163 80 L169 85"/><path class="sta" d="M270 80 H252 M257 75 L251 80 L257 85"/><text class="lbl acc" x="128" y="112" text-anchor="middle">modifié</text><text class="lbl" x="260" y="112" text-anchor="middle">tous recalculés</text></svg>

Un **commit** contient l’empreinte de son parent. Modifier un vieux commit change son empreinte, donc **celle de tous les suivants**. C’est pour ça qu’un rebase réécrit l’histoire.

## 2017 : SHA-1 tombe.

<svg viewBox="0 0 360 110" role="img" aria-label="Deux PDF différents donnent la même empreinte SHA-1"><rect class="f5" x="20" y="8" width="60" height="40" rx="3"/><rect class="f2" x="20" y="60" width="60" height="40" rx="3"/><text class="lbl ink" x="50" y="33" text-anchor="middle">PDF 1</text><text class="lbl ink" x="50" y="85" text-anchor="middle">PDF 2</text><line class="sta" x1="84" y1="28" x2="164" y2="50"/><line class="sta" x1="84" y1="80" x2="164" y2="60"/><path class="sta" d="M158 50 L165 55 L158 60"/><rect class="st" x="170" y="38" width="180" height="34" rx="4"/><text class="lbl ink" x="260" y="60" text-anchor="middle">SHA-1 : 38762cf…</text></svg>

**SHAttered**, de Google et du CWI d’Amsterdam, produit deux PDF différents avec **la même empreinte**. Depuis, Git détecte ce genre de collision, et il sait gérer SHA-256 depuis 2020. La migration reste lente.

# Quiz

? Où Git enregistre-t-il le nom d’un fichier ? {devine}
- [x] Dans un objet tree
- [ ] Dans le blob
- [ ] Dans l’empreinte elle-même
- [ ] Dans le message du commit
> Le blob ne contient que le contenu. Le tree associe les noms aux empreintes.

? Si on modifie un ancien commit, les empreintes de tous les commits suivants changent.
= vrai
> Chaque commit contient l’empreinte de son parent : tout ce qui suit est recalculé.

? Combien de caractères hexadécimaux compte une empreinte SHA-1 complète ?
~ 40 min=8 max=64 pas=1 tol=0 unité=caractères
> 160 bits, soit 40 caractères hexadécimaux. SHA-256 en compte 64.

? Qu’a démontré SHAttered en 2017 ?
- [x] Deux fichiers différents peuvent avoir le même SHA-1
- [ ] Un dépôt Git a été piraté
- [ ] SHA-256 est cassé
- [ ] Git perd des fichiers
> Une collision fabriquée exprès : deux PDF différents, une seule empreinte.
