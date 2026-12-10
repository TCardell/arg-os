# ARG/OS — Pla de desenvolupament (desembre 2026)

> Documento de planificación, no implementación definitiva. Proyecto educativo de TC para Artes Gráficas del IES Llompart.

## Visión

Crear un **escritorio virtual educativo** basado funcionalmente en TC/OS, con identidad artística propia y miniaplicaciones independientes. No queremos una portada de tarjetas ni un clon literal de Windows: queremos una pieza interactiva de diseño gráfico capaz de servir como biblioteca docente duradera.

Principios: conservar el motor probado de TC/OS; usar una estética editorial experimental CMYK/risografía/tramas; catalán por defecto y castellano como alternativa; aplicaciones autónomas y descargables cuando sea posible; hosting estático; proteger cualquier información docente reservada.

## Experiencia deseada

**Arranque:** adaptar la secuencia simulada de tc-hq/index.html (no el framework Bootstrap). Logo ARG/OS, calibración ficticia de tintas y tipografías, marcas de registro, animación breve, opción Omitir y movimiento reducido. Sonidos opcionales, nunca bloqueantes.

**Escritorio:** solo cuatro carpetas principales, espaciadas sobre un fondo editorial artístico:

1. FPGB Acabats i Magatzem
2. FPGM Atenció al client
3. Certificat Professional en Serigrafia
4. Altres / Informació

**Carpetas y programas:** abrir carpetas en ventanas de explorador, con iconos de aplicación, documentos y apuntes. Ejecutar apps HTML en una ventana independiente mediante iframe, conservando opción de abrir en pestaña nueva. AtC/OS es una miniapp con su propio escritorio interno y necesita modo inmersivo.

**Ventanas:** mismo comportamiento esencial de TC/OS: foco, superposición Z, arrastrar, redimensionar, minimizar a la barra de tareas, restaurar, maximizar y cerrar. Menú Inicio, reloj y preferencias. Atajos de teclado, foco accesible y ventana adaptada a pantalla pequeña.

**Professorat:** espacio de recursos público en menú Inicio o Altres/Informació con fichas pedagógicas, versión, requisitos, autoría, instrucciones, enlaces para ejecutar y, cuando proceda, ZIP autocontenido. NO confundir una sección pública para docentes con acceso seguro a materiales confidenciales.

## Arquitectura: reutilizar, no reescribir

Referencia: https://github.com/TCardell/tc-hq

- Entrada y bootstrap: tc-hq/index.html.
- Escritorio: tc-hq/home.html.
- Gestor de ventanas: system/desktop.js.
- Catálogo y núcleo: system/core.js.
- Explorador y apertura por iframe: system/apps.js, system/filesystem.js.
- Preferencias, atajos e iconos: system/preferences.js, system/shortcuts.js, system/icons.js.
- Capa visual: system/tcos.css y system/themes.css, retematizada mediante CSS de ARG/OS.

Copiar solo las piezas necesarias a ARG/OS. **No modificar ni poner en riesgo TC-HQ.** No heredar sin revisión utilidades personales, cuentas o programas ajenos al entorno educativo.

### Estructura objetivo

    index.html                 → arranque ARG/OS
    home.html                  → escritorio ARG/OS definitivo
    system/                    → motor adaptado de TC/OS y arte ARG/OS
    programs.json              → catálogo único
    programs/atc-os/           → simulador AtC/OS independiente
    programs/fpgb/             → Acabats i Magatzem
    programs/fpgm/             → Atenció al client
    programs/serigrafia/       → recursos futuros
    programs/altres/           → SISFQ e información
    docs/ + scripts/ + tests/  → mantenimiento y calidad

**Situación actual:** el PR #8 contiene 10 aplicaciones y las cuatro carpetas, pero index.html y system/host.js son un prototipo simple. La primera prioridad es sustituir ese prototipo por el verdadero motor adaptado de TC/OS.

### Catálogo

ARG/OS ya utiliza programs.json con schemaVersion, folders[] e items[]. TC/OS original usa otro esquema (version y programs[]). Debemos mantener **una sola fuente de verdad**, con un adaptador o migración explícita y tests. Campos actuales: id, kind, name.ca/es, entry, description.ca/es, version. Campos ampliables: tags, icon, download, license, author, updated, teacherNotes y offlineCapable.

### Miniaplicaciones y persistencia

- Las apps seguirán funcionando por URL directa y dentro de un iframe.
- No modificar el motor de AtC/OS ni las claves de sesión: las partidas existentes deben conservarse.
- Preferencias ARG/OS separadas de AtC/OS y TC/OS (por ejemplo, argos.preferences).
- Evitar integración postMessage hasta que exista una necesidad real; si se usa, validar origen y datos.
- No exigir cuenta ni login para la biblioteca pública.

### Build y seguridad

