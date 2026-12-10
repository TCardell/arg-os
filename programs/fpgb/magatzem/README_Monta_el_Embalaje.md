# Munta l’embalatge / Monta el embalaje — Fitxer tècnic de manteniment

**Versió documentada:** V2.6 · Informe / Google Sites  
**Fitxer principal:** `Monta_el_embalaje_V2_6_Informe_Sites.html`  
**Data de revisió:** 03/11/2026  
**Mòdul:** Operacions de magatzem en indústries gràfiques (3126) · ARG11-A  
**Finalitat d’aquest README:** ajudar una futura instància de ChatGPT, una altra IA o una persona tècnica a comprendre el programa, modificar-ne continguts i puntuacions, diagnosticar incidències i publicar-ne versions noves sense haver de redescobrir-ne tota la lògica.

> **Font de veritat:** el fitxer HTML V2.6 indicat més amunt. Aquest README descriu la implementació examinada; no és una especificació de funcions futures ni una garantia de comportament en tots els navegadors o Google Sites.

---

## 1. Fitxers del sistema

### 1.1. Joc principal

`Monta_el_embalaje_V2_6_Informe_Sites.html`

És **un únic HTML autònom** destinat a l’alumnat. Inclou:

- pantalla d’inici amb nom, grup, idioma, dificultat i nombre de rondes;
- joc de cartes interactiu de productes, envasos, embalatges i protectors;
- 30 situacions especials possibles;
- puntuació automàtica amb retroacció i missatges humorístics;
- canvi d’idioma castellà/català i tema clar/fosc;
- resultats finals i historial de les rondes;
- dues sortides per a l’informe: **PDF descarregable** i **document imprimible en pestanya independent**.

No necessita servidor, base de dades, instal·lació, compte d’usuari ni llibreries carregades per Internet.

### 1.2. Recursos relacionats, però independents

La versió física de cartes, la presentació de situacions i el marcador col·lectiu en Excel són materials educatius relacionats. **No formen part del codi ni són necessaris per executar aquest HTML.**

No hi ha en aquesta versió un panell docent separat, un verificador privat de resultats ni un servei que rebi qualificacions.

---

## 2. Arquitectura general

Tecnologies utilitzades:

- HTML5 per a la interfície;
- CSS inclòs al mateix fitxer, amb variables per als temes;
- JavaScript pur per a l’estat, la lògica de cartes i la correcció;
- emojis i símbols integrats en les dades com a icones;
- `Blob`, `URL.createObjectURL()` i una implementació pròpia de PDF per a la descàrrega;
- `window.open()` i `window.print()` com a alternativa d’impressió.

**No s’utilitzen** `fetch()`, llibreries PDF externes, framework JavaScript, servidor, cookies pròpies ni `localStorage` per desar les partides. L’estat d’una partida es conserva a la memòria de la pàgina; tancar-la o recarregar-la pot fer perdre els resultats.

La variable global principal de l’estat és `st`. Algunes preferències es gestionen amb les variables `lang`, `theme` i `gameMode`.

---

## 3. Dades del joc

| Conjunt | Variable JavaScript | Quantitat actual | Estructura |
|---|---|---:|---|
| Productes | `products` | **36** | 1 objecte per producte |
| Materials d’envàs/embalatge/protecció | `pack` | **30 tipus** | 2 còpies físiques lògiques: **60 cartes** |
| Situacions especials | `situations` | **30** | 1 objecte per situació |
| Idiomes | `T`, `bi()` | **2** | `es`, `ca` |

Comptatges contrastats amb l’HTML de la V2.6.

### 3.1. Productes

Cada producte té `id`, `icon`, `name` bilingüe i **3 necessitats** (`needs`). Exemple conceptual:

```javascript
{
  id: 'posterA2',
  icon: '🖼️',
  name: {es: 'Póster A2', ca: 'Pòster A2'},
  needs: ['no_doblar', 'humedad', 'superficie']
}
```

