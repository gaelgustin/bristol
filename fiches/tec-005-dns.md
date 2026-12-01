---
id: dns
theme: tech
num: 5
titre: L’annuaire qui tient Internet debout
accroche: Taper un nom de site déclenche une petite enquête mondiale. Combien de noms trônent au sommet de la pyramide ?
---

## Avant 1983, tout Internet tenait dans un seul fichier.

<svg viewBox="0 0 360 120" role="img" aria-label="Un seul fichier HOSTS.TXT recopié sur chaque machine"><rect class="soft" x="20" y="30" width="110" height="60" rx="4"/><text class="lbl ink" x="75" y="56" text-anchor="middle">HOSTS.TXT</text><text class="lbl" x="75" y="76" text-anchor="middle">nom → adresse</text><text class="lbl" x="75" y="110" text-anchor="middle">tenu par le SRI</text><g class="st"><path d="M134 60 L236 22"/><path d="M227 20 L236 22 L230 29"/><path d="M134 60 L236 60"/><path d="M228 55 L236 60 L228 65"/><path d="M134 60 L236 98"/><path d="M227 100 L236 98 L230 91"/><rect x="242" y="10" width="70" height="24" rx="3"/><rect x="242" y="48" width="70" height="24" rx="3"/><rect x="242" y="86" width="70" height="24" rx="3"/></g><text class="lbl" x="277" y="26" text-anchor="middle">copie</text><text class="lbl" x="277" y="64" text-anchor="middle">copie</text><text class="lbl" x="277" y="102" text-anchor="middle">copie</text></svg>

Chaque machine d’ARPANET téléchargeait **HOSTS.TXT**, une liste nom → adresse tenue par le SRI, en Californie. Intenable quand le réseau grossit : en 1983, **Paul Mockapetris** invente le **DNS**, un annuaire réparti.

## Ton résolveur remonte l’arbre : racine, .be, puis le domaine.

<svg viewBox="0 0 360 140" role="img" aria-label="Le résolveur interroge tour à tour la racine, le serveur du .be et le serveur qui fait autorité"><rect class="st" x="10" y="56" width="100" height="26" rx="4"/><text class="lbl ink" x="60" y="73" text-anchor="middle">résolveur</text><rect class="soft" x="210" y="6" width="120" height="26" rx="4"/><rect class="soft" x="210" y="56" width="120" height="26" rx="4"/><rect class="soft" x="210" y="106" width="120" height="26" rx="4"/><text class="lbl ink" x="270" y="23" text-anchor="middle">racine « . »</text><text class="lbl ink" x="270" y="73" text-anchor="middle">.be</text><text class="lbl ink" x="270" y="123" text-anchor="middle">autorité</text><line class="ln" x1="270" y1="32" x2="270" y2="56"/><line class="ln" x1="270" y1="82" x2="270" y2="106"/><g class="sta"><path d="M110 69 L206 19"/><path d="M197 18 L206 19 L201 27"/><path d="M110 69 L206 69"/><path d="M198 64 L206 69 L198 74"/><path d="M110 69 L206 119"/><path d="M197 120 L206 119 L201 111"/></g><text class="lbl acc" x="146" y="40">1</text><text class="lbl acc" x="158" y="62">2</text><text class="lbl acc" x="146" y="112">3</text></svg>

Pour www.dnsbelgium.be, le **résolveur** demande d’abord à un serveur racine qui gère le .be, puis au serveur du **.be**, tenu par DNS Belgium, et enfin au serveur **faisant autorité** pour le domaine.

## 13 noms au sommet, mais plus de 1 700 machines.

