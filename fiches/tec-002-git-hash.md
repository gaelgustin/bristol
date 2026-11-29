---
id: git-hash
theme: tech
num: 2
titre: Comment Git range tes fichiers
accroche: Dans Git, un fichier ne s’appelle pas par son nom, mais par l’empreinte de son contenu.
---

## Une empreinte pour chaque contenu.

Une **fonction de hachage** résume n’importe quel contenu en empreinte fixe. Un octet change, tout change. Git utilise **SHA-1** : **40 caractères** hexadécimaux, dont tu vois souvent les 7 premiers.

## Le fichier est rangé sous son empreinte, pas sous son nom.

<svg viewBox="0 0 360 110" role="img" aria-label="Un commit pointe vers un tree, qui pointe vers un blob"><rect class="st" x="10" y="20" width="90" height="40" rx="4"/><rect class="st" x="135" y="20" width="90" height="40" rx="4"/><rect class="sta" x="260" y="20" width="90" height="40" rx="4"/><text class="lbl" x="55" y="45" text-anchor="middle">commit</text><text class="lbl" x="180" y="45" text-anchor="middle">tree</text><text class="lbl" x="305" y="45" text-anchor="middle">blob</text><line class="st" x1="104" y1="40" x2="129" y2="40"/><path class="st" d="M124 35 L130 40 L124 45"/><line class="st" x1="229" y1="40" x2="254" y2="40"/><path class="st" d="M249 35 L255 40 L249 45"/><text class="lbl" x="55" y="84" text-anchor="middle">parent, auteur</text><text class="lbl" x="180" y="84" text-anchor="middle">noms → empreintes</text><text class="lbl" x="305" y="84" text-anchor="middle">contenu</text></svg>

Le contenu devient un **blob**. Le nom est ailleurs, dans un **tree** qui associe noms et empreintes. Deux fichiers identiques ne sont stockés qu’une fois.

## Toucher au passé change tout l’historique.

Un **commit** contient l’empreinte de son parent. Modifier un vieux commit change son empreinte, donc **celle de tous les suivants**. C’est pour ça qu’un rebase réécrit l’histoire.

## 2017 : SHA-1 tombe.

**SHAttered** produit deux PDF différents avec **la même empreinte**. Depuis, Git détecte ce genre de collision, et il sait gérer SHA-256 depuis 2020. La migration reste lente.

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