Les necessitats són etiquetes internes (*tags*), no textos visibles directament. Els textos es defineixen a `NEEDS`.

### 3.2. Envasos i embalatges

Cada material de `pack` conté:

| Camp | Funció |
|---|---|
| `id` | Identificador estable del tipus de carta |
| `icon` | Emoji o símbol de la carta |
| `name` | Nom en castellà/català |
| `kind` | `primary`, `secondary`, `tertiary` o `protector` |
| `level` | 1 primari; 2 secundari; 3 terciari; 0 element protector |
| `cost` | Cost abstracte per a algunes situacions de pressupost |
| `tags` | Propietats que pot aportar a una combinació |

Exemples de propietats: `golpes`, `humedad`, `movimiento`, `apilable`, `presentacion`, `recyclable`, `reusable`, `compact`, `quick` o `closed`.

**Important:** `cost` és un valor de joc, no un preu comercial. A més, un material protector no és obligatòriament un envàs primari, secundari o terciari; per això té `level: 0`.

### 3.3. Situacions

Cada situació inclou `id`, `icon`, `title`, `desc`, `req` i, opcionalment, `custom`.

- `req` indica les propietats que cal aportar per adaptar-s’hi.
- `custom` activa criteris especials a `sitScore()` per a casos com `eco`, `budget`, `compact`, `minimal` i `quick`.

Les situacions no es repeteixen dins d’una partida normal de 4, 6 o 8 rondes; `drawSit()` conserva els identificadors utilitzats fins a esgotar el banc.

---

## 4. Configuració inicial

A la pantalla d’inici es pot establir:

- **Nom de l’alumne/a:** camp lliure; si queda en blanc, s’utilitza una denominació genèrica.
- **Grup/classe:** camp opcional.
- **Nombre de rondes:** 4, 6 o 8; valor inicial **6**.
- **Idioma:** castellà o català.
- **Dificultat:** `normal` o `challenge` (mode repte).
- **Tema:** clar o fosc.

`startGame()` inicialitza el nou estat, crea les baralles i actualitza el marcador. El màxim global és `MAX * 8` punts.

---

## 5. Modes de dificultat

### Mode normal

Es mostren:

- les **3 necessitats** de cada carta de producte;
- fins a **4 característiques** de cada carta de material (`c.tags.slice(0,4)`);
- la categoria del material (primari, secundari, terciari o protecció).

Aquesta informació també es mostra en la fase de descart.

### Mode repte

S’oculten les necessitats del producte i les característiques dels materials, però **els noms, les icones i les categories de les cartes continuen visibles**. El càlcul dels punts és el mateix que en el mode normal.

El mode s’escull amb `setMode()` i es conserva a `st.mode` durant la partida.

---

## 6. Mecànica d’una ronda

1. Es reparteixen **2 cartes de producte** i **10 cartes de materials**.
2. Es revela una **situació especial**.
3. L’alumne tria **un producte**.
4. Selecciona els materials que vulgui de la mà; l’ordre de selecció determina la cadena visual des del producte cap enfora.
5. Pot desmarcar cartes individualment o utilitzar **«Quitar embalajes / Llevar embalatges»** per netejar la selecció de materials.
6. Prem **«Preparar pedido / Preparar comanda»**.
7. La puntuació i la pantalla de resultats apareixen **immediatament**, sense una espera simulada d’anàlisi.
8. En continuar, es consumeix el producte elegit i les cartes utilitzades.
9. Pot descartar fins a **3 materials no utilitzats** i, opcionalment, el producte restant.
10. Es reposa la mà fins a **10 materials i 2 productes** i comença una situació nova.

El valor de `st.phase` distingeix almenys `play`, `discard` i `end`.

### Gestió de les baralles

- `freshPacks()` crea **dues còpies de cada material**, diferenciades per `uid`.
- `refillProducts()` i `refillCards()` completen les mans.
- Les cartes usades o descartades passen a piles de descart (`pDiscard` / `cDiscard`).
- Quan s’esgota una baralla, es pot **barrejar i reutilitzar la pila de descart**.