El build actual incorpora AtC/OS y copia los HTML catalogados. Antes de admitir aplicaciones con recursos separados, debe empaquetar también sus CSS, JS, imágenes y datos públicos. Validar todas las rutas relativas y probar el acceso directo a cada aplicación. Generar ZIPs por programa cuando sea viable, documentando las dependencias externas.

**No publicar verificadores privados, respuestas reservadas, tokens, contraseñas ni claves en el repositorio ni en el sitio estático.** Los archivos privados deben quedar fuera del árbol público, no simplemente ocultos en el menú.

## Dirección artística

- Colores: cian, magenta, amarillo, negro tinta y papel cálido, con variaciones controladas.
- Tramas de semitonos, impresión risográfica, retículas suizas, marcas de registro, sobreimpresión, geometría asimétrica.
- Tipografía display expresiva + tipografía de interfaz muy legible + detalles monoespaciados.
- Iconos originales consistentes, ficheros y ventanas de inspiración retro sin copiar literalmente Windows.
- Animaciones cortas y útiles; contraste, accesibilidad de teclado, tactilidad móvil y reducción de movimiento.
- Licencias de imágenes, tipografías y programas revisadas antes de distribuir.

## Roadmap

### Fase 0 — Base de contenidos (PR #8, actual)
- [x] Repositorio ARG/OS y rama aislada.
- [x] AtC/OS v0.9.2 dentro de programs/atc-os como aplicación independiente.
- [x] Cuatro carpetas, diez aplicaciones y catálogo CA/ES.
- [x] Primera compilación y tests automáticos.
- [ ] Revisar manualmente las diez aplicaciones, rutas y AtC/OS en un navegador.
- [ ] Fusionar el PR únicamente tras revisión, sin despliegue prematuro.

### Fase 1 — Port funcional de TC/OS (prioritaria)
- [ ] Inventariar dependencias del gestor de ventanas y del boot.
- [ ] Adaptar el núcleo sin modificar TC-HQ.
- [ ] Conectar el catálogo de ARG/OS y el idioma CA/ES.
- [ ] Integrar explorador, barra de tareas, menú Inicio, reloj y preferencias.
- [ ] Probar AtC/OS y dos miniapps HTML dentro de ventanas.
**Criterio:** boot + apertura de carpeta/app + mover/minimizar/maximizar/cerrar funcionan como en TC/OS.

### Fase 2 — Identidad visual ARG/OS
- [ ] Moodboard de diseño editorial CMYK/risografía.
- [ ] Sistema de estilos: colores, tipografía, iconos, wallpaper y ventanas.
- [ ] Arranque artístico, microanimaciones y adaptación móvil.
- [ ] Capturas comparativas y revisión de legibilidad.
**Criterio:** personalidad artística propia, coherencia, accesibilidad y rendimiento.

### Fase 3 — Biblioteca de apps y apuntes
- [ ] Fichas y metadatos de todos los programas.
- [ ] Visor de PDF y apuntes maquetados.
- [ ] Soporte completo para apps con varios archivos y recursos.
- [ ] Mantener URLs independientes y compatibilidad en el catálogo.
**Criterio:** diez aplicaciones localizables y ejecutables; añadir nuevas sin modificar el motor.

### Fase 4 — Espacio de profesorado y legado
- [ ] Documentación didáctica y técnica pública, créditos, versiones y licencias.
- [ ] Descargas ZIP autocontenidas cuando sea posible.
- [ ] Guía para mantenimiento y reutilización por otros docentes.
- [ ] Auditoría de materiales reservados.
**Criterio:** un docente externo puede entender, ejecutar y reutilizar el material.

### Fase 5 — Verificación y publicación
- [ ] Tests de ventanas, arranque, rutas, idioma y build.
- [ ] Pruebas PC/móvil/tableta; informes y reanudación de AtC/OS.
- [ ] Revisión de accesibilidad, rendimiento, derechos y descargas.
- [ ] Preparar GitHub Pages y eventual espejo Neocities.
**Criterio:** versión estable verificable, documentada y recuperable.

## Decisiones de producto que no se deben perder

1. Base técnica TC/OS; no dejar que system/host.js evolucione como segundo motor permanente.
2. AtC/OS es una aplicación, no el escritorio general.
3. Cuatro carpetas en escritorio, no decenas de iconos dispersos.
4. Catalán predeterminado, castellano disponible.
5. Recursos autónomos, descargas y documentación como legado.
6. Nada reservado publicado en GitHub público.
7. Desarrollo en ramas y PRs; sin cambiar main ni publicar automáticamente.

## Referencias

- TC/OS: https://github.com/TCardell/tc-hq
- PR actual de ARG/OS: https://github.com/TCardell/arg-os/pull/8
- Inventario: ../programs/recursos/INVENTARI_RECURSOS.md
- Arquitectura de AtC/OS: ../programs/atc-os/docs/ARCHITECTURE.md
