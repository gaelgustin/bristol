---
id: hasard
theme: tech
num: 4
titre: Le hasard des ordinateurs
accroche: Une machine qui ne fait que calculer ne sait pas tirer au sort. Alors on filme des lampes à lave.
---

## Un ordinateur ne sait pas tirer au sort.

Il calcule une suite **pseudo-aléatoire** à partir d’une **graine**. Même graine, même suite : c’est ce qui permet de regénérer un monde Minecraft à l’identique.

## Devine la graine, et tu devines les clés.

Entre 2006 et 2008, un bug d’OpenSSL dans Debian fait dépendre la graine du seul **numéro de processus** : **32 768 clés possibles**. Des milliers de serveurs doivent tout régénérer.

## Le vrai hasard vient du monde physique.

Le système collecte du bruit : frappes clavier, disques, réseau, bruit électronique du processeur. Il **mélange ces sources** : si l’une est faible, le résultat reste imprévisible.

## Cloudflare filme des lampes à lave.

<svg viewBox="0 0 360 120" role="img" aria-label="Trois lampes à lave"><g class="st"><path d="M68 12 H92 L102 92 H58 Z"/><path d="M54 92 H106 L102 112 H58 Z"/><path d="M168 12 H192 L202 92 H158 Z"/><path d="M154 92 H206 L202 112 H158 Z"/><path d="M268 12 H292 L302 92 H258 Z"/><path d="M254 92 H306 L302 112 H258 Z"/></g><g class="acc"><circle cx="76" cy="32" r="6"/><circle cx="86" cy="58" r="9"/><circle cx="74" cy="80" r="7"/><circle cx="184" cy="28" r="5"/><circle cx="172" cy="50" r="8"/><circle cx="186" cy="78" r="9"/><circle cx="280" cy="36" r="7"/><circle cx="286" cy="62" r="6"/><circle cx="274" cy="80" r="8"/></g></svg>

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