Això és important: una carta «gastada» desapareix de la mà actual, però no necessàriament de tota la partida.

---

## 7. Puntuació automàtica

**Màxim: 8 punts per ronda.**

| Criteri | Punts | Implementació |
|---|---:|---|
| Necessitats del producte | 0–3 | +1 per cadascuna de les tres necessitats present a les propietats combinades |
| Adaptació a la situació | 0–2 | `sitScore()` compara les propietats amb `req`, amb excepcions `custom` |
| Ordre lògic | 0–1 | `chain()` comprova que els nivells 1, 2 i 3 no retrocedeixin |
| Sense material innecessari | 0–1 | `waste()` comprova rellevància dels materials i un límit de 5 cartes |
| Eficiència | 0–1 | `efficiency()` premia resoldre correctament amb poques cartes |
| **TOTAL** | **8** | Suma dels cinc apartats |

### 7.1. Necessitats del producte

`tags()` construeix la unió de les propietats de totes les cartes escollides. Es comparen amb les tres necessitats del producte. **No existeix una única cadena de materials predefinida com a solució correcta.**

### 7.2. Situació especial

`siteScore()` **no** és el nom de la funció: el nom exacte és **`sitScore()`**.

Per una situació amb diversos requisits:

- tots complerts: **2 punts**;
- com a mínim un, però no tots: **1 punt**;
- cap: **0 punts**.

Quan només hi ha un requisit, es donen 2 punts si es compleix i 0 si no. Els tipus `custom` poden modificar aquesta regla, per exemple penalitzant l’ús de plàstic en una situació ecològica o valorant el cost abstracte.

### 7.3. Ordre de les cartes

`chain()` ignora els materials amb `level: 0` i comprova que la resta apareguin en ordre no decreixent: **1 → 2 → 3**. No obliga a utilitzar els tres nivells.

### 7.4. Elements innecessaris

`waste()` verifica que cada carta aporti almenys una propietat considerada rellevant per al producte, la situació o una utilitat logística general, i exigeix **5 cartes o menys**.

### 7.5. Eficiència

`efficiency()` atorga un punt si:

```text
(necesitats >= 2 I situació >= 1 I cartes <= 3)
O
(necesitats == 3 I situació == 2 I cartes <= 4)
```

### Criteri pedagògic i limitacions

La valoració és una **heurística didàctica basada en etiquetes**, no una simulació física d’embalatge: no calcula dimensions, resistències reals, humitat relativa, preus ni capacitat mecànica. Un resultat alt indica bona adequació al model del joc, **no garanteix que l’embalatge sigui professionalment segur**. La puntuació està pensada com a retroacció formativa, no com a qualificació oficial automàtica.

---

## 8. Retroacció, reaccions i assoliments

Després de cada avaluació:

- `reaction()` selecciona una resposta variable i amb humor segons la puntuació i la quantitat de cartes;
- `feedbackText()` explica necessitats cobertes, mancances, situació, ordre i eficiència;
- `achievementFor()` pot generar assoliments com **Minimalista**, **Comanda perfecta**, **Ecoembalador** o **A prova de cops**.

Les frases existeixen en castellà i català. La retroacció és immediata: **no hi ha animació fictícia d’«analitzant la comanda»**.

Per crear reaccions noves, modificar el contingut bilingüe de `reaction()` i comprovar que no contradigui la puntuació real.

---

## 9. Idiomes

Idiomes disponibles:

- `es` — castellà;
- `ca` — català.

Elements clau:

