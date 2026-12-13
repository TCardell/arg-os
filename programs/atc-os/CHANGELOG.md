## v1.0.1 — Corrección de ubicación de firma (13-12-2026)

- La firma «T. Cardell» se traslada desde el asistente de configuración a la primera pantalla de acceso con nombre de usuario, centrada en el pie de la pantalla.
- El enlace y su accesibilidad se mantienen; no aparece en los pasos de configuración ni en el escritorio.
- Tests actualizados para comprobar el aislamiento de la firma y la continuidad del banco de 100 casos, preferencias e informe.

## v1.0.0 — Revisión de cierre y firma de autor (13-12-2026)

- Renombrado «Restaurar opciones nuevas» a «Restaurar opciones» y traducción equivalente en catalán.
- Firma discreta «T. Cardell» enlazada a ARG Llompart **solo en la pantalla inicial**; accesibilidad de teclado y enlace externo seguro.
- Actualizado el texto del catálogo: jornadas configurables de 6, 9, 12 y 100 casos.
- Versión estable de un banco cerrado de 100 situaciones, sin cambios de lógica ni datos de los casos; se mantienen historiales, canales, informes y ajustes.
- Revisión automatizada de compilación y regresiones. Pendiente el pilotaje visual/docente para validar la experiencia en el aula.

## v0.13.0 — Ajustes ampliados y jornada completa de 100 casos (13-12-2026)

- 12 opciones nuevas en Ajustes, por grupos, con restauración de preferencias: fondos CMYK, papel, riso y medianoche; tamaño; densidad; barra; sonidos; notificaciones; orden; resaltado; duración; reto; temática; cierre de jornada.
- Preferencias locales persistentes aisladas del historial de cada partida. Los cambios en duración/reto/tema solo afectan a nuevas jornadas; el resto se aplica al guardar.
- Jornadas de 6, 9, 12 y **100 casos**. El modo de 100 incluye todas las dependencias y no reescribe los 100 casos ni las jornadas antiguas. Los modos cortos mantienen canales y criterios cuando resulta viable.
- Resumen visual de cierre por canales, progreso y acciones consultadas. En modo extra largo, el escritorio dosifica la lista sin impedir acceder a cualquier asunto activo.
- Sonidos locales mediante WebAudio tras una interacción; sin recursos remotos ni reproducción automática. Desactivados inicialmente.
- Regresiones cubiertas mediante tests de selección, persistencia, compatibilidad de partidas guardadas, ajustes, representación HTML y generación de PDF para jornadas largas.

## v0.12.1 — Diversidad de jornadas y protección de la información (13-12-2026)

- Selector de jornadas equilibrado por RA, canales y dificultad, priorizando pedidos/clientes distintos cuando hay suficientes. Conservar 12 asignados, al menos 10 visibles y dependencias completas.
- Buscador del menú Inicio limitado a encargos y clientes activos; coincidencias sin tildes; no exponer datos del banco global.
- Panel de notificaciones tolerante con eventos de casos retirados o temporalmente ausentes al restaurar partidas antiguas.
- Aviso persistente cuando el navegador no consigue guardar localmente; sin export/import de partidas por decisión de producto.
- Limpieza de ayuda y mensajes finales que aún hablaban de «simulador» y «situaciones piloto».
- Pruebas automáticas de 800 semillas, equilibrio, aislamiento de la búsqueda, notificaciones y fallos de guardado.

## v0.12.0 — Banco final de 100 casos y cobertura del módulo 3005 (10-12-2026)

