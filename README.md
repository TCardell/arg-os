# ARG/OS — Arts Gràfiques · IES Llompart

ARG/OS es el futuro escritorio educativo de TC. **Estado: edición artística R2 — escritorio retro reestructurado, con nueve accesos visibles y CAOS integrado como modalidad difícil de Reclamaciones.**. Su diseño definitivo reutilizará el motor del proyecto [TC/OS](https://github.com/TCardell/tc-hq) y tendrá identidad editorial CMYK, risografía y elementos retro.

## Estructura

- **index.html + system/**: ARG/OS visual retroeditorial, bootstrap simulado, nueve iconos distribuidos por el escritorio (diez aplicaciones en total, con CAOS agrupado), catálogo CA/ES, gestor de ventanas, menú Inicio y barra de tareas.
- **programs.json**: catálogo CA/ES de carpetas y aplicaciones.
- **programs/atc-os/**: AtC/OS v0.12.0, banco principal de 100 casos (piloto + colecciones A, B y C), incluyendo sus CSS, JS, datos, documentación, tests y scripts.
- **scripts/** y **tests/**: compilación y validación del portal.
- **.github/workflows/**: CI y GitHub Pages.

Áreas: FPGB Acabats i Magatzem; FPGM Atenció al client (AtC/OS); Certificat Professional en Serigrafia; Altres / Informació. Los **nueve programas principales tienen iconos directos en el escritorio**; las áreas se usan como filtros y en la biblioteca.

## Desarrollo

Node.js 20+: `npm run check`, `npm test`, `npm run build`, `npm run ci` desde la raíz. Los tests y el build de AtC/OS se ejecutan automáticamente desde sus carpetas internas.

En local se sirve la raíz con `python -m http.server 8000`. AtC/OS se puede abrir directamente en `/programs/atc-os/` y dentro del escritorio mediante una ventana. Para publicar, GitHub Pages ejecuta el workflow que genera `dist/` con la raíz y los archivos públicos del simulador; los tests y la documentación no van al sitio publicado. Los programas HTML individuales pueden descargarse desde sus fichas.

- [ARG/OS](https://tcardell.github.io/arg-os/)
- [AtC/OS directo](https://tcardell.github.io/arg-os/programs/atc-os/)
- [Documentación AtC/OS](programs/atc-os/README.md)

**Advertencia:** la antigua URL pública de AtC/OS se cambia al renombrar el repositorio. La clave de sesión del navegador del simulador permanece intacta, pero hay que verificar en la nueva ruta la reanudación de partidas antes de usarlo con alumnos.

## Próximos pasos

Continuar refinando el escritorio artístico a partir del modelo de TC/OS; incorporar apuntes maquetados al catálogo; preparar descargas completas para aplicaciones de múltiples archivos y validar en navegadores de aula. No mezclar el estado de AtC/OS ni sus archivos virtuales con el sistema anfitrión.

## Recursos didàctics incorporats (desembre de 2026)

- [Inventari complet i enllaços](programs/recursos/README.md).
- 10 aplicacions al catàleg, incloent AtC/OS, TRIADA, PRISMA, SISFQ i els reptes de seguretat.
- Fonts HTML incorporades amb hash idèntic al ZIP original; SISFQ copiat del TC-HQ.
- Materials reservats de professorat i verificadors privats no publicats; el verificador MG1 continua pendent.

## Pla de desenvolupament

- [Pla tècnic i artístic d'ARG/OS](docs/PLAN_DESARROLLO_ARG_OS.md): visió, arquitectura reutilitzant TC/OS, fases i criteris d'acceptació. Document de planificació; no implica que les fases futures estiguin implementades.

## Publicación en Neocities

- [Guía de compilación y publicación estática en GitHub Pages y Neocities](docs/NEOCITIES.md).
- **No** subir exclusivamente `index.html`: el sitio necesita `programs.json`, `system/` y `programs/` con sus rutas. Ejecuta `npm run ci` y publica el **contenido de `dist/`**.
- GitHub Pages y Neocities comparten el mismo paquete estático, sin rutas absolutas ni backend.
- El portal público no contiene verificadores reservados.

## Edició R2 — distribució, iconografia i CAOS

- Les **nou aplicacions principals** es distribueixen en un escriptori més ampli i amb més espai; **Oficina de Reclamacions · CAOS** es conserva com a **dificultat difícil** a la fitxa d'Oficina de Reclamacions, amb execució i descàrrega HTML pròpies.
- Icones il·lustrades amb SVG integrat: **CSA (Carnet de seguretat d'acabats)** en blau i **CSM (Carnet de seguretat de magatzem)** en marró; Atenció al client conserva el magenta.
- Nova barra de tasques amb estètica Windows clàssic, cursor gràfic propi, signatura **T. Cardell** i bootstrap de 4,3 segons amb opció d'ometre.
- L'arrencada ara mostra **«Mini apps d'idees per als alumnes.»**.
- Tot continua sent HTML/CSS/JavaScript estàtic, amb rutes relatives compatibles amb Pages i Neocities. Els verificadors reservats continuen exclosos.