| Element | Funció |
|---|---|
| `T` | Diccionari de textos de la interfície |
| `bi(es, ca)` | Crea valors bilingües per a productes, situacions i etiquetes |
| `tx(valor)` | Retorna el text corresponent a l’idioma actiu |
| `tr(clau)` | Resol claus del diccionari `T` |
| `NEEDS` | Etiquetes de necessitats |
| `PACK_FEATURES` | Descripcions de característiques dels materials |
| `setLang()` | Actualitza idioma, etiquetes i components dinàmics |
| `toggleLang()` | Canvia de `es` a `ca`, i a l’inrevés |

El selector és visible a l’inici. A la partida hi ha un botó que canvia l’idioma. La versió estable fa servir `toggleLang()` i una referència explícita `window.currentGameLanguage` per evitar els problemes previs del botó en un `iframe`.

**Punt de manteniment:** les files de `st.history` desen noms de producte, situació i materials **ja traduïts en el moment de la ronda**. Si es canvia d’idioma més tard, l’historial anterior pot continuar en l’idioma original; per traduir-lo retrospectivament caldria guardar els `id` de les cartes i resoldre els noms en generar l’informe.

---

## 10. Tema visual

Dos temes:

- clar (variables CSS de `:root`);
- fosc (`body.dark`).

`toggleTheme()` commuta el tema. La preferència es manté mentre la pàgina estigui oberta; la V2.6 no implementa persistència amb `localStorage`.

---

## 11. Resultat final i informe

`endGame()` prepara el resum després de la darrera ronda i mostra:

- nom i grup;
- puntuació acumulada sobre `MAX * 8` i percentatge;
- resultats totals de cadascun dels cinc criteris;
- dos punts forts i dos aspectes a millorar;
- historial de rondes amb producte, situació i puntuació;
- accés a l’informe imprimible i a la descàrrega directa.

`reportComments()` ordena els **cinc percentatges relatius** de criteri: els dos millors es presenten com a punts forts i els dos darrers com a aspectes a millorar. És una comparació relativa, de manera que una categoria «forta» pot no tenir una puntuació absoluta elevada.

La variable `st.history` també conserva la **cadena de materials seleccionats**, utilitzada en els informes detallats.

### Dades personals

El nom i el grup no s’envien a cap servidor des del codi del joc. Queden en memòria i poden aparèixer al fitxer PDF que l’alumne guardi o comparteixi. La gestió posterior d’aquests fitxers queda fora del programa.

---

## 12. PDF: la correcció important de Google Sites

### Problema original

Quan el joc s’incrusta a Google Sites, queda dins un **`iframe`**. En aquest context el navegador pot restringir diàlegs d’impressió, finestres emergents o descàrregues. Per això el sistema inicial basat només en `window.print()` podia fallar dins Sites encara que funcionàs obrint l’HTML directament.

### Solució de la V2.6: dues vies independents

**A. Descàrrega directa del PDF** — `printGameReport()`:

1. `createGamePdf()` construeix un **PDF real** en memòria, sense biblioteca externa ni finestra d’impressió;
2. es crea un `Blob` de tipus `application/pdf`;
3. `URL.createObjectURL()` en genera una URL local temporal;
4. es crea un enllaç `<a>` amb atribut `download` i s’activa mitjançant una acció de l’usuari;
5. s’ofereix també un enllaç alternatiu per **obrir el PDF en una altra pestanya** si la baixada és restringida.

Nom del fitxer generat:

```text
Informe_Monta_el_embalaje_<nom_normalitzat>.pdf
```

**B. Pestanya independent per imprimir** — `openPrintableReport()`:

1. obre `about:blank` amb `window.open()` **dins el clic real** de l’usuari;
2. prepara un document imprimible amb `buildPrintReport()`;
3. escriu el contingut a la nova pestanya;
4. intenta activar `print()` i manté un **botó d’impressió visible** per a l’activació manual;
5. en imprimir, l’usuari pot seleccionar «Guardar como PDF / Desar com a PDF».

Aquesta segona via depèn de la política de finestres emergents del navegador; si es bloqueja, el programa mostra un avís i permet intentar la descàrrega directa.

### Detalls del PDF intern

