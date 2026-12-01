---
id: conteneurs
theme: tech
num: 8
titre: Conteneurs, la boîte qui a tout standardisé
accroche: Un conteneur Docker n’embarque pas de système complet. Alors, que partage-t-il avec ses voisins ?
---

## 1956 : une boîte standard change le transport maritime.

<svg viewBox="0 0 360 120" role="img" aria-label="Avant : marchandises en vrac de toutes formes ; après : conteneurs identiques empilés"><g class="soft"><ellipse cx="40" cy="40" rx="16" ry="10"/><circle cx="80" cy="34" r="12"/><rect x="104" y="24" width="30" height="20"/><ellipse cx="50" cy="74" rx="20" ry="12"/><circle cx="96" cy="72" r="15"/><rect x="120" y="62" width="18" height="26"/></g><g class="st"><path d="M155 60 L200 60"/><path d="M192 55 L200 60 L192 65"/></g><g class="f2"><rect x="215" y="30" width="60" height="22"/><rect x="280" y="30" width="60" height="22"/><rect x="215" y="54" width="60" height="22"/><rect x="280" y="54" width="60" height="22"/><rect x="215" y="78" width="60" height="22"/><rect x="280" y="78" width="60" height="22"/></g><text class="lbl" x="80" y="112" text-anchor="middle">sac par sac</text><text class="lbl ink" x="278" y="116" text-anchor="middle">boîtes standard</text></svg>

Le 26 avril 1956, l’Ideal X de **Malcom McLean** quitte Newark avec 58 conteneurs. Fini de charger sac par sac : une **boîte standard** passe du camion au navire sans être ouverte. Docker reprend l’idée en **2013**.

## Un conteneur n’est pas une machine virtuelle.

<svg viewBox="0 0 360 130" role="img" aria-label="Machines virtuelles : un noyau chacune sur un hyperviseur ; conteneurs : un seul noyau partagé"><text class="lbl ink" x="90" y="16" text-anchor="middle">machines virtuelles</text><text class="lbl ink" x="270" y="16" text-anchor="middle">conteneurs</text><g class="st"><rect x="10" y="24" width="76" height="22" rx="3"/><rect x="94" y="24" width="76" height="22" rx="3"/><rect x="10" y="50" width="76" height="22" rx="3"/><rect x="94" y="50" width="76" height="22" rx="3"/><rect x="10" y="76" width="160" height="22" rx="3"/><rect x="10" y="102" width="160" height="22" rx="3"/><rect x="190" y="50" width="76" height="22" rx="3"/><rect x="274" y="50" width="76" height="22" rx="3"/><rect x="190" y="102" width="160" height="22" rx="3"/></g><rect class="f2" x="190" y="76" width="160" height="22" rx="3"/><text class="lbl" x="48" y="39" text-anchor="middle">app</text><text class="lbl" x="132" y="39" text-anchor="middle">app</text><text class="lbl" x="48" y="65" text-anchor="middle">noyau</text><text class="lbl" x="132" y="65" text-anchor="middle">noyau</text><text class="lbl" x="90" y="91" text-anchor="middle">hyperviseur</text><text class="lbl" x="90" y="117" text-anchor="middle">matériel</text><text class="lbl" x="228" y="65" text-anchor="middle">app</text><text class="lbl" x="312" y="65" text-anchor="middle">app</text><text class="lbl ink" x="270" y="91" text-anchor="middle">noyau partagé</text><text class="lbl" x="270" y="117" text-anchor="middle">matériel</text></svg>

Une **machine virtuelle** simule un ordinateur entier et démarre son propre noyau. Un conteneur n’est qu’un processus Linux ordinaire : tous les conteneurs d’une machine **partagent le même noyau**. D’où un démarrage en une fraction de seconde.

## Namespaces pour ce qu’il voit, cgroups pour ce qu’il consomme.

