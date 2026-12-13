# ARG/OS — desplegament estàtic (GitHub Pages i Neocities)

**Important:** ARG/OS és una web estàtica. No necessita PHP, Node.js, una API, una base de dades ni autenticació per funcionar. Node.js només s'utilitza al desenvolupament per comprovar i preparar la versió publicable.

## Vista prèvia en local

Des de l'arrel del repositori:

    python -m http.server 8000

Visita http://localhost:8000/ . No obris index.html mitjançant file://, perquè el navegador acostuma a bloquejar la càrrega de programs.json amb fetch en aquest protocol.

## Crear la versió per publicar

Amb Node.js >=20:

    npm run ci

El resultat és el directori **dist/**, que inclou:
- index.html, programs.json i system/ (interfície ARG/OS).
- programs/atc-os/ (compilació estàtica de la miniapp amb tots els seus recursos).
- els HTML individuals declarats al catàleg i els recursos addicionals inclosos explícitament a publicAssets.
- .nojekyll per a GitHub Pages (innocu per a Neocities).

**Cal publicar el contingut de dist/ a l'arrel del lloc**, no el directori dist/ com una subcarpeta. Mantén exactament les rutes de fitxers i subcarpetes.

## GitHub Pages

El workflow existent compila dist/. No cal canviar res en els enllaços perquè tots són **relatius** (index.html, programs.json, system/*, programs/*), i funcionen tant en un domini propi com sota la ruta /arg-os/.

## Neocities

1. Compila amb npm run ci.
2. Puja index.html, programs.json, system/ i programs/ en la mateixa estructura que apareix a dist/.
3. Comprova l'arrencada i obre un programa de cada categoria.
4. Comprova que els botons «Descargar HTML» creen una descàrrega, no un error 404.
5. Les aplicacions no necessiten canvi de rutes entre GitHub Pages i Neocities; **no** utilitzis URLs absolutes de tcardell.github.io ni de Neocities dins del catàleg.
6. GitHub i Neocities no es sincronitzen automàticament. Torna a publicar dist/ a Neocities després de cada versió aprovada.

L'API de Neocities no és necessària per executar la web. Les preferències guardades al navegador són diferents entre dominis. SISFQ fa servir recursos de tercers: el HTML es pot descarregar, però necessita connexió a Internet per carregar la interfície completa.

## Distribució per a professorat

Cada entrada del catàleg pot incloure:
- entry: ruta de la miniapp o enllaç directe.
- download: ruta d'un HTML individual quan es pot distribuir complet.
- publicAssets: llista opcional de fitxers o carpetes que també s'han de publicar.
- name.ca / name.es i description.ca / description.es.

El simulador AtC/OS és una aplicació de múltiples fitxers. No oferim una descàrrega incorrecta del seu index.html sol; si es vol distribuir, preparem un ZIP amb tots els arxius de programs/atc-os/.

## Contingut reservat

No incloure verificadors interns, claus ni documents docents reservats al repositori públic ni a dist/. Ocultar-los en la interfície NO els protegeix. L'espai de professorat d'ARG/OS és una biblioteca pública, no un sistema de login privat.

## Controls abans d'una publicació

- Arrencada omissible i preferència de moviment reduït.
- CA per defecte / ES amb botó d'idioma.
- Icones de totes les aplicacions, descripcions i enllaços funcionals.
- Moure, redimensionar, maximitzar, minimitzar i tancar finestres.
- AtC/OS executat dins del portal, i directament fora del portal.
- Descàrregues, rutes i visor en navegadors mòbils.
- Proves npm run ci i inspecció humana d'almenys una sessió completa d'AtC/OS.

## Evolució

Aquesta és la primera iteració artística funcional (fase 1 / 2). La interfície es perfeccionarà en etapes sense reescriure les aplicacions originals. El repositori TC-HQ original no s'ha modificat.

## Ruta de Serigrafia v3.2.1

L'aplicació `programs/serigrafia/Ruta_Serigrafia.html` s'inclou automàticament al build estàtic (no requereix llibreries ni connexió a internet). La documentació tècnica Markdown original es conserva a GitHub com a material de manteniment, però no forma part del build publicat. Des de la fitxa d'ARG/OS es pot executar l'HTML dins d'una finestra, obrir-lo en una pestanya o descarregar-lo.

**Important en canviar de domini:** abans de passar de GitHub Pages a Neocities, exporta la sessió de Serigrafia i importa-la al nou domini. El `localStorage` no es comparteix entre orígens i el programa fa servir `serigrafia-ruta-v3.1`.