- Colección C: **35 nuevos casos, 64 intervenciones ES/CA** en cuatro paquetes; total cerrado de **100 situaciones** (cinco piloto, treinta A, treinta B, treinta y cinco C).
- 16 clientes, pedidos y expedientes documentales nuevos. Las fichas aparecen por expediente activo, no se precargan todas.
- Peso especial en técnicas de comunicación y reclamaciones (RA1, RA4), además de venta/asistencia técnica (RA2) y entrega/posventa (RA3). Criterios de práctica curriculares específicos como metadatos de los 35 casos.
- Dos sagas multicanal completas de 3 y 2 episodios con referencias y estados coherentes.
- Pruebas automáticas de 100 casos, 11 paquetes versionados, 16 nuevos expedientes y 43 documentos totales, cobertura de criterios, 700 semillas de jornadas, traducciones, privacidad, recepción contextual, retrocompatibilidad y build estático.
- Guía editorial y curricular de C; límites explícitos: lo oral y la imagen presencial requieren evaluación externa, y la cumplimentación oficial de reclamación no dispone de formulario interactivo específico.
- Sin motor de puntuación de mensajes, PDF de arte final complejo ni atención presencial.

## v0.11.2 — Bandeja de entrada contextual y lenguaje inmersivo (10-12-2026)

- Se corrige el exceso de documentos: únicamente se reciben archivos asociados a pedidos de casos visibles de la jornada. Los archivos de situaciones todavía no desbloqueadas llegan más tarde.
- El historial de cada archivo recibido impide regenerarlo si el alumno lo ha eliminado. Las jornadas antiguas mantienen sus datos y solo se filtran del listado de recibidos los documentos no relacionados con los casos activos.
- Se eliminan metarreferencias a prácticas, documentos ficticios, muestras no reales y a una evaluación automática dentro de la interfaz; se conservan los datos técnicos y el aviso real de almacenamiento local.
- Nuevas pruebas de recepción progresiva, documentos antiguos, recuperación del guardado y limpieza bilingüe de textos heredados.
- Hoja de ruta de nuevas mecánicas (fases de pedidos, decisiones verificables, llegada gradual y posible colección C), todavía no implementadas.

## v0.11.1 — Jornada visible y apagado con informe (10-12-2026)

- Se corrige la impresión inicial de falta de casos: el dashboard ya no recorta la lista a cinco; muestra todos los asuntos activos y distingue 12 asignados, activos, finalizados y próximos.
- El selector prioriza un mínimo de diez casos de arranque de doce cuando existe suficiente catálogo independiente, respetando canales y dependencias de sagas.
- Flujo de fin de jornada en dos fases: finalizar y preparar PDF; solicitar descarga; **apagar y regresar al inicio** por confirmación. Solo entonces se borra la sesión del navegador, sin afectar al PDF descargado.
- Se evita continuar editando respuestas y notas después de finalizar, y se evita duplicar el evento de finalización.
- Se hace visible en el perfil guardado cuántos casos tenía la jornada anterior, sin sobrescribir ni completar automáticamente su contenido.
- Tests de regresión para 700 semillas, 65 casos, dashboard, descarga y cierre, y partidas antiguas.

## v0.11.0 — Auditoría de calidad y segunda colección del banco (10-12-2026)

- Revisión técnica y editorial de la colección A. Corrección de la atribución de un encargo en el diálogo de Taller Tramunt.
- Instagram: imágenes SVG temáticas originales y soporte seguro para imágenes adicionales, verificadas al compilar.
- **30 casos nuevos y completos en colección B** (54 intervenciones bilingües), más los treinta de A y cinco pilotos: **65 en total**.
- **12 nuevos clientes, pedidos y fichas de expediente** de la colección B (24 expedientes nuevos sumando A y B).
- Temáticas con mayor variedad: encuadernación, foliación, QR, tintas directas, risografía, hendido, accesibilidad, corrección lingüística, cantidades, atención positiva y protección en transporte.
- Catálogo interno ampliado con siete orientaciones técnicas bilingües; metadatos educativos `objective` y `evidence` para los treinta nuevos casos.
- Nueva saga de lectura fácil correo → teléfono → Instagram; selección con dependencias completas.
- Pruebas sobre integridad, traducciones, datos, imágenes, 700 semillas reproducibles, archivos virtuales y preservación de sesiones piloto.
- No se ha modificado la interpretación libre de mensajes, los cuatro canales ni la descarga física reservada al PDF final.
- Pendiente de prueba manual en navegador y pilotaje didáctico antes de publicar la versión.

## v0.10.0 — Primera colección de casos de atención al cliente (10-12-2026)