<svg viewBox="0 0 360 126" role="img" aria-label="Namespaces : une boîte qui limite ce que voit le processus ; cgroups : des jauges plafonnées pour le processeur et la mémoire"><rect class="st" x="10" y="10" width="160" height="70" rx="6" stroke-dasharray="5 4"/><circle class="acc" cx="50" cy="45" r="12"/><circle class="soft" cx="90" cy="35" r="8"/><circle class="soft" cx="120" cy="58" r="8"/><text class="lbl" x="212" y="35" text-anchor="end">CPU</text><text class="lbl" x="212" y="71" text-anchor="end">RAM</text><rect class="st" x="220" y="24" width="120" height="16"/><rect class="f2" x="220" y="24" width="70" height="16"/><rect class="st" x="220" y="60" width="120" height="16"/><rect class="f2" x="220" y="60" width="80" height="16"/><line class="sta" x1="300" y1="16" x2="300" y2="84"/><text class="lbl acc" x="300" y="12" text-anchor="middle">limite</text><text class="lbl ink" x="90" y="100" text-anchor="middle">namespaces</text><text class="lbl" x="90" y="118" text-anchor="middle">ce qu’il voit</text><text class="lbl ink" x="280" y="100" text-anchor="middle">cgroups</text><text class="lbl" x="280" y="118" text-anchor="middle">ce qu’il consomme</text></svg>

Le noyau Linux isole ce processus de deux façons. Les **namespaces** limitent ce qu’il voit : ses propres processus, son réseau, ses fichiers. Les **cgroups** plafonnent ce qu’il consomme : processeur, mémoire, entrées-sorties.

## Images en couches, puis Kubernetes pour orchestrer.

<svg viewBox="0 0 360 120" role="img" aria-label="Deux images partagent la même couche de base, téléchargée une seule fois"><g class="st"><rect x="20" y="30" width="140" height="22" rx="3"/><rect x="20" y="58" width="140" height="22" rx="3"/><rect x="200" y="30" width="140" height="22" rx="3"/><rect x="200" y="58" width="140" height="22" rx="3"/></g><rect class="f2" x="20" y="86" width="320" height="22" rx="3"/><text class="lbl ink" x="90" y="16" text-anchor="middle">image A</text><text class="lbl ink" x="270" y="16" text-anchor="middle">image B</text><text class="lbl" x="90" y="45" text-anchor="middle">code A</text><text class="lbl" x="90" y="73" text-anchor="middle">node</text><text class="lbl" x="270" y="45" text-anchor="middle">code B</text><text class="lbl" x="270" y="73" text-anchor="middle">python</text><text class="lbl ink" x="180" y="101" text-anchor="middle">base commune, 1 fois</text></svg>

Une image Docker empile des **couches** en lecture seule : système de base, dépendances, ton code. Les couches communes ne se téléchargent qu’une fois. En **2014**, Google ouvre **Kubernetes** pour piloter des milliers de conteneurs.

# Quiz

? Que partagent tous les conteneurs qui tournent sur une même machine Linux ? {devine}
- [x] Le noyau du système
- [ ] Une machine virtuelle commune
- [ ] Le même système de fichiers
- [ ] Rien du tout
> Un conteneur est un processus isolé, pas un ordinateur simulé : un seul noyau sert tout le monde.

? Remets dans l’ordre.
1. L’Ideal X quitte Newark avec 58 conteneurs
2. Docker apparaît
3. Google ouvre Kubernetes
> 1956, 2013, 2014 : près de soixante ans pour passer du quai au centre de données.

? Quel mécanisme du noyau plafonne la mémoire d’un conteneur ?
- [x] Les cgroups
- [ ] Les namespaces
- [ ] L’hyperviseur
- [ ] Les couches de l’image
> Les namespaces règlent ce que le processus voit, les cgroups ce qu’il consomme.

? Deux images bâties sur la même couche de base la téléchargent chacune de leur côté.
= faux
> Les couches sont identifiées par leur empreinte : une couche déjà présente n’est pas retéléchargée.
