---
id: compression
theme: tech
num: 6
titre: Ce que le JPEG jette sans que tu le voies
accroche: Une photo peut perdre l’essentiel de ses données sans que ton œil s’en aperçoive. Que sacrifie-t-on en premier ?
---

## Compresser, c’est soit tout garder, soit tricher avec tes sens.

<svg viewBox="0 0 360 116" role="img" aria-label="Taille d’un même morceau : WAV 100 %, FLAC environ 50 à 70 %, MP3 à 128 kbit/s environ 9 %"><text class="lbl" x="10" y="29">CD (WAV)</text><text class="lbl" x="10" y="65">FLAC</text><text class="lbl" x="10" y="101">MP3 128k</text><rect class="soft" x="90" y="14" width="200" height="20" rx="2"/><rect class="f3" x="90" y="50" width="120" height="20" rx="2"/><rect class="f5" x="90" y="86" width="18" height="20" rx="2"/><text class="lbl ink" x="296" y="29">100 %</text><text class="lbl ink" x="216" y="65">≈ 50 à 70 %</text><text class="lbl ink" x="114" y="101">≈ 9 %, avec perte</text></svg>

**Sans perte**, on retrouve chaque bit à l’identique : ZIP, PNG, **FLAC**. On ne fait qu’exploiter les répétitions. **Avec perte**, on jette ce que nos sens remarquent mal : JPEG, MP3. Le gain est bien plus grand.

## 1992 : le JPEG sépare la lumière de la couleur.

<svg viewBox="0 0 360 130" role="img" aria-label="Pour un bloc, 16 valeurs de luminosité mais seulement 4 valeurs de couleur"><rect class="soft" x="40" y="12" width="88" height="88"/><g class="ln"><line x1="62" y1="12" x2="62" y2="100"/><line x1="84" y1="12" x2="84" y2="100"/><line x1="106" y1="12" x2="106" y2="100"/><line x1="40" y1="34" x2="128" y2="34"/><line x1="40" y1="56" x2="128" y2="56"/><line x1="40" y1="78" x2="128" y2="78"/></g><rect class="f2" x="220" y="12" width="44" height="44"/><rect class="f3" x="264" y="12" width="44" height="44"/><rect class="f4" x="220" y="56" width="44" height="44"/><rect class="f1" x="264" y="56" width="44" height="44"/><text class="lbl ink" x="84" y="120" text-anchor="middle">luminosité : 16</text><text class="lbl ink" x="264" y="120" text-anchor="middle">couleur : 4</text></svg>

Notre œil distingue mieux les **variations de luminosité** que celles de couleur. Le JPEG, norme de **1992**, sépare donc les deux, puis garde souvent la couleur **à demi-résolution** dans chaque sens : un quart des points.

## Blocs de 8×8 : les détails fins partent en premier.

<svg viewBox="0 0 360 124" role="img" aria-label="Bloc de 8 sur 8 : les motifs lisses en haut à gauche sont gardés, les motifs fins sont effacés"><rect class="soft" x="30" y="14" width="96" height="96"/><polygon class="acc" points="30,14 90,14 30,74"/><g class="ln"><line x1="42" y1="14" x2="42" y2="110"/><line x1="54" y1="14" x2="54" y2="110"/><line x1="66" y1="14" x2="66" y2="110"/><line x1="78" y1="14" x2="78" y2="110"/><line x1="90" y1="14" x2="90" y2="110"/><line x1="102" y1="14" x2="102" y2="110"/><line x1="114" y1="14" x2="114" y2="110"/><line x1="30" y1="26" x2="126" y2="26"/><line x1="30" y1="38" x2="126" y2="38"/><line x1="30" y1="50" x2="126" y2="50"/><line x1="30" y1="62" x2="126" y2="62"/><line x1="30" y1="74" x2="126" y2="74"/><line x1="30" y1="86" x2="126" y2="86"/><line x1="30" y1="98" x2="126" y2="98"/></g><rect class="acc" x="150" y="30" width="12" height="12"/><text class="lbl ink" x="170" y="41">motifs lisses gardés</text><rect class="soft" x="150" y="70" width="12" height="12"/><text class="lbl ink" x="170" y="81">motifs fins effacés</text><text class="lbl" x="150" y="110">un bloc de 8×8</text></svg>

L’image est découpée en **blocs de 8×8 pixels**. Chaque bloc est décrit comme une somme de motifs, du plus lisse au plus fin (la DCT). Les plus fins, les **hautes fréquences**, sont arrondis grossièrement ou effacés.

## Le MP3 efface ce que d’autres sons cachent.

<svg viewBox="0 0 360 132" role="img" aria-label="Un son fort crée un seuil de masquage : les sons faibles voisins sont masqués, un son éloigné reste entendu"><rect class="acc" x="146" y="20" width="8" height="90"/><path class="sta" d="M60 110 L150 30 L300 110"/><rect class="soft" x="116" y="80" width="8" height="30"/><rect class="soft" x="196" y="85" width="8" height="25"/><rect class="ink" x="316" y="75" width="8" height="35"/><line class="st" x1="20" y1="110" x2="340" y2="110"/><text class="lbl ink" x="150" y="14" text-anchor="middle">son fort</text><text class="lbl acc" x="200" y="40">seuil de masquage</text><text class="lbl" x="20" y="126">fréquence</text><text class="lbl" x="160" y="126" text-anchor="middle">masqués</text><text class="lbl ink" x="320" y="126" text-anchor="middle">entendu</text></svg>

Un son fort **masque** les sons plus faibles de fréquence voisine. Le MP3 code grossièrement ce que tu n’entendrais pas : à **128 kbit/s**, il pèse environ **onze fois moins** qu’un CD.

# Quiz

? Que le JPEG simplifie-t-il en premier dans une photo ? {devine}
- [x] La finesse des couleurs
- [ ] La luminosité
- [ ] Le nombre de pixels
- [ ] Le contraste
> L’œil voit moins bien les détails de couleur que ceux de luminosité : on garde souvent un point de couleur pour quatre pixels.

? Un fichier FLAC permet de retrouver exactement le son d’origine.
= vrai
> Comme le PNG pour les images, le FLAC est sans perte : il ne fait qu’exploiter les répétitions.

? Un MP3 à 128 kbit/s pèse combien de fois moins qu’un CD ?
~ 11 min=1 max=30 pas=1 tol=2 unité=fois
> Un CD débite 1 411 kbit/s : 1 411 / 128 ≈ 11.

? Quelle taille ont les blocs que découpe le JPEG ?
- [x] 8 × 8 pixels
- [ ] 2 × 2 pixels
- [ ] 64 × 64 pixels
- [ ] 1 000 × 1 000 pixels
> Trop compressée, une image JPEG laisse d’ailleurs apparaître ces petits carrés.