- **30 casos reales de contenido** (55 intervenciones bilingües) en tres paquetes temáticos; se mantienen los cinco pilotos sin editar.
- **12 nuevos clientes**, doce pedidos y doce fichas de archivo ficticias, con expedientes consistentes y consulta interna mediante el sistema de archivos virtual.
- Diversidad: **8 correos, 7 conversaciones de mensajería, 8 llamadas y 7 situaciones de Instagram**; niveles de dificultad 1–3 y RA1–RA4 como metadatos técnicos provisionales hasta cotejar programación.
- Saga de tres episodios del Festival Relleu con dependencia completa y continuidad entre correo, llamada e Instagram.
- Se preservan cuatro canales, selección de hasta 12 casos por jornada, semilla reproducible, sesiones anteriores, redacción libre, revisión docente manual y el informe PDF como única descarga física del VFS.
- El nuevo banco se carga desde archivos independientes y conserva el registro atómico; se añaden pruebas de integridad de datos, traducciones, 160 semillas, archivos recibidos y no regeneración de documentos eliminados.
- Nueva guía editorial para docentes en docs/COLLECTION_A_EDITORIAL.md. Pendiente de pilotaje manual en aula.

## v0.9.2 — Fundamentos del banco ampliado (20-11-2026)

- Registro atómico de paquetes de situaciones versionados; metadatos normalizados de canal, RA, dificultad y etiquetas, y validación inicial de textos ES/CA.
- Auditoría única de integridad del banco: clientes, pedidos, documentos y cadenas de dependencias entre paquetes; CI la ejecuta antes de publicar.
- Selección reproducible de sesiones con cuatro canales cuando sea posible, al menos una gestión visible al inicio y requisitos completos sin introducir secuencias partidas por el límite de 12.
- Las nuevas sesiones guardan información de paquetes/versión. Las respuestas de una situación cuyo paquete desaparezca temporalmente se aparcan, sin borrarlas; vuelven al reinstalar la definición con el mismo ID.
- Validación de imágenes en cualquier paquete, no solo en el piloto. Nuevos tests de un catálogo sintético de 32 casos, selección, auditoría y restauración.
- Guía [docs/CASE_BANK.md](docs/CASE_BANK.md) para próximos paquetes y documentación de arquitectura actualizada.
- **Sin nuevas situaciones activas ni cambios en el escritorio:** siguen cinco casos, cuatro canales y el informe PDF descargable; no se alteran las claves de almacenamiento.

## v0.9.1 — Mantenimiento preventivo e integridad (20-11-2026)

- El sistema virtual impide copiar una carpeta dentro de sí misma o de una subcarpeta, evitando recursiones sin fin y árboles corruptos. Las copias normales se mantienen.
- Los adjuntos asociados a correos solo se incluyen en el envío si todavía existen y están fuera de la Papelera. Restaurarlos vuelve a permitir consultarlos; no se pueden adjuntar archivos después de finalizar la jornada.
- El selector de situaciones detecta dependencias circulares y omite casos cuyos requisitos no existen. Conserva la selección reproducible y la diversidad por canal.
- El validador CI analiza la sintaxis de todos los JavaScript, y revisa dependencias de casos y relación entre archivos recibidos, pedidos y clientes.
- Nuevas pruebas de regresión sin cambiar los cuatro canales, el flujo PDF, el visor, las ventanas ni el diseño.
- README, documentación técnica y hoja de ruta actualizados para diferenciar historial, decisiones vigentes y pendientes reales.
- Sin cambios en la estructura persistida de las partidas ni en las preferencias del alumnado.

## v0.9.0 — Visor interno e iconografía redibujada (20-11-2026)

- Los ficheros de la oficina se abren dentro de Archivos, en un lector más amplio con navegación de vuelta; no hay descarga física de archivos de práctica.
- Se retiran los botones y acciones «Descargar al ordenador» y la API `VFS.download`, así como el generador de PDF de demostración vinculado a esa descarga.
- Las copias dentro de la carpeta virtual «Descargas», la adjunción a correos y el informe PDF entregable siguen disponibles.
- Se rehace el icono Configuración con engranaje simétrico y verificaciones geométricas.
- Se adaptan la documentación y las pruebas (incluido el flujo de navegador) a la lectura interna.

