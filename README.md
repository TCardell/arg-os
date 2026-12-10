# ARG/OS — Arts Gràfiques · IES Llompart

ARG/OS es el futuro escritorio educativo de TC. **Estado: preparación técnica, interfaz provisional**. Su diseño definitivo reutilizará el motor del proyecto [TC/OS](https://github.com/TCardell/tc-hq) y tendrá identidad editorial CMYK, risografía y elementos retro.

## Estructura

- **index.html + system/**: escritorio provisional, cuatro carpetas, ventanas movibles y arranque simulado básico.
- **programs.json**: catálogo CA/ES de carpetas y aplicaciones.
- **programs/atc-os/**: AtC/OS v0.9.2 completo e independiente, incluyendo sus CSS, JS, datos, documentación, tests y scripts.
- **scripts/** y **tests/**: compilación y validación del portal.
- **.github/workflows/**: CI y GitHub Pages.

Carpetas: FPGB Acabats i Magatzem; FPGM Atenció al client (AtC/OS); Certificat Professional en Serigrafia; Altres / Informació.

## Desarrollo

Node.js 20+: `npm run check`, `npm test`, `npm run build`, `npm run ci` desde la raíz. Los tests y el build de AtC/OS se ejecutan automáticamente desde sus carpetas internas.

En local se sirve la raíz con `python -m http.server 8000`. AtC/OS se puede abrir directamente en `/programs/atc-os/` y dentro del escritorio mediante una ventana. Para publicar, GitHub Pages ejecuta el workflow que genera `dist/` con la raíz y los archivos públicos del simulador; los tests y la documentación no van al sitio publicado.

- [ARG/OS](https://tcardell.github.io/arg-os/)
- [AtC/OS directo](https://tcardell.github.io/arg-os/programs/atc-os/)
- [Documentación AtC/OS](programs/atc-os/README.md)

**Advertencia:** la antigua URL pública de AtC/OS se cambia al renombrar el repositorio. La clave de sesión del navegador del simulador permanece intacta, pero hay que verificar en la nueva ruta la reanudación de partidas antes de usarlo con alumnos.

## Próximos pasos

Sustituir el escritorio provisional por una adaptación del motor de TC/OS; incorporar aplicaciones y apuntes maquetados al catálogo; preparar descargas reutilizables para otros profesores. No mezclar el estado de AtC/OS ni sus archivos virtuales con el sistema anfitrión.

## Recursos didàctics incorporats (desembre de 2026)

- [Inventari complet i enllaços](programs/recursos/README.md).
- 10 aplicacions al catàleg, incloent AtC/OS, TRIADA, PRISMA, SISFQ i els reptes de seguretat.
- Fonts HTML incorporades amb hash idèntic al ZIP original; SISFQ copiat del TC-HQ.
- Materials reservats de professorat i verificadors privats no publicats; el verificador MG1 continua pendent.

## Pla de desenvolupament

- [Pla tècnic i artístic d'ARG/OS](docs/PLAN_DESARROLLO_ARG_OS.md): visió, arquitectura reutilitzant TC/OS, fases i criteris d'acceptació. Document de planificació; no implica que les fases futures estiguin implementades.
