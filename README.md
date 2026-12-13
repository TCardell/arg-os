# ARG/OS · Mini apps d'idees per als alumnes

**Versió 1.0 — edició definitiva del portal (desembre de 2026).**  
**T. Cardell · Arts Gràfiques · IES Llompart**

ARG/OS és un escriptori web artístic inspirat en la interacció de Windows 98 i TC/OS, amb estètica editorial CMYK, risografia i programes didàctics independents. Una biblioteca pública, bilingüe (CA per defecte / ES) i preparada per funcionar tant a GitHub Pages com a Neocities.

## Què hi trobaràs?

- **10 accessos al desktop**, distribuïts amb espai, iconografia personalitzada i categories; **11 aplicacions HTML** en total perquè *Oficina de Reclamacions · CAOS* és la modalitat difícil de la seva aplicació principal.
- Finestres arrossegables i redimensionables, barra de tasques, menú Inici, buscador, biblioteca de recursos, firma T. Cardell, cursor personalitzat i arrencada simulada.
- **Fitxes per a cada aplicació**: descripció, executar a una finestra, obrir en una pestanya i descarregar l'HTML quan l'aplicació és un fitxer autònom.
- **AtC/OS v1.0.1** amb 100 casos en quatre canals i jornades configurables, mantingut com a programa independent de diversos fitxers.
- **Serigrafia · Ruta d'aprenentatge v3.2.1**, amb 14 lliçons, 210 preguntes, quatre reptes temàtics i un repte final. L'HTML original i el seu README tècnic s'han incorporat sense cap modificació.
- **CSA**, **CSM**, *Munta l'embalatge*, *Central de Clients (CCl)*, *Oficina de Reclamacions*, *PRISMA*, *TRIADA* i *SISFQ*.

## Estructura

| Ruta | Funció |
| --- | --- |
| `index.html` | Escriptori i arrencada ARG/OS. |
| `programs.json` | Catàleg canònic de les quatre àrees i les onze aplicacions. |
| `system/` | Estils, gestió de finestres, icones i interfície (sense dependències externes). |
| `programs/atc-os/` | Simulador independent, CSS, JS, dades, documentació i tests propis. |
| `programs/fpgb/` | Aplicacions d'Acabats i Magatzem. |
| `programs/fpgm/` | Aplicacions d'Atenció al client. |
| `programs/serigrafia/` | Ruta d'aprenentatge v3.2.1 i documentació tècnica. |
| `programs/altres/` | SISFQ. |
| `programs/recursos/` | [Índex de recursos](programs/recursos/README.md) i inventari. |
| `scripts/` i `tests/` | Validació, test de regressió, integritat de continguts i compilació per Neocities. |

### Serigrafia v3.2.1

- [Executar / descarregar l'HTML original](programs/serigrafia/Ruta_Serigrafia.html).
- [README tècnic v3.2.1 original](programs/serigrafia/README_TECNIC_Serigrafia_Ruta_v3.2.1.md).
- [Nota d'integració al portal](programs/serigrafia/INTEGRACIO_ARG_OS.md).

La ruta és autònoma, no requereix servidor ni internet, desa el progrés en el navegador i permet exportar/importar sessions. La clau de `localStorage` es manté com a `serigrafia-ruta-v3.1`; el progrés d'un origen web no apareix automàticament en un altre. Exporta la sessió abans de canviar de domini o d'ordinador.

## Desenvolupament i proves

Requisits de manteniment: Node.js 20+ (només per preparar i verificar la publicació).

```bash
npm run check
npm test
npm run ci
```

Per previsualitzar a l'ordinador:

```bash
python -m http.server 8000
```

Visita `http://localhost:8000/`, en lloc d'obrir `index.html` mitjançant `file://`, perquè el catàleg es carrega amb `fetch`.

## Publicació estàtica

- **GitHub Pages:** [https://tcardell.github.io/arg-os/](https://tcardell.github.io/arg-os/) des de **`main` / `(root)`**. El portal i les apps són accessibles directament al repositori sense compilar prèviament, encara que la CI verifica el build.
- **Neocities:** executa `npm run ci` i puja **el contingut de `dist/`**, respectant els directoris i les rutes relatives. No es necessita Node ni base de dades a Neocities.
- [Guia de desplegament i compatibilitat](docs/NEOCITIES.md).
- [Pla de desenvolupament original](docs/PLAN_DESARROLLO_ARG_OS.md) — històric, anterior a la versió definitiva.

## Conservació, privadesa i llicències

Els verificadors interns docents i els materials reservats **no estan inclosos** en aquest repositori públic. Els codis de comprovació dels reptes no són signatures criptogràfiques. Les aplicacions són client-side i poden emmagatzemar dades de l'alumnat (p. ex., noms en una sessió de Serigrafia): exporta i conserva aquests fitxers privadament.

No s'ha establert una llicència de reutilització global per a tots els materials. Consulta els drets de cada programa abans de redistribuir-ne el codi. La secció de professorat és una biblioteca pública, no un sistema d'accés restringit.
