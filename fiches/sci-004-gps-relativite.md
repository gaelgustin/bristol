---
id: gps-relativite
theme: sciences
num: 4
titre: Sans Einstein, ton GPS se perdrait
accroche: Les horloges des satellites GPS ne battent pas au même rythme que les nôtres. Dans quel sens ?
---

## Le GPS mesure des distances avec des horloges.

<svg viewBox="0 0 360 140" role="img" aria-label="Trois satellites envoient leurs signaux vers un récepteur sur la Terre"><path class="st" d="M10 140 Q180 90 350 140"/><g class="acc"><rect x="50" y="25" width="20" height="12"/><rect x="170" y="15" width="20" height="12"/><rect x="290" y="30" width="20" height="12"/></g><line class="ln" x1="60" y1="37" x2="178" y2="112"/><line class="ln" x1="180" y1="27" x2="180" y2="110"/><line class="ln" x1="300" y1="42" x2="182" y2="112"/><circle class="ink" cx="180" cy="115" r="5"/><text class="lbl" x="192" y="72">20 200 km</text><text class="lbl" x="192" y="112">toi</text></svg>

Une trentaine de satellites tournent à **20 200 km** d’altitude, chacun avec des **horloges atomiques**. Ton téléphone mesure le temps mis par leurs signaux : une erreur d’**une microseconde** décale ta position d’environ **300 mètres**.

## La vitesse retarde l’horloge, la gravité faible l’avance.

<svg viewBox="0 0 360 140" role="img" aria-label="Effets sur l’horloge : moins 7, plus 45, bilan plus 38 microsecondes par jour"><rect class="f5" x="50" y="80" width="60" height="10.5"/><rect class="f3" x="150" y="12.5" width="60" height="67.5"/><rect class="acc" x="250" y="23" width="60" height="57"/><line class="st" x1="30" y1="80" x2="340" y2="80"/><text class="lbl" x="10" y="20">µs par jour</text><text class="lbl" x="80" y="130" text-anchor="middle">vitesse −7</text><text class="lbl" x="180" y="130" text-anchor="middle">gravité +45</text><text class="lbl" x="280" y="130" text-anchor="middle">bilan +38</text></svg>

À près de **14 000 km/h**, l’horloge du satellite **retarde d’environ 7 µs par jour** : c’est la relativité restreinte. Mais là-haut, la gravité est plus faible, et la relativité générale la fait **avancer d’environ 45 µs**.

## Bilan : 38 microsecondes d’avance chaque jour.

<svg viewBox="0 0 360 140" role="img" aria-label="L’erreur de position grandit d’environ 11 km par jour sans correction"><polyline class="st" points="40,15 40,110 320,110"/><line class="sta" x1="40" y1="110" x2="310" y2="21"/><g class="acc"><circle cx="130" cy="80.4" r="4"/><circle cx="220" cy="50.7" r="4"/><circle cx="310" cy="21" r="4"/></g><text class="lbl" x="48" y="20">erreur</text><text class="lbl" x="140" y="96">≈ 11 km</text><text class="lbl" x="230" y="66">≈ 23 km</text><text class="lbl" x="300" y="14" text-anchor="end">≈ 34 km</text><text class="lbl" x="130" y="128" text-anchor="middle">jour 1</text><text class="lbl" x="220" y="128" text-anchor="middle">jour 2</text><text class="lbl" x="310" y="128" text-anchor="middle">jour 3</text></svg>

38 µs, c’est minuscule. Mais à 300 m par microseconde, sans correction, les positions dériveraient d’**une dizaine de kilomètres par jour**, et l’erreur **s’accumulerait** jour après jour.

## Les horloges sont déréglées exprès avant le lancement.

<svg viewBox="0 0 360 110" role="img" aria-label="Fréquence réglée un peu trop basse au sol, juste une fois en orbite"><text class="lbl" x="90" y="16" text-anchor="middle">réglage au sol</text><text class="lbl" x="270" y="16" text-anchor="middle">en orbite, vu d’ici</text><rect class="st" x="10" y="25" width="160" height="50"/><rect class="st" x="190" y="25" width="160" height="50"/><text class="lbl ink" x="90" y="55" text-anchor="middle">10,22999999543 MHz</text><text class="mono acc" x="270" y="57" text-anchor="middle">10,23 MHz</text><line class="st" x1="172" y1="50" x2="188" y2="50"/><path class="st" d="M183 45 L188 50 L183 55"/><text class="lbl" x="180" y="100" text-anchor="middle">relativité compensée</text></svg>

Les ingénieurs règlent la fréquence des horloges **un poil trop basse** avant le lancement : une fois en orbite, elles battent juste, vues du sol. Chaque trajet guidé par GPS **applique donc la relativité d’Einstein**.

# Quiz

? Sans correction, les horloges des satellites GPS, par rapport aux nôtres… {devine}
- [x] Avancent
- [ ] Retardent
- [ ] Restent parfaitement à l’heure
- [ ] Avancent le jour et retardent la nuit
> La gravité plus faible fait gagner environ 45 µs par jour, la vitesse en fait perdre 7 : bilan, une avance.

? Combien de microsecondes d’avance prennent-elles par jour ?
~ 38 min=0 max=100 pas=1 tol=3 unité=µs
> Environ 38 µs : 45 gagnées par la gravité moins 7 perdues par la vitesse.

? Quel effet fait retarder l’horloge du satellite ?
- [x] Sa vitesse
- [ ] La gravité plus faible en altitude
- [ ] Le froid de l’espace
- [ ] Le rayonnement du soleil
> C’est la relativité restreinte : une horloge en mouvement bat plus lentement.

? Une erreur d’une microseconde décale la position d’environ 300 mètres.
= vrai
> Les signaux voyagent à la vitesse de la lumière : 300 000 km par seconde, donc 300 m par microseconde.
