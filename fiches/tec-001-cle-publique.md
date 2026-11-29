---
id: cle-publique
theme: tech
num: 1
titre: Se mettre d’accord sur un secret devant tout le monde
accroche: Le cadenas de ton navigateur repose sur une idée de 1976, trouvée en secret trois ans plus tôt.
---

## Comment s’échanger une clé si tout le monde écoute ?

Pour chiffrer, il faut un secret partagé. Avant, on se rencontrait ou on envoyait un messager. Sur Internet, tu parles à des serveurs que tu n’as **jamais rencontrés**.

## Diffie et Hellman, 1976 : l’astuce de la peinture.

<svg viewBox="0 0 360 112" role="img" aria-label="Couleur publique plus couleur secrète égale mélange"><circle class="st" cx="50" cy="46" r="28"/><text class="mono" x="108" y="53" text-anchor="middle">+</text><circle class="acc" cx="166" cy="46" r="28"/><text class="mono" x="224" y="53" text-anchor="middle">=</text><circle class="st" cx="290" cy="46" r="28"/><circle class="acc" cx="290" cy="46" r="17"/><text class="lbl" x="50" y="102" text-anchor="middle">public</text><text class="lbl" x="166" y="102" text-anchor="middle">secret</text><text class="lbl" x="290" y="102" text-anchor="middle">mélange</text></svg>

Une couleur publique ; chacun ajoute **sa couleur secrète** ; on échange les mélanges ; on rajoute son secret. Même teinte finale des deux côtés. L’espion, lui, ne sait pas **démélanger**.

## RSA, 1977 : un cadenas qu’on distribue.

La clé publique ferme, la clé privée ouvre. **Multiplier deux grands nombres premiers est facile, retrouver ces deux nombres est très dur.** Au GCHQ, Cocks l’avait trouvé en 1973, secret jusqu’en 1997.

## Le cadenas du navigateur ne chiffre pas tout en RSA.

La clé publique sert à fabriquer une **clé de session**. La suite est chiffrée en **symétrique**, bien plus rapide. Prochain défi : l’ordinateur quantique, d’où les algorithmes **post-quantiques** de 2024.

# Quiz

? Sur quelle difficulté repose la sécurité de RSA ? {devine}
- [x] Retrouver deux grands nombres premiers à partir de leur produit
- [ ] Deviner un mot de passe trop court
- [ ] Trier une très longue liste
- [ ] Calculer les décimales de pi
> Multiplier est facile, factoriser un nombre de plusieurs centaines de chiffres ne l’est pas.

? Remets ces étapes dans l’ordre.
1. Clifford Cocks trouve l’équivalent de RSA au GCHQ
2. Diffie et Hellman publient leur échange de clés
3. RSA est publié au MIT
4. Le travail du GCHQ est rendu public
> 1973, 1976, 1977, 1997.

? En HTTPS, toute la conversation est chiffrée avec RSA.
= faux
> La clé publique sert à se mettre d’accord sur une clé de session ; la suite est chiffrée en symétrique (AES ou ChaCha20), bien plus rapide.

? Dans l’analogie des peintures, qu’est-ce qui reste secret ?
- [x] La couleur ajoutée par chacun
- [ ] La couleur de départ
- [ ] Les mélanges envoyés
- [ ] La teinte de départ et les mélanges
> Tout le reste circule en public. Seules les deux couleurs ajoutées ne quittent jamais Alice et Bob.
