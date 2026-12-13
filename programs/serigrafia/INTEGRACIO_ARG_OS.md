# Integració de «Serigrafia · Ruta d'aprenentatge» a ARG/OS

- **Aplicació:** [Ruta_Serigrafia.html](Ruta_Serigrafia.html) (V3.2.1, desembre de 2026).
- **Document original:** [README_TECNIC_Serigrafia_Ruta_v3.2.1.md](README_TECNIC_Serigrafia_Ruta_v3.2.1.md).
- **ID al catàleg:** `serigrafia-ruta`; categoria **Certificat Professional en Serigrafia**.
- **Distribució:** un únic fitxer HTML autocontingut, sense xarxa externa; accessible des de la fitxa de l'escriptori i directament per URL. Es permet descarregar el mateix HTML sense canvis.
- **Ruta pública (Pages):** `https://tcardell.github.io/arg-os/programs/serigrafia/Ruta_Serigrafia.html`.
- **Ruta relativa:** `programs/serigrafia/Ruta_Serigrafia.html`, vàlida també a Neocities.

## Traçabilitat i integritat

Els dos fitxers originals han estat incorporats **byte a byte**, sense canviar res del banc de preguntes, la interfície ni la persistència. El README històric es refereix a un nom de distribució anterior (`Serigrafia_Ruta_v3.2.1_ALUMNES.html`); al portal s'utilitza el nom lliurat `Ruta_Serigrafia.html`. Tots dos noms descriuen la mateixa versió, sense alterar-ne el contingut.

| Element | SHA-256 del fitxer |
| --- | --- |
| `Ruta_Serigrafia.html` | `1579e24a80bf896063c29f5172a8a97b08ab52d0f6f6c6d7962071284b00a5c1` |
| `README_TECNIC_Serigrafia_Ruta_v3.2.1.md` | `f1bdd582dc1a8986fc179e9ce8341dd3795241bc608905aa6eb44d5386835608` |
| BANK (JSON intern, SHA-256) | `69989de430eab46ca50cd127ca05086d31eac9c597b610eb4a4a25ccbfed95f3` |

## Funcionament docent

La ruta ofereix 14 lliçons i 210 preguntes, 4 reptes temàtics i un final, repàs, informes i sessions exportables. El suport CA/ES, la modalitat fosca, el zoom i la persistència són interns a l'HTML; el sistema ARG/OS no els modifica ni accedeix a les dades de sessió.

Quan canvia l'origen (GitHub Pages → Neocities, o obrir un HTML local), les dades de `localStorage` **no es traslladen automàticament**. Cal exportar la sessió des del lloc antic i importar-la al nou. No es pot garantir la continuïtat si la persona no ha conservat l'exportació.

## Publicació

GitHub Pages serveix l'HTML tal qual des de la branca `main` (root). Neocities requereix pujar el contingut de `dist/`; el build copiarà l'HTML en la seva mateixa ruta relativa. El README tècnic queda al repositori GitHub com a document de manteniment; no és necessari per executar l'aplicació i no s'inclou a `dist/`.

Les preguntes i respostes incloses a un HTML públic són inspeccionables. L'eina no és un sistema antifrau ni una qualificació oficial.