`createGamePdf()` genera PDF **1.4**, pàgines de mida **A4**, objectes PDF i taula `xref` manualment. Inclou **Helvetica i Helvetica-Bold**, amb codificació WinAnsi per als accents habituals en català/castellà; les pàgines addicionals es generen quan l’historial no cap a la primera.

La funció `cp()` simplifica fletxes i alguns símbols; els emojis no es conserven com a il·lustracions al PDF. Alguns caràcters Unicode no admesos poden acabar representats amb `?`. És una limitació de la implementació compacta, no del contingut original del joc.

**No confondre** l’opció de descàrrega directa amb un simple fitxer `.html` reanomenat `.pdf`: el primer conté bytes PDF reals.

---

## 13. Google Sites i comportament del desplaçament

En versions anteriors es varen detectar salts de pantalla i una franja blanca en avançar de ronda dins Google Sites.

La V2.6 hereta les mesures de compatibilitat de les versions prèvies:

- absència de `scrollIntoView()` forçat en la transició de fases;
- absència de `window.scrollTo()` forçat en l’avanç;
- `scroll-behavior: auto`;
- `overflow-anchor: none`;
- `overscroll-behavior: contain`.

Si el problema reapareix, revisar primer qualsevol canvi que introdueixi desplaçament programàtic o redimensionament brusc de l’`iframe`.

Les polítiques d’impressió, descàrrega, finestres emergents i l’alçada del marc continuen depenent de Google Sites i del navegador concret.

---

## 14. Funcions JavaScript principals

| Àrea | Funcions |
|---|---|
| Utilitats | `shuffle()`, `bi()`, `tx()`, `tr()` |
| Idioma i tema | `setLang()`, `toggleLang()`, `toggleTheme()`, `setMode()` |
| Baralles | `freshPacks()`, `refillProducts()`, `refillCards()`, `drawSit()` |
| Partida | `startGame()`, `render()`, `renderProducts()`, `renderCards()`, `renderFlow()` |
| Selecció | `toggle()`, `clearSelection()` |
| Avaluació | `tags()`, `sitScore()`, `chain()`, `waste()`, `efficiency()` |
| Resultat de ronda | `evaluateRound()`, `finishEvaluation()`, `reaction()`, `feedbackText()`, `achievementFor()` |
| Avanç | `finishRound()`, `renderDiscard()`, `nextRound()` |
| Final | `reportComments()`, `endGame()`, `buildPrintReport()` |
| PDF i impressió | `createGamePdf()`, `printGameReport()`, `openPrintableReport()` |
| Navegació | `playAgain()`, `backToStart()`, `confirmReset()` |
| Seguretat de cadenes HTML | `escapeHtml()` |

---

## 15. Com afegir productes

1. Afegir un objecte a `products` amb `id` **nou**.
2. Incloure icona, `name` en `es` i `ca` i exactament tres necessitats a `needs`.
3. Fer servir propietats existents a `NEEDS` o afegir-hi les noves traduccions.
4. Comprovar que diverses combinacions possibles puguin satisfer el producte.
5. Revisar que no es creen necessitats inassolibles amb les cartes del banc.

**No basta amb afegir el nom:** si les etiquetes de `needs` no coincideixen amb cap propietat dels materials, el producte no podrà obtenir el màxim de protecció.

---

## 16. Com afegir materials

1. Afegir una entrada a `pack` amb identificador únic.
2. Incloure nom bilingüe, icona, categoria `kind`, `level`, `cost` i `tags`.
3. Revisar la coherència de les propietats i el nivell d’envasat.
4. Afegir a `PACK_FEATURES` les propietats noves perquè es vegin en mode normal.
5. Provar l’ordre lògic i els casos especials de puntuació.

Les dues còpies es creen **automàticament** a `freshPacks()`: no cal duplicar a mà l’entrada.

Si es decideix mostrar més de quatre característiques, modificar `c.tags.slice(0,4)` a `renderCards()` i `renderDiscard()`, i comprovar que no es deformi la graella visual.

