# TRIADA — README tècnic de conservació

**Fitxer principal:** `TRIADA.html` (font exacta del ZIP aportat el desembre de 2026). **Públic:** FP · Atenció al client.

## Finalitat
Laboratori de decisions gràfiques per a explorar l'equilibri entre **qualitat, cost i termini** en propostes de producció. Combina una representació triangular interactiva amb la configuració de productes gràfics, materials, acabats, pressuposts i terminis simulats. Les justificacions escrites requereixen revisió del professorat: no és un avaluador semàntic automàtic.

## Arquitectura i persistència
L'aplicació és un únic fitxer HTML amb estils i JavaScript incorporats; no utilitza `jsPDF` ni `html2canvas`. Té textos en català i castellà. Guarda l'estat del laboratori en `localStorage` (estructura de dades versionada V3) i usa `window.print()` per a imprimir un informe / desar-lo com a PDF segons el navegador.

## Manteniment
- Respectar el model de dades de la versió V3 i la seva persistència per evitar perdre propostes existents.
- Revisar que els valors de preu, termini i qualitat s'identifiquen explícitament com a **simulats**, no com a preus reals.
- Provar l'exportació d'informe en Chrome/Edge/Firefox i la versió mòbil.
- En modificar textos, conservar les dues llengües i provar la interacció del triangle i dels formularis.

## Integració
La ruta directa és `programs/fpgm/atencio-client/TRIADA.html`. ARG/OS la mostra en una finestra `iframe` sense modificar el codi intern. Es pot descarregar l'HTML individual per a ús educatiu.