<svg viewBox="0 0 360 120" role="img" aria-label="13 noms de serveurs racine, derrière lesquels se cachent plus de 1 700 copies"><text class="mono acc" x="60" y="60" text-anchor="middle">13</text><text class="lbl" x="60" y="82" text-anchor="middle">noms</text><text class="lbl" x="60" y="100" text-anchor="middle">a → m</text><g class="st"><path d="M95 56 L150 56"/><path d="M142 51 L150 56 L142 61"/></g><g class="acc"><circle cx="170" cy="20" r="3"/><circle cx="188" cy="20" r="3"/><circle cx="206" cy="20" r="3"/><circle cx="224" cy="20" r="3"/><circle cx="242" cy="20" r="3"/><circle cx="260" cy="20" r="3"/><circle cx="278" cy="20" r="3"/><circle cx="296" cy="20" r="3"/><circle cx="314" cy="20" r="3"/><circle cx="332" cy="20" r="3"/><circle cx="170" cy="36" r="3"/><circle cx="188" cy="36" r="3"/><circle cx="206" cy="36" r="3"/><circle cx="224" cy="36" r="3"/><circle cx="242" cy="36" r="3"/><circle cx="260" cy="36" r="3"/><circle cx="278" cy="36" r="3"/><circle cx="296" cy="36" r="3"/><circle cx="314" cy="36" r="3"/><circle cx="332" cy="36" r="3"/><circle cx="170" cy="52" r="3"/><circle cx="188" cy="52" r="3"/><circle cx="206" cy="52" r="3"/><circle cx="224" cy="52" r="3"/><circle cx="242" cy="52" r="3"/><circle cx="260" cy="52" r="3"/><circle cx="278" cy="52" r="3"/><circle cx="296" cy="52" r="3"/><circle cx="314" cy="52" r="3"/><circle cx="332" cy="52" r="3"/><circle cx="170" cy="68" r="3"/><circle cx="188" cy="68" r="3"/><circle cx="206" cy="68" r="3"/><circle cx="224" cy="68" r="3"/><circle cx="242" cy="68" r="3"/><circle cx="260" cy="68" r="3"/><circle cx="278" cy="68" r="3"/><circle cx="296" cy="68" r="3"/><circle cx="314" cy="68" r="3"/><circle cx="332" cy="68" r="3"/><circle cx="170" cy="84" r="3"/><circle cx="188" cy="84" r="3"/><circle cx="206" cy="84" r="3"/><circle cx="224" cy="84" r="3"/><circle cx="242" cy="84" r="3"/><circle cx="260" cy="84" r="3"/><circle cx="278" cy="84" r="3"/><circle cx="296" cy="84" r="3"/><circle cx="314" cy="84" r="3"/><circle cx="332" cy="84" r="3"/></g><text class="lbl" x="251" y="112" text-anchor="middle">plus de 1 700 copies</text></svg>

Les serveurs racine portent 13 noms, de **a.root-servers.net** à m.root-servers.net. Grâce à l’**anycast**, la même adresse est annoncée depuis de nombreux lieux : ta requête atterrit sur la copie la plus proche.

## Les réponses restent en cache le temps de leur TTL.

<svg viewBox="0 0 360 110" role="img" aria-label="Pendant le TTL, la réponse vient du cache ; après expiration, nouvelle enquête"><rect class="f2" x="30" y="54" width="180" height="20" rx="3"/><text class="lbl ink" x="120" y="68" text-anchor="middle">réponse en cache</text><line class="st" x1="210" y1="40" x2="210" y2="88"/><text class="lbl acc" x="210" y="32" text-anchor="middle">TTL expiré</text><text class="lbl" x="280" y="68" text-anchor="middle">nouvelle enquête</text><g class="st"><path d="M20 80 L340 80"/><path d="M332 75 L340 80 L332 85"/></g><text class="lbl" x="30" y="102">TTL = 3600 s</text><text class="lbl" x="340" y="102" text-anchor="end">temps</text></svg>

Chaque réponse porte un **TTL**, une durée de vie en secondes. Tant qu’il court, le résolveur répond de mémoire. Après un changement d’adresse, l’ancienne peut **traîner jusqu’à expiration** : on baisse donc le TTL avant une migration.

# Quiz

? Combien de noms de serveurs racine le DNS compte-t-il ? {devine}
- [x] 13
- [ ] 1
- [ ] 256
- [ ] 1 024
> De a à m. Derrière chaque nom, l’anycast répartit de nombreuses copies dans le monde.

? Remets dans l’ordre les serveurs que le résolveur interroge.
1. Un serveur racine
2. Le serveur du .be
3. Le serveur qui fait autorité pour le domaine
> On descend l’arbre de droite à gauche du nom : « . », puis « be », puis « dnsbelgium ».

? Une nouvelle adresse IP est visible partout dès la seconde où on la change.
= faux
> Les résolveurs gardent l’ancienne réponse jusqu’à la fin de son TTL. D’où la baisse du TTL avant une migration.

? En quelle année Paul Mockapetris invente-t-il le DNS ?
~ 1983 min=1960 max=2000 pas=1 tol=3
> Ses deux RFC paraissent en novembre 1983. Jusque-là, un seul fichier HOSTS.TXT faisait office d’annuaire.
