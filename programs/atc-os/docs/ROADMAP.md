# Hoja de ruta AtC/OS — estado vivo

**Estado actual: v1.0.1 (13 de diciembre de 2026).** Para evitar regresiones, las decisiones vigentes se mantienen en [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md) y el historial completo en [CHANGELOG.md](../CHANGELOG.md). Este documento recoge **qué existe y qué queda pendiente**, no promesas asociadas a versiones antiguas.

## Funcionalidad entregada

- **v0.4–v0.5:** primer simulador modular, sistema operativo virtual, arranque, sesión local, ventanas, Tareas e infraestructura de Archivos.
- **v0.6:** configuración centrada, progreso de arranque, mejora del indicador del correo, distribución de ventanas e infraestructura de temas.
- **v0.7:** ajustes de escritorio y barra de tareas, Papelera, tamaño de ventanas recordado durante la jornada, botón Responder y legibilidad. Se probó temporalmente la atención presencial, **revertida después**.
- **v0.8:** cuatro canales definitivos (correo, mensajería, teléfono e Instagram), carpeta de archivos recibidos, documentos vinculados realmente a cliente/pedido y migración de partidas.
- **v0.9:** visor interno de documentos, supresión de descargas físicas de archivos de práctica, icono de Ajustes corregido; sigue descargándose únicamente el informe PDF del alumno.
- **v0.9.1:** mantenimiento preventivo de copias de carpetas, adjuntos, dependencias de escenarios, validaciones CI y documentación. No cambia la interfaz ni el contenido piloto.
- **v0.9.2:** registro atómico y auditoría de paquetes, selección de sesiones por cadenas completas, preservación de respuestas de casos temporalmente no disponibles, tests de catálogo ampliado sintético y [guía de incorporación](CASE_BANK.md). No cambia los cinco casos reales.
- **v0.10.0:** primera colección de 30 casos nuevos (55 intervenciones bilingües), doce clientes, doce pedidos y doce documentos ficticios adicionales; tres paquetes temáticos, pruebas de integridad, compatibilidad del piloto y jornadas reproducibles. Sin valoración automática del texto libre.
- **v0.11.0:** auditoría y correcciones de la colección A; 30 casos nuevos en la colección B (54 intervenciones bilingües), 12 expedientes nuevos, obras de Instagram diversificadas, guía editorial y tests de selección, versiones y restauración.
- **v0.11.1:** corrección de la presentación de los casos activos (los doce asignados y los pendientes se distinguen), preferencia por diez casos inicialmente visibles y cierre explícito tras solicitar la descarga del PDF, con regreso al inicio y borrado confirmado de la sesión local.

**Ahora existen 100 casos: cinco piloto y 95 nuevos (colecciones A, B y C), en cuatro canales.** Las decisiones de descartar atención presencial y de mantener las descargas físicas limitadas al informe final son obligatorias en próximos desarrollos.

## Trabajo pendiente — sin asignar aún a versión

1. **Banco docente cerrado y pilotaje:** las colecciones A, B y C suman 95 casos nuevos bilingües, más cinco pilotos. El objetivo definitivo es **100**; no hay expansión pendiente. Probar con grupos reales el tiempo por jornada, claridad lingüística, cobertura de RA y nuevos mecanismos de registro estructurado si resultan útiles.
2. **Validación en el aula:** ensayar en Google Sites y ordenadores reales, revisar tamaños de ventanas, descarga del informe, accesibilidad y comportamiento de almacenamiento local.
3. **Motor y arquitectura de aplicaciones:** separar gradualmente `js/views.js` por canales, mejorar los presupuestos y los expedientes de pedidos sin romper sus identificadores.
4. **Archivos más complejos:** estudiar IndexedDB y previsualizaciones auténticas con migración compatible; no almacenar binarios grandes en `localStorage`.
5. **Tema retro Windows 98:** terminar todos los componentes de escritorio y aplicaciones antes de publicar un selector. El CSS actual solo es un prototipo técnico.
6. **Evaluación docente:** mejorar informes y pruebas bilingües sin atribuir a un motor local comprensión automática del texto libre.

## Normas de publicación

Trabajar desde el último `main` de [TCardell/atc-os](https://github.com/TCardell/atc-os) en una rama independiente, actualizar tests y documentación, exigir `npm run ci` y revisión de la pull request. La publicación de GitHub Pages ocurre al fusionar en `main`. No recuperar funciones descartadas solamente porque aparezcan en un historial antiguo.


## Próxima iteración recomendada

Tras depurar la recepción de archivos y el lenguaje de la oficina, desarrollar **estados reales de pedido** y un prototipo pequeño de documentos versionados antes de ampliar otros 30 casos. Ver [NEXT_MECHANICS.md](NEXT_MECHANICS.md). Evitar calificaciones automáticas de mensajes libres y conservar el almacenamiento local de partidas anteriores.

- **v0.12.0:** se completa el banco de 100 casos con la colección C (35 nuevos, 16 expedientes), metadatos de práctica de criterios curriculares, dos sagas nuevas y pruebas de compatibilidad.

- **v0.12.1:** el banco sigue cerrado en 100 casos. Jornadas con mezcla por RA/dificultad y variedad de clientes; búsqueda únicamente de encargos activos; protección visual ante fallos de almacenamiento y notificaciones más robustas.

- **v0.13.0:** Ajustes personalizables (fondos, escala, densidad, barra, sonidos, avisos, orden, destacado, duración, reto, tema) y resumen de cierre. Jornada opcional con los 100 casos y documentación/progreso separados de las preferencias. Se conservan los cuatro canales, el informe PDF y el banco de 100 casos.

- **v1.0.0:** versión estable con 100 casos; firma de autor exclusivamente en la pantalla inicial, etiqueta de restauración simplificada y catálogo corregido. Mantenimiento posterior centrado en errores reales y accesibilidad.

- **v1.0.1:** corrección de la firma de autor para que aparezca únicamente en la primera pantalla de acceso, no en la configuración posterior.