## v0.8.0 — Cuatro canales, recepción verificable de documentos (20-11-2026)

- Se retira de nuevo la atención presencial, descartada en el diseño de producto: aplicación, escenario, iconos, selección, traducciones, CSS y pruebas.
- Se crea `data/received-files.js` con tres documentos PDF didácticos vinculados a clientes y pedidos.
- Nuevo directorio «Archivos recibidos», navegación y previsualización bilingüe. Se puede descargar y consultar el documento desde el canal que lo menciona.
- Las consultas y descargas utilizan archivos reales del sistema virtual; no inventan un documento cuando se hace clic.
- Migración idempotente de sesiones existentes: no repuebla archivos que el alumno haya movido a la Papelera.
- Icono Configuración rediseñado y área de arrastre separada de Papelera.
- Pruebas unitarias para los documentos, la migración, la eliminación/restauración y las regresiones visuales.

## v0.7.0 — Escritorio, legibilidad, correo y quinto canal (20-11-2026)

- Inicio de sesión centrado, incluso con una partida guardada.
- Botón Inicio con iconografía propia, fijo en el centro; se retira la lupa redundante de la barra inferior.
- Recuperación de accesos a aplicaciones en el escritorio, papelera virtual visible y soporte de arrastrar archivos a la papelera.
- Geometría de ventanas recordada entre cierre y reapertura en la misma jornada; Tareas comienza más pequeña.
- Tipografías más grandes; Correo con botón «Responder» que despliega el editor ampliado.
- Cabecera de Correo con nombre de la empresa y etiqueta corporativa, sin `@oficina.example`.
- Recuperado canal presencial y sexto caso piloto enlazado a una llamada; escena con diálogo no duplicado.
- Corregida la posible reapertura del login al omitir la animación de arranque.
- Se conservan temas modulares y funciones de Archivos, adjuntos y PDF.

## v0.6.0 — Integración del asistente y mejoras visuales (20-11-2026)

- Primera configuración centrada en dos pasos, con avatar SVG, sin composición lateral.
- Animación de arranque con progreso después de crear o recuperar la sesión; se puede omitir.
- Punto de no leído anclado y estado «leído» al abrir un correo, sin alterar la obligación de contestarlo.
- Presets 35/65, 50/50 y 65/35 para dos ventanas acopladas.
- Escritorio sin accesos duplicados a las aplicaciones; se mantienen archivos/carpetas del alumno.
- Motor de temas separado y prototipo CSS retro98 preparado, sin opción de activación pública.
- Se mantiene la base modular, archivos virtuales, adjuntos, tareas y canalizaciones CI de la v0.5.

# Historial de versiones

## v0.5.0 — 20/11/2026

- Nuevo arranque de sistema, pantalla de login simulada, recuperación de perfil local y asistente de primera configuración.
- Escritorio vacío al iniciar, accesos directos y barra de tareas solo con aplicaciones abiertas.
- Menú de energía: apagar y abrir informe; reiniciar con doble confirmación.
- Nueva aplicación de Tareas pendientes y ajustes de personalización dentro del sistema.
- Eliminado indicador permanente de guardado. Mensaje de bienvenida mediante aviso temporal.
- Eliminada la atención presencial del catálogo, las vistas y el lanzador.
- Primer filesystem virtual operativo con carpetas, escritorio, descargas, papelera, movimiento, renombrado, duplicado, documentos de ejemplo y adjuntos al correo.
- Informe PDF con adjuntos enviados y acciones sobre archivos.
- Selector de escenarios determinista con cuotas por canal y soporte de dependencias. Migración de guardado basada en IDs, no en el tamaño del catálogo.
- Tests de selección del banco y dos pruebas completas de interfaz y PDF.

## v0.4.0 — 20/11/2026

Primera publicación en GitHub Pages del piloto modular de AtC/OS.