---

## 17. Com afegir situacions

1. Crear una entrada a `situations` amb `id` únic, icona, títol bilingüe, descripció bilingüe i `req`.
2. Triar requisits que els materials puguin cobrir.
3. Si cal una regla especial, introduir `custom` i implementar-ne el cas a `sitScore()`.
4. Verificar com puntua la situació amb productes molt diferents (no només un exemple favorable).
5. Provar les traduccions i la lectura a la targeta de situació.

És millor evitar situacions que siguin irrellevants per a molts productes o que només es resolguin amb un material molt poc freqüent.

---

## 18. Com modificar la puntuació

Els criteris principals són:

```javascript
ns = necessitats cobertes (0..3)
ss = sitScore(...)          (0..2)
ch = chain(...)             (0..1)
wa = waste(...)             (0..1)
ef = efficiency(...)        (0..1)
total = ns + ss + ch + wa + ef
```

Si es modifica el màxim de cada criteri o el total per ronda, **no és suficient** canviar `finishEvaluation()`. També s’ha de revisar:

- la visualització del resultat de ronda;
- el màxim global `MAX * 8`;
- `st.breakdown` i `reportComments()`;
- `endGame()` i `buildPrintReport()`;
- `createGamePdf()` i les columnes del PDF;
- els textos i les regles d’ajuda en `T`;
- els assoliments dependents de `8/8` o de llindars de punts.

### Advertiment

Actualment el sistema mesura **presència de propietats**, no intensitat física ni compatibilitat dimensional. Si es necessita una correcció més precisa, convé definir també productes incompatibles, formats/mesures, capacitats i regles de combinació entre cartes.

---

## 19. Validació tècnica efectuada el 03/11/2026

### Validació estàtica de l’HTML V2.6

Comprovat en aquesta revisió:

- el JavaScript passa `node --check`;
- el codi declara **36 productes**, **30 tipus de materials** i **30 situacions**;
- el diccionari de la interfície conté `es` i `ca`;
- la descàrrega directa utilitza `Blob` amb MIME `application/pdf`;
- l’alternativa imprimible utilitza una pestanya nova;
- no hi ha dependències de xarxa evidents en el codi.

### Prova tècnica del generador PDF

S’ha executat `createGamePdf()` amb **dades simulades de sis rondes** en JavaScript i s’ha comprovat el fitxer produït amb eines de PDF.

Resultat:

- capçalera **PDF 1.4** vàlida;
- **2 pàgines A4** per a les dades de prova;
- contingut de nom, grup, puntuació, apartats i historial llegible en extreure text;
- generació sense llibreries externes.

Això verifica el **motor de generació** en un cas simulat; no equival a una auditoria de totes les combinacions, a una prova exhaustiva de tots els caràcters Unicode ni a una comprovació del Site públic.

### Encara recomanable abans de publicar

Fer una prova funcional visual completa amb Chrome o Edge **dins el Google Sites concret**, especialment les dues sortides del PDF i el comportament de la pantalla en passar de ronda.

---

## 20. Limitacions conegudes

### 20.1. Absència de servidor i antifrau

Tot el codi i les dades són al navegador. Un alumne amb coneixements tècnics pot inspeccionar o modificar el JavaScript, les puntuacions o el PDF generat.

**No és un examen antifrau ni un certificat verificable criptogràficament.** Si cal una evidència formal d’avaluació, s’hauria de complementar amb supervisió docent o verificació en servidor.

### 20.2. Persistència

El joc **no desa automàticament** partides a `localStorage` ni en una base de dades. Cal descarregar l’informe abans de tancar o recarregar la pàgina.

### 20.3. Descàrregues a Google Sites

Una política restrictiva de l’`iframe` pot bloquejar la descàrrega o l’obertura de pestanyes. Hi ha dues sortides i un enllaç alternatiu, però cap codi client pot garantir que un navegador permeti totes les accions prohibides pel seu sandbox.

