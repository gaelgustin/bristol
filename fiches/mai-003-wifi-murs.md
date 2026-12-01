---
id: wifi-murs
theme: maison
num: 3
titre: Ce qui arrête ton Wi-Fi
accroche: Le même routeur émet deux réseaux. L’un traverse bien mieux les murs que l’autre : devine lequel.
---

## Le 2,4 GHz porte plus loin, le 5 GHz va plus vite.

<svg viewBox="0 0 360 120" role="img" aria-label="Depuis le routeur, le signal 2,4 GHz traverse trois murs, le 5 GHz s’arrête après deux"><rect class="ink" x="10" y="45" width="30" height="30"/><rect class="soft" x="118" y="10" width="10" height="100"/><rect class="soft" x="198" y="10" width="10" height="100"/><rect class="soft" x="278" y="10" width="10" height="100"/><text class="lbl acc" x="55" y="30">2,4 GHz</text><line class="sta" x1="45" y1="40" x2="340" y2="40"/><path class="sta" fill="none" d="M332 34 L340 40 L332 46"/><text class="lbl" x="55" y="100">5 GHz</text><line class="s4" x1="45" y1="80" x2="250" y2="80"/><path class="s4" fill="none" d="M242 74 L250 80 L242 86"/></svg>

Ta box émet souvent sur **deux bandes**. Le 2,4 GHz traverse mieux les murs et couvre plus loin. Le 5 GHz offre des canaux plus larges, donc **plus de débit**, mais **s’affaiblit plus vite** avec la distance et les obstacles.

## Béton armé, métal et eau sont les pires obstacles.

<svg viewBox="0 0 360 120" role="img" aria-label="Affaiblissement croissant : plâtre, brique, béton armé, métal ou miroir"><text class="lbl" x="10" y="24">plâtre</text><rect class="f3" x="125" y="10" width="30" height="18"/><text class="lbl" x="10" y="52">brique</text><rect class="f6" x="125" y="38" width="90" height="18"/><text class="lbl" x="10" y="80">béton armé</text><rect class="f4" x="125" y="66" width="170" height="18"/><text class="lbl" x="10" y="108">métal, miroir</text><rect class="f5" x="125" y="94" width="225" height="18"/></svg>

Une cloison en plâtre laisse presque tout passer, la brique freine déjà. Le **béton armé** absorbe beaucoup, et son treillis d’acier réfléchit. Le **métal**, même le dos d’un miroir, renvoie les ondes. L’**eau** les absorbe : aquarium, radiateur, nos corps.

## Ton micro-ondes chauffe sur la même bande que ta box.

<svg viewBox="0 0 360 105" role="img" aria-label="Bande 2,40 à 2,50 GHz : canaux Wi-Fi 1, 6 et 11, et le four à micro-ondes vers 2,45 GHz"><text class="lbl" x="30" y="34">canaux Wi-Fi</text><text class="lbl acc" x="190" y="34">micro-ondes</text><rect class="soft" x="33" y="50" width="66" height="30"/><rect class="soft" x="108" y="50" width="66" height="30"/><rect class="soft" x="183" y="50" width="66" height="30"/><rect class="f5" x="176" y="22" width="8" height="58"/><text class="lbl ink" x="66" y="70" text-anchor="middle">1</text><text class="lbl ink" x="141" y="70" text-anchor="middle">6</text><text class="lbl ink" x="225" y="70" text-anchor="middle">11</text><line class="st" x1="30" y1="80" x2="330" y2="80"/><text class="lbl" x="30" y="97" text-anchor="middle">2,40</text><text class="lbl" x="180" y="97" text-anchor="middle">2,45 GHz</text><text class="lbl" x="330" y="97" text-anchor="middle">2,50</text></svg>

Le four travaille vers **2,45 GHz**, au cœur de la bande Wi-Fi 2,4 GHz. Son blindage laisse filer un peu de rayonnement, sans danger, mais assez pour **brouiller** une connexion proche quand il tourne. Le 5 GHz n’est pas touché.

## Place le routeur au centre, en hauteur, à découvert.

<svg viewBox="0 0 360 125" role="img" aria-label="Plan : routeur dans un coin, la moitié de la couverture sort de la maison ; routeur au centre, la couverture reste dedans"><circle class="f2" cx="58" cy="43" r="35"/><circle class="f2" cx="260" cy="65" r="35"/><rect class="st" fill="none" x="50" y="35" width="100" height="60"/><rect class="st" fill="none" x="210" y="35" width="100" height="60"/><circle class="ink" cx="58" cy="43" r="5"/><circle class="ink" cx="260" cy="65" r="5"/><text class="lbl" x="100" y="118" text-anchor="middle">dans un coin</text><text class="lbl acc" x="260" y="118" text-anchor="middle">au centre</text></svg>

Les ondes partent dans toutes les directions : un routeur dans un coin arrose surtout le jardin. **Au centre**, en **hauteur**, loin des placards métalliques et de l’aquarium. Pour plusieurs étages en béton, un système **maillé** (mesh) aide.

# Quiz

? Quelle bande Wi-Fi traverse le mieux les murs ? {devine}
- [x] Le 2,4 GHz
- [ ] Le 5 GHz
- [ ] Les deux exactement pareil
- [ ] Aucune ne traverse un mur
> Le 5 GHz va plus vite de près, le 2,4 GHz tient mieux la distance et les obstacles.

? Le dos argenté d’un miroir peut renvoyer le signal Wi-Fi.
= vrai
> C’est une fine couche de métal : elle réfléchit les ondes comme la lumière.

? Vers quelle fréquence travaille un four à micro-ondes ?
~ 2.45 min=1 max=6 pas=0.05 tol=0.1 unité=GHz
> 2,45 GHz, en plein dans la bande Wi-Fi 2,4 GHz : d’où les coupures pendant le réchauffage.

? Range ces cloisons, de celle qui laisse le mieux passer le Wi-Fi à celle qui le bloque le plus.
1. Cloison en plâtre
2. Mur de briques
3. Béton armé
> Le béton armé cumule deux effets : la masse du béton absorbe, l’acier réfléchit.
