---
id: cle-publique
theme: tech
num: 1
titre: Se mettre d’accord sur un secret devant tout le monde
accroche: Le cadenas de ton navigateur repose sur une idée de 1976, trouvée en secret trois ans plus tôt.
---

## Comment s’échanger une clé si tout le monde écoute ?

<svg viewBox="0 0 360 100" role="img" aria-label="Toi et le serveur communiquent sur un réseau public, un espion écoute"><rect class="soft" x="10" y="30" width="80" height="36" rx="4"/><rect class="soft" x="270" y="30" width="80" height="36" rx="4"/><text class="lbl ink" x="50" y="53" text-anchor="middle">toi</text><text class="lbl ink" x="310" y="53" text-anchor="middle">serveur</text><line class="st" x1="92" y1="48" x2="268" y2="48"/><text class="lbl" x="180" y="36" text-anchor="middle">réseau public</text><line class="ln" stroke-dasharray="3 3" x1="180" y1="52" x2="180" y2="74"/><circle class="f5" cx="180" cy="84" r="9"/><text class="lbl" x="196" y="89">espion</text></svg>

Pour chiffrer, il faut un secret partagé. Avant, on se rencontrait ou on envoyait un messager. Sur Internet, tu parles à des serveurs que tu n’as **jamais rencontrés**, et tout le monde peut écouter.

## Diffie et Hellman, 1976 : l’astuce de la peinture.

<svg viewBox="0 0 360 150" role="img" aria-label="Alice et Bob mélangent une couleur publique à leur secret, échangent les mélanges et obtiennent la même teinte"><text class="lbl ink" x="70" y="14" text-anchor="middle">Alice</text><text class="lbl ink" x="290" y="14" text-anchor="middle">Bob</text><circle class="f6" cx="50" cy="36" r="12"/><text class="lbl" x="70" y="41" text-anchor="middle">+</text><circle class="f5" cx="90" cy="36" r="12"/><circle class="f6" cx="270" cy="36" r="12"/><text class="lbl" x="290" y="41" text-anchor="middle">+</text><circle class="f2" cx="310" cy="36" r="12"/><text class="lbl" x="180" y="41" text-anchor="middle">public + secret</text><circle class="f4" cx="70" cy="82" r="14"/><circle class="f3" cx="290" cy="82" r="14"/><text class="lbl" x="180" y="78" text-anchor="middle">échange</text><line class="sta" x1="86" y1="88" x2="274" y2="122"/><line class="sta" x1="274" y1="88" x2="86" y2="122"/><circle class="ink" cx="70" cy="128" r="14"/><circle class="ink" cx="290" cy="128" r="14"/><text class="lbl ink" x="180" y="142" text-anchor="middle">même teinte</text></svg>

Une couleur publique ; chacun ajoute **sa couleur secrète** ; on échange les mélanges ; chacun rajoute son secret. Même teinte finale des deux côtés. L’espion, lui, ne sait pas **démélanger**.

## RSA, 1977 : un cadenas qu’on distribue.

<svg viewBox="0 0 360 104" role="img" aria-label="61 fois 53 donne 3233 facilement ; retrouver 61 et 53 à partir de 3233 est très dur"><text class="mono" x="60" y="36" text-anchor="middle">61 × 53</text><line class="st" x1="110" y1="30" x2="230" y2="30"/><path class="st" d="M225 25 L231 30 L225 35"/><text class="lbl" x="170" y="22" text-anchor="middle">facile</text><text class="mono" x="290" y="36" text-anchor="middle">3233</text><text class="mono acc" x="60" y="80" text-anchor="middle">? × ?</text><line class="sta" stroke-dasharray="5 4" x1="230" y1="74" x2="110" y2="74"/><path class="sta" d="M115 69 L109 74 L115 79"/><text class="lbl acc" x="170" y="96" text-anchor="middle">très dur</text><text class="mono" x="290" y="80" text-anchor="middle">3233</text></svg>

La clé publique ferme, la clé privée ouvre. **Multiplier deux grands nombres premiers est facile, retrouver ces deux nombres est très dur.** Au GCHQ, Cocks l’avait trouvé en 1973, secret jusqu’en 1997.

## Le cadenas du navigateur ne chiffre pas tout en RSA.

<svg viewBox="0 0 360 100" role="img" aria-label="Une courte poignée de main à clé publique, puis toute la conversation en chiffrement symétrique"><text class="lbl" x="10" y="30">poignée de main</text><rect class="acc" x="10" y="40" width="50" height="28" rx="3"/><rect class="f2" x="62" y="40" width="288" height="28" rx="3"/><text class="lbl" x="10" y="88">clé publique</text><text class="lbl ink" x="206" y="88" text-anchor="middle">tout le reste : AES</text></svg>

La clé publique sert à fabriquer une **clé de session**. La suite est chiffrée en **symétrique**, bien plus rapide. Prochain défi : l’ordinateur quantique, d’où les algorithmes **post-quantiques** normalisés en 2024.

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
