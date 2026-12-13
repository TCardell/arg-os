# SERIGRAFIA — El teu camí d’aprenentatge · V3.2.1

**[T. Cardell](https://argllomparttc.neocities.org/) — Certificat professional de serigrafia de l’IES Llompart — Desembre 2026 — [v3.2.1]**

## 1. Distribució i ús

- `Serigrafia_Ruta_v3.2.1_ALUMNES.html`: aplicació completa, autònoma i bilingüe CA/ES; obrir en Chrome, Edge o un navegador modern. No requereix cap servidor, compte, connexió externa, biblioteca ni fitxer de dades addicional.
- `Serigrafia_Ajudes_i_Llicons_v3.1.json`: còpia de manteniment de la distribució de lliçons i de les 210 ajudes. No cal lliurar-la a l’alumnat.
- Les versions 3.0 i 3.1 es conserven com a còpies anteriors. El banc (`BANK`) i la distribució original (`UNITS`) s’han preservat byte a byte; no s’han alterat els enunciats, opcions, índexs de resposta ni explicacions originals. SHA-256 del text JSON integrat del banc: `69989de430eab46ca50cd127ca05086d31eac9c597b610eb4a4a25ccbfed95f3`.
- Recomanació per a les dues darreres classes: començar amb el nom i llinatges, practicar lliçons o el repàs exprés, exportar sessió al final de cada classe i generar l’informe global. El repte final és accessible sense completar la ruta.

## 2. Interfície i recorregut

Pantalla de benvinguda: nom i llinatges (3–80 caràcters), nova sessió, continuació de la sessió local, importació i exportació. Una sessió nova substitueix la local després d’una confirmació; no és un sistema multiusuari ni d’autenticació. Exportar abans de canviar d’alumne o d’ordinador.

Logotip vectorial SVG de pantalla i racleta; icones SVG per a les lliçons; firma T. Cardell al peu, amb enllaç al web del docent. La ruta és vertical, amb quatre capítols consecutius, colors propis, nodes lleugerament alternats, plegat dels temes i desplaçament cap a la següent lliçó pendent en reprendre des de la benvinguda o tornar des d’una lliçó acabada. El botó Continuar aprenent obre la següent unitat pendent. No es bloquegen les lliçons.

| Tema | Lliçons | Preguntes d'aprenentatge | Repte temàtic |
|---|---:|---:|---:|
| 1 — Fonaments i història | 2 | 30 | 3 |
| 2 — Pantalla serigràfica | 4 | 60 | 5 |
| 3 — Preparació de pantalles | 4 | 60 | 5 |
| 4 — Tintes, suports, color i trames | 4 | 60 | 5 |
| Total | 14 | 210 | 18 |

S'hi afegeix el repte final de 20 preguntes. Una volta completa són 248 respostes mínimes; no cal exigir-la a tothom en les hores presencials.

## 3. Aprenentatge i ajudes

Cada lliçó incorpora una introducció teòrica breu. Preguntes i opcions es mesclen; la pregunta no avança fins a l’encert. Els intents incorrectes es marquen i es desactiven. Després de l’encert es mostra l’explicació original i la referència al resum. A–D o 1–4 responen; Intro avança quan correspon. Les marques de domini no afecten la possibilitat que una pregunta surti en un repte.

- 210 pistes específiques CA/ES, incloses les 25 pistes de càlcul originals.
- Primer nivell: pista individual. Segon: ampliació amb el recordatori conceptual de la lliçó o la fórmula i les unitats de càlcul. El tercer toc tanca l’ajuda. No es mostra la clau de resposta com a tal. Les pistes són docents, no una font de noves preguntes.
- `knowledge`: `done`, `weak`, `master`, `errors`, `helps`, `attempts`, `first` (primer intent sense error ni ajuda; null en migracions quan no es coneix). Els errors i les consultes d’ajuda no resten punts a l’aprenentatge.
- Repàs voluntari: 5, 10 o 15 preguntes pendents de reforçar, prioritzades pels errors i ajudes acumulats. Les dominades s’exclouen del repàs ordinari; es poden desmarcar. Les favorites són independents i es poden practicar expressament (fins a 15 per sessió).
- Repàs exprés: 40 preguntes essencials fixes, sense càlculs, repartiment 8/10/10/12. Prioritza conceptuals bàsiques i inclou representació de les lliçons. Si ja n’hi ha de resoltes, practica les pendents; si totes estan resoltes, permet repetir-les. Els encerts compten també per a la ruta. Una lliçó nova parcialment treballada al repàs exprés pot començar per les seves preguntes pendents.
- Quadern: 14 recordatoris, fórmules dels càlculs i explicacions de preguntes ja treballades. Cerca local per text; no accessible durant cap repte.
- Sons opcionals, ratxes, celebracions i 15 assoliments que es conserven a la sessió una vegada desbloquejats. Reiniciar un tema o l’aprenentatge no esborra els informes ni les insígnies obtingudes; les marques de domini del tema reiniciat sí que es netegen. No hi ha vides, classificacions ni penalitzacions.

## 4. Reptes i qualificació

Quatre reptes temàtics: desbloqueig en resoldre totes les preguntes del tema. Es trien 3 (T1) o 5 (T2–T4) preguntes úniques, aleatòries, amb representació de totes les lliçons del tema. S’exclouen càlculs, avançades i referències complementàries. Sense cronòmetre ni ajudes. Una resposta per pregunta, possibilitat de deixar-la en blanc. La nota és 10 × encerts / nombre de preguntes. Les explicacions es mostren després de finalitzar. Repeticions il·limitades. Millor nota, darrera nota, intents i estrelles per tema.

Estrelles: 3 si la nota és 10; 2 si ≥6 i <10; 1 si ≥3 i <6; 0 en cas contrari. Màxim 12 estrelles temàtiques. Cap bloqueig de lliçons per nota.

Repte final: 20 preguntes (4/5/5/6 per tema; 13 conceptuals bàsiques i 7 d’aplicació), sense càlculs, avançades ni fonts complementàries. 20 minuts de temps real (`deadline`), sense pausa al canviar de pestanya o en exportar/importar la sessió. 0,5 punts per encert, errors i blancs no resten. Sense aprovat/suspès. Es pot repetir indefinidament. Es manté accessible des del principi.

## 5. Informes

Informe global disponible en qualsevol moment des d’El meu progrés, també sense haver fet reptes. Inclou nom, data, 14 lliçons i progrés per tema, preguntes resoltes, errors i ajudes (incloses les de la pregunta pendent), marques de domini i reforç, encerts al primer intent sense ajuda sobre els casos coneguts, ratxa màxima, insígnies, temps actiu estimat, els cinc reptes, intents, millor i darrera nota, mitjana de millors notes temàtiques realitzades (no s’imputen zeros als reptes pendents) i estrelles. El temps actiu s’estima en intervals de 5 s només amb la pantalla de preguntes visible i interacció recent (90 s). No equival a assistència ni a temps lectiu oficial.

Cada repte afegeix un informe detallat amb nota, encerts, errors, blancs, durada, motiu de finalització, desglossament per tema i revisió individual de les respostes. Es desa una instantània del progrés de la ruta en acabar el repte; els informes antics V3.0 sense instantània indiquen que es mostra el progrés actual. Imprimir/desar com a PDF mitjançant el navegador o descarregar TXT. L'historial conserva els darrers 60 informes detallats; els comptadors, últimes i millors notes s'acumulen independentment d'aquest límit.

## 6. Persistència, migració i privadesa

- Clau de `localStorage`: `serigrafia-ruta-v3.1`. Si no hi ha sessió V3.1, intenta llegir `serigrafia-ruta-v3` del mateix origen. La V3.0 no es modifica. La V3.2 també es conserva intacta.
- Format exportat: `SERIGRAFIA_SESSION_V31`. Inclou nom, idioma, tema visual, zoom, autoajust, so, lliçons, posicions i ordre, coneixements, repàs actiu, favorites, plegat, reptes, marques, insígnies, temps i informes. El repte en curs també es pot exportar amb la fletxa de descàrrega; el temps no es reinicia.
- Importació de V3.1 substitueix tota la sessió amb confirmació. V3.0 `SERIGRAFIA_ROUTE_V3` i V2 `SERIGRAFIA_TRAINING_V2` són imports parcials d'aprenentatge; no contenen necessàriament el nom ni l'historial. Un progrés antic sense nom es pot associar al nom introduït. No es poden importar fitxers mentre hi ha un repte en curs.
- Validació de format, mida màxima 5 MB, IDs i pertinença a la lliçó, longituds, posicions, opcions, respostes, tipus de repte i quotes. Un fitxer invàlid no modifica la sessió. Nom i text d’entrada escapen caràcters HTML.
- En navegadors que bloquegen l'emmagatzematge, hi ha un avís visible i funciona la còpia manual. Les sessions contenen dades personals del nom de l'alumne: conservar privadament i compartir només amb el docent quan calgui.
- Tot és client-side; els resultats i respostes són inspeccionables/modificables. No és un sistema antifrau ni una qualificació oficial.

## 7. Adaptació a Chromebook i mòbil

Mode clar per defecte, mode fosc, CA/ES, zoom preferit 80–150% i autoajust a l'altura de la finestra. En ordinadors (≥700 px), respostes en dues columnes i reserva d'espai per a explicacions i ajudes; autoajust fins a un mínim de 75% si cal. No es força el desplaçament al respondre. Si no hi cap, es permet el desplaçament en lloc de tallar text. En mòbil, respostes verticals i scroll natural. La ruta llarga admet scroll; la navegació es manté visible en ordinador fora dels tests. La impressió ignora el zoom de pantalla.

## 8. Proves executades a la V3.1 (referència històrica)

Chromium amb Playwright: 210 preguntes completades, repàs, favorits, marques de domini, introduccions, repàs exprés i integració amb la ruta, desbloqueig dels quatre reptes, 100 seleccions per cadascun dels cinc reptes (500 seleccions), cap càlcul/avançada/complementària, 12 estrelles, 16/20 = 8,0 amb tres errors i un blanc, expiració del temps, informes globals i de repte, descàrrega TXT, exportació/importació real de fitxers, rebuig d'un fitxer invàlid, recuperació de lliçó i repte amb emmagatzematge simulat i migració de V3.0 simulada. Sense errors JavaScript observats en els recorreguts funcionals provats.

Proves de layout: 1.680 estats a 1024×600 i 1.680 a 1366×600 (210 preguntes × 2 idiomes × 4 estats: inicial, pista, ampliació i encert); 360 estats a 800×500 i 360 a 390×640 (preguntes llargues i càlculs). En els ordinadors provats no hi ha hagut desbordament horitzontal ni vertical ni moviment de la posició de les respostes dins aquests estats; a mòbil hi ha scroll vertical natural. Es van fer comprovacions mitjançant el mateix algorisme d'ajust amb execució síncrona de la funció de frame, a més de recorreguts visuals reals amb Chromium.

**Pendent:** la navegació a un origen HTTP local queda bloquejada per la configuració de l'entorn de proves. No s'ha pogut verificar `localStorage` natiu ni la integració dins de Google Sites o en Chromebooks físics. La simulació i les còpies de fitxer sí que s'han verificat. La impressió s'ofereix amb el diàleg del navegador; no s'ha verificat cada configuració d'impressora.

## 9. Canvis i proves de la V3.2

- Missatge d’encert simplificat a «Molt bé!» / «¡Muy bien!». Es conserva l’explicació i la referència originals.
- Cada resposta nova acceptada activa una animació local: pols breu d’encert (320 ms), sacsejada suau d’error (270 ms), i aparició del missatge (250 ms). En els reptes només hi ha un pols neutre (180 ms), sense revelar l’encert. No es repeteixen en actualitzar la interfície ni en canviar preferències. Les transformacions no alteren el flux del layout; es respecta `prefers-reduced-motion`.
- S’ha eliminat l’objectiu de sessió de la interfície, l’estat nou, la validació i el gestor d’accions. En importar una sessió antiga se n’ignora aquest camp; les altres dades es conserven.
- Es mantenen expressament la clau `serigrafia-ruta-v3.1` i el format `SERIGRAFIA_SESSION_V31` per compatibilitat. Els nous fitxers exportats es diuen `Sessio_Serigrafia_v3.2.json`. La versió visible al peu és V3.2.
- Banc, lliçons i ajudes verificats sense canvis respecte de la V3.1.

**Proves de la V3.2:** Chromium/Playwright, dos errors successius i encert en CA/ES, missatge simplificat, posició estable de la graella de respostes a 1024×600, animacions desactivades en mode de moviment reduït, absència d’animació que reveli la resposta en reptes, absència de l’objectiu en la ruta i en validar sessions antigues. Regressió funcional: completar les 210 preguntes, repàs i domini, quatre reptes temàtics i repte final (16/20 = 8), 500 seleccions de reptes, informes, exportació/importació, repàs exprés i expiració del cronòmetre; sense errors JavaScript observats. Les proves físiques en Chromebooks i Google Sites continuen pendents.

## 10. Canvis de la V3.2.1

- Sis lemes bilingües a la capçalera de la ruta, en ordre aleatori sense repetició fins a esgotar el grup. La rotació és cada 10 segons mentre la ruta és visible i no hi ha cap diàleg obert. Es manté el mateix lema en canviar d’idioma. No es torna a renderitzar la ruta per canviar el lema; es reserva l’espai de la frase més llarga per evitar salts.
- Peu: T. Cardell (enllaç a https://argllomparttc.neocities.org/ en una pestanya nova, amb `noopener noreferrer`), identificació del certificat i centre, mes de desembre de 2026 i `[v3.2.1]`, traduïts segons l’idioma.
- Es manté la clau i el format de sessió de la V3.2. Nom dels fitxers nous: `Sessio_Serigrafia_v3.2.1.json`. No es modifica el banc ni les mecàniques del programa.

**Proves de la V3.2.1:** sintaxi JavaScript verificada amb Node; comparació exacta de BANK, UNITS i HINTS amb V3.2; Chromium/Playwright a 1024×600, 390×640 i 320×500 en CA/ES: sis lemes diferents per cicle, sense repetició al canvi de cicle, alçada i posició de la ruta estables, sense desbordament horitzontal en els estats provats, firma i atributs de l’enllaç correctes. Canvi d’idioma amb el mateix lema, rotació inactiva durant les preguntes i prova d’encert amb animació correcta. Cap error JavaScript observat. No s’han repetit totes les proves de regressió de la V3.2; Google Sites i dispositius físics continuen pendents.
