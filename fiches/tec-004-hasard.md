---
id: hasard
theme: tech
num: 4
titre: Le hasard des ordinateurs
accroche: Une machine qui ne fait que calculer ne sait pas tirer au sort. Alors on filme des lampes à lave.
---

## Un ordinateur ne sait pas tirer au sort.

<svg viewBox="0 0 360 140" role="img" aria-label="Même graine, même suite ; autre graine, autre suite"><text class="lbl ink" x="4" y="35">graine 42</text><line class="st" x1="82" y1="30" x2="104" y2="30"/><path class="st" d="M99 25 L105 30 L99 35"/><rect class="soft" x="110" y="16" width="70" height="28" rx="4"/><text class="lbl ink" x="145" y="35" text-anchor="middle">calcul</text><line class="st" x1="184" y1="30" x2="204" y2="30"/><path class="st" d="M199 25 L205 30 L199 35"/><text class="mono" x="212" y="37">7 3 9 1 4</text><text class="lbl ink" x="4" y="81">graine 42</text><line class="st" x1="82" y1="76" x2="104" y2="76"/><path class="st" d="M99 71 L105 76 L99 81"/><rect class="soft" x="110" y="62" width="70" height="28" rx="4"/><text class="lbl ink" x="145" y="81" text-anchor="middle">calcul</text><line class="st" x1="184" y1="76" x2="204" y2="76"/><path class="st" d="M199 71 L205 76 L199 81"/><text class="mono" x="212" y="83">7 3 9 1 4</text><text class="lbl acc" x="4" y="127">graine 43</text><line class="st" x1="82" y1="122" x2="104" y2="122"/><path class="st" d="M99 117 L105 122 L99 127"/><rect class="soft" x="110" y="108" width="70" height="28" rx="4"/><text class="lbl ink" x="145" y="127" text-anchor="middle">calcul</text><line class="st" x1="184" y1="122" x2="204" y2="122"/><path class="st" d="M199 117 L205 122 L199 127"/><text class="mono acc" x="212" y="129">2 8 0 5 6</text></svg>

Il calcule une suite **pseudo-aléatoire** à partir d’une **graine**. Même graine, même suite : c’est ce qui permet de regénérer un monde Minecraft à l’identique, ou de rejouer un test.

## Devine la graine, et tu devines les clés.

<svg viewBox="0 0 360 110" role="img" aria-label="Normalement un nombre astronomique de clés ; avec le bug Debian, seulement 32 768"><rect class="soft" x="10" y="10" width="180" height="90" rx="4"/><rect class="f5" x="16" y="86" width="8" height="8"/><text class="lbl ink" x="206" y="32">clés normales :</text><text class="lbl" x="206" y="50">innombrables</text><text class="lbl acc" x="206" y="78">Debian 2008 :</text><text class="lbl acc" x="206" y="96">32 768 clés</text></svg>

Entre 2006 et 2008, un bug d’OpenSSL dans Debian fait dépendre la graine du seul **numéro de processus** : **32 768 clés possibles**. Des milliers de serveurs doivent tout régénérer.

## Le vrai hasard vient du monde physique.

<svg viewBox="0 0 360 120" role="img" aria-label="Clavier, disque, réseau et processeur sont mélangés pour produire le hasard"><text class="lbl" x="4" y="22">clavier</text><text class="lbl" x="4" y="48">disque</text><text class="lbl" x="4" y="74">réseau</text><text class="lbl" x="4" y="100">processeur</text><path class="st" d="M92 18 L178 54 M92 44 L178 58 M92 70 L178 62 M92 96 L178 66"/><rect class="f2" x="180" y="44" width="80" height="32" rx="4"/><text class="lbl ink" x="220" y="64" text-anchor="middle">mélange</text><line class="st" x1="264" y1="60" x2="294" y2="60"/><path class="st" d="M289 55 L295 60 L289 65"/><text class="lbl ink" x="302" y="65">hasard</text></svg>

Le système collecte du bruit : frappes clavier, disques, réseau, bruit électronique du processeur. Il **mélange ces sources** : si l’une est faible ou prévisible, le résultat reste imprévisible.

## Cloudflare filme des lampes à lave.

<svg viewBox="0 0 360 120" role="img" aria-label="Les lampes à lave sont filmées, et l’image s’ajoute aux autres sources de hasard"><g class="st"><path d="M26 20 H38 L44 80 H20 Z"/><path d="M18 80 H46 L44 92 H20 Z"/><path d="M58 20 H70 L76 80 H52 Z"/><path d="M50 80 H78 L76 92 H52 Z"/><path d="M90 20 H102 L108 80 H84 Z"/><path d="M82 80 H110 L108 92 H84 Z"/></g><g class="acc"><circle cx="31" cy="34" r="3"/><circle cx="34" cy="56" r="5"/><circle cx="30" cy="72" r="4"/><circle cx="64" cy="30" r="3"/><circle cx="62" cy="50" r="5"/><circle cx="66" cy="70" r="5"/><circle cx="97" cy="38" r="4"/><circle cx="94" cy="60" r="4"/><circle cx="98" cy="74" r="4"/></g><text class="lbl" x="64" y="112" text-anchor="middle">≈ 100 lampes</text><line class="st" x1="116" y1="52" x2="136" y2="52"/><path class="st" d="M131 47 L137 52 L131 57"/><rect class="st" x="140" y="36" width="64" height="32" rx="4"/><text class="lbl ink" x="172" y="57" text-anchor="middle">caméra</text><line class="st" x1="206" y1="52" x2="230" y2="52"/><path class="st" d="M225 47 L231 52 L225 57"/><rect class="f2" x="236" y="36" width="80" height="32" rx="4"/><text class="lbl ink" x="276" y="57" text-anchor="middle">mélange</text><line class="st" x1="276" y1="94" x2="276" y2="72"/><path class="st" d="M271 77 L276 71 L281 77"/><text class="lbl" x="276" y="112" text-anchor="middle">autres sources</text></svg>

Environ **cent lampes** dans son hall de San Francisco, filmées en continu. Les images s’ajoutent au hasard des serveurs. **Ce n’est pas la seule source** : c’est surtout une vitrine.

# Quiz

? Que se passe-t-il si on relance un générateur pseudo-aléatoire avec la même graine ? {devine}
- [x] Il produit exactement la même suite
- [ ] Il produit une suite différente
- [ ] Il plante
- [ ] Il produit une suite plus aléatoire
> C’est le principe : la graine détermine toute la suite, d’où les « seeds » des jeux.

? Combien de lampes à lave compte environ le mur de Cloudflare à San Francisco ?
~ 100 min=10 max=500 pas=10 tol=20 unité=lampes
> Environ cent lampes, filmées en continu.

? Les lampes à lave sont la seule source de hasard des serveurs de Cloudflare.
= faux
> Elles s’ajoutent à l’entropie collectée par les serveurs eux-mêmes. Mélanger plusieurs sources est la règle.

? Pourquoi la faille Debian de 2008 était-elle si grave ?
- [x] Il n’existait que 32 768 clés possibles par type
- [ ] Les clés étaient envoyées en clair
- [ ] Les serveurs s’éteignaient
- [ ] Les mots de passe étaient effacés
> La graine ne dépendait presque que du numéro de processus : on pouvait essayer toutes les clés.