### 20.4. Text del PDF

El PDF intern utilitza Helvetica/WinAnsi i normalització de caràcters. No conserva tots els emojis ni garanteix tots els símbols Unicode. Si cal tipografia universal, caldria integrar una font i una biblioteca PDF adequada.

### 20.5. Correcció pedagògica

La puntuació pot premiar una combinació amb etiquetes correctes encara que en un magatzem real hi hagi restriccions de mides, pes, resistència o compatibilitat. Sempre convé contrastar els casos límit amb criteri professional.

### 20.6. Historial i idiomes

La llengua de les rondes ja guardades no es reconstrueix automàticament a partir dels identificadors; un canvi d’idioma durant la partida pot produir un informe amb etiquetes històriques mixtes.

### 20.7. Confirmació de reinici

`confirmReset()` encara utilitza `window.confirm()`. És un element a vigilar si apareixen bloquejos de diàlegs dins Google Sites. Una millora futura seria substituir-lo per un modal HTML intern.

---

## 21. Llista de comprovació per a futures versions

Abans de considerar una versió estable:

1. Executar `node --check` sobre el JavaScript.
2. Verificar identificadors únics a les tres baralles.
3. Comprovar noms i descripcions en **ES i CA**.
4. Verificar que les propietats de `needs`, `req` i `tags` es corresponen.
5. Provar 4, 6 i 8 rondes.
6. Provar el mode normal i el mode repte.
7. Provar els botons **ES → CA → ES** tant a l’inici com durant la partida.
8. Provar tema clar/fosc.
9. Provar **Quitar embalajes** després de seleccionar diverses cartes.
10. Preparar un pedido i verificar que **només suma una vegada**.
11. Continuar al descart i descartar 0, 1, 2 i 3 materials.
12. Verificar reposició fins a 10 materials + 2 productes.
13. Comprovar que les situacions no es repeteixen durant una partida curta.
14. Confirmar suma del marcador i cinc subtotals.
15. Provar les reaccions i assoliments amb puntuacions altes i baixes.
16. Comprovar el resum final i l’historial.
17. Obrir la **pestanya imprimible** i comprovar el botó d’imprimir.
18. Descarregar el **PDF real** i obrir-lo en un lector de PDF.
19. Revisar els accents catalans, noms llargs i històrics de moltes rondes.
20. Repetir el recorregut dins un `iframe` i dins el **Google Sites publicat**.
21. Confirmar que no reapareixen salts de desplaçament ni una zona blanca al final de pàgina.
22. Actualitzar aquest README amb qualsevol canvi que afecti el joc o l’exportació.

---

## 22. Resum ràpid per a una futura IA

> És un joc individual d’HTML/CSS/JavaScript autònom per al mòdul d’Operacions de Magatzem. La V2.6 té 36 productes, 30 tipus d’envasos/embalatges/protectors (dues còpies de cada carta), 30 situacions especials i partides de 4/6/8 rondes. L’alumne tria un dels dos productes, construeix una cadena amb una mà de 10 materials i rep fins a 8 punts per ronda segons necessitats (3), situació (2), ordre (1), material innecessari (1) i eficiència (1). Hi ha català/castellà, mode normal/repte, clar/fosc, retroacció, assoliments i informe final. Per resoldre problemes d’impressió dins Google Sites, la V2.6 disposa de **PDF directe amb `Blob`/`createObjectURL()`** i d’una **pestanya independent amb un informe imprimible**. El projecte no té servidor, no desa partides automàticament i la correcció es basa en etiquetes didàctiques, no en una simulació física de materials. En ampliar continguts, revisar dades, traduccions, `sitScore()`, els cinc criteris i les dues sortides PDF.

**Regla de manteniment més important:** conservar una còpia de la darrera versió estable i provar els botons, el canvi d’idioma i l’exportació dins Google Sites després de qualsevol modificació.
