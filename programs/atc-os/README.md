# AtC/OS — Virtual Graphic Office

**Simulador educativo de atención al cliente en una empresa de artes gráficas.** El alumnado trabaja en un escritorio virtual con correo, mensajería, teléfono, comentarios de Instagram, archivos y tareas. Todas las respuestas son redactadas libremente y se recogen en un informe PDF para revisión del profesorado. No hay evaluación semántica automática.

**Estado:** **v1.0.1** — banco principal cerrado en **100 casos** (cinco piloto + treinta A + treinta B + treinta y cinco C), con 40 expedientes añadidos (clientes, pedidos y evidencias) y cuatro canales: correo, mensajería, teléfono e Instagram. La duración de las jornadas puede configurarse en 6, 9, 12 o, voluntariamente, los 100 casos del banco. Respuestas libres, sin evaluación semántica automática; informe PDF para revisión docente.

**Vista de AtC/OS dentro de ARG/OS:** https://tcardell.github.io/arg-os/programs/atc-os/ (ruta publicada al integrar esta versión en `main`).

## Experiencia

1. Arranque simulado, **inicio de sesión** mediante nombre de alumno y configuración inicial centrada en dos pasos: identidad de empresa y personalización. Tras crear o recuperar la jornada hay un arranque breve con indicador de progreso y botón para omitirlo.
2. Se eligen idioma (castellano/catalán), emoji y color de empresa, nombre ficticio y apariencia. El progreso se guarda localmente.
3. El **escritorio comienza sin ventanas abiertas**, con accesos directos a las aplicaciones, archivos personales y una **Papelera** en la esquina inferior derecha (se pueden arrastrar archivos a ella). El botón **Inicio permanece centrado** en la barra inferior y la búsqueda está dentro del menú Inicio o en `Ctrl+K`. Las aplicaciones abiertas se muestran junto a Inicio.
4. Se puede trabajar con ventanas redimensionables/acoplables, con proporciones rápidas **35/65, 50/50 y 65/35**, y el tamaño se **recuerda al cerrar y reabrir una aplicación durante la jornada**. Tareas abre de forma compacta. El correo ofrece **Responder** para desplegar un editor más ancho, sin mostrar direcciones corporativas ficticias como `@oficina.example`. Los correos se marcan como leídos al abrirlos.
5. La aplicación **Archivos** permite crear carpetas y notas, mover, copiar, renombrar, enviar a la papelera, restaurar y **abrir documentos en un visor integrado**. No descarga al ordenador los documentos de práctica. Se pueden conservar copias dentro de la carpeta virtual *Descargas* y adjuntarlas a correos.
6. **Inicio → Apagar** termina la jornada y abre el PDF. **Inicio → Reiniciar** descarta el progreso previa doble confirmación.

El checklist de **Tareas pendientes** es opcional. Las marcas manuales no se consideran una calificación.

### Limitaciones

El login no es una cuenta real; los datos se quedan en el navegador. Los archivos virtuales del piloto son documentos didácticos consultables dentro de AtC/OS, no archivos de diseño originales. No se descargan físicamente: solo el **informe PDF final del alumno** puede guardarse en el ordenador. La persistencia actual usa `localStorage`, por lo que no debe emplearse para archivos grandes. Para el banco definitivo se prevé IndexedDB. Los cambios en el ordenador físico solo ocurren cuando el usuario descarga un documento expresamente.

## Ejecutar en local

Servir la carpeta raíz con un servidor HTTP, sin instalar dependencias:

```bash
python -m http.server 8000
# Abrir http://localhost:8000
```

## Desarrollo y tests

Se necesita Node.js 20+ solo para la validación y el empaquetado:

```bash
npm run check
npm test
npm run build
npm run ci
```

Además existen `tests/e2e_v05.py` y `tests/e2e_workflows_v05.py` para pruebas de navegador con Playwright. GitHub Actions ejecuta `npm run ci` y publica `dist/` en Pages al hacer push a `main`.

Consulta [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) para detalles de componentes, **[docs/CASE_BANK.md](docs/CASE_BANK.md)** para incorporar paquetes de casos, [docs/ROADMAP.md](docs/ROADMAP.md) para próximas mejoras y **[docs/PRODUCT_DECISIONS.md](docs/PRODUCT_DECISIONS.md)** para decisiones que no deben revertirse sin nueva autorización. El historial cronológico está en **[CHANGELOG.md](CHANGELOG.md)**.

## Privacidad

Este proyecto público **no contiene datos reales de clientes ni alumnos**. Los nombres y documentos de la simulación son ficticios. Los textos redactados por estudiantes se guardan localmente en su navegador; el repositorio GitHub no recopila esas respuestas por sí solo. No debe utilizarse el programa como gestor de información personal real.

## Infraestructura para el futuro tema retro

`js/theme-manager.js` separa el tema del motor de conversaciones, pedidos y ficheros utilizando `data-os-theme`. El tema público por defecto es **modern**. `css/themes/retro98.css` es un **prototipo estructural** para preparar una futura transformación integral de escritorio, ventanas, controles y aplicaciones; **todavía no existe una opción visible para activarlo en el simulador**. En desarrollo se puede probar llamando a `AtCOS.ThemeManager.apply('retro98')` desde las herramientas de depuración.

**Nota histórica v0.6:** esa versión se desarrolló sobre la v0.5 del repositorio, sin sustituir módulos por el ZIP antiguo v0.4. Conserva las aplicaciones de Archivos y Tareas, los adjuntos y los tests existentes.

## Cambios de v0.7

- Pantalla de inicio de sesión realmente centrada, incluso cuando hay una partida guardada.
- Logo Inicio con SVG personalizado y posición fija en el centro de la barra de tareas; eliminada la lupa redundante (la búsqueda sigue disponible en Inicio).
- Escritorio con iconos de aplicaciones, documentos del alumno y Papelera arrastrable; siguen funcionando el menú Inicio y las apps abiertas.
- El gestor recuerda las dimensiones manuales de cada ventana al cerrarla y reabrirla **en la misma ejecución del simulador**. No persiste esas posiciones entre recargas de página; las respuestas y documentos sí se guardan.
- Tareas pendientes abre en una ventana más pequeña; tipografía más legible y Correo con botón Responder y editor ampliado.
- Atención presencial restaurada como quinto canal con un caso piloto relacionado con una llamada, sin duplicación del mensaje del cliente.

**Importante:** `@oficina.example` ya no se muestra en la cabecera de Correo. Las direcciones de los clientes de prueba siguen siendo datos de simulación, no buzones reales.

## Novedades de v0.8

- **Fuera Presencial:** eliminada la aplicación, el caso de mostrador y su registro como quinto canal. Queda asentado como decisión de producto en `docs/PRODUCT_DECISIONS.md`.
- **Archivos recibidos reales dentro de la simulación:** el explorador incorpora la carpeta *Archivos recibidos*, con tres registros PDF de práctica ligados a los pedidos P-1847, P-2081 y P-3042. Se pueden consultar, abrir dentro de la aplicación, mover, copiar, eliminar/restaurar y adjuntar; no se descargan al ordenador.
- El caso de Júlia **ya tiene un archivo recibido en el sistema**: al pulsar «Consultar archivo recibido» desde Mensajes se abre ese documento en Archivos. El correo también puede enlazar a documentos de pedidos existentes, sin simular que venían adjuntos a ese email.
- **Integridad:** el indicador de recepción depende del archivo presente, no de una ficha estática. Si se mueve a la Papelera no consta disponible; al restaurarlo vuelve a aparecer. Las partidas antiguas reciben una única migración, sin recrear documentos eliminados.
- El icono vectorial de **Configuración** se ha rediseñado y la zona «Soltar en el escritorio» se ha trasladado arriba a la derecha, separada de la Papelera.
- Los documentos PDF de clientes son **representaciones didácticas creadas para esta práctica**, con contenido técnico consultable. **No se hacen pasar por los archivos gráficos originales** (arte final) del cliente. Para usar PDF originales en el futuro habrá que incluir recursos reales junto a los escenarios.
- Se elimina un botón sin función de la vista de archivos y se revisa la coherencia de la acción «Consultar archivo».

**Conserva:** todos los demás módulos de la v0.7, los archivos propios creados por el alumno, su informe y las funciones de escritorio. El tema Windows 98 sigue como prototipo no activado.

## Novedades de v0.9

- **Visor de documentos dentro de Archivos:** pulsar un archivo abre su contenido en una vista de lectura amplia, con información del documento y opción de volver a la carpeta. Funciona con fichas PDF simuladas y notas de texto. Español y catalán.
- **Eliminada por completo la descarga real de archivos virtuales:** el explorador deja de mostrar «Descargar al ordenador» y `AtCOS.VFS.download` deja de existir. La carpeta *Descargas* sigue siendo exclusivamente una carpeta **virtual del simulador**, útil para organizar copias y adjuntos.
- **Se mantiene expresamente la exportación del informe PDF final**, que sí es el documento que el alumno debe entregar al profesor.
- **Icono de Configuración redibujado desde cero:** engranaje SVG simétrico de ocho dientes y aro central, comprobado con un renderizado y test de límites 24×24.

## Mantenimiento v0.9.1

Actualización de compatibilidad **sin cambios visuales ni nuevos canales**: bloquea copiar una carpeta dentro de sí misma o de una subcarpeta; verifica que los adjuntos sigan presentes y fuera de la Papelera antes de enviarlos; impide adjuntar tras finalizar la jornada; evita casos huérfanos o dependencias circulares; comprueba sintaxis JavaScript y relación de documentos recibidos con pedidos/clientes en CI. Las sesiones guardadas siguen usando el mismo formato y la misma clave de almacenamiento. Las decisiones activas de producto están en `docs/PRODUCT_DECISIONS.md`, no en los apartados históricos de versiones anteriores.

## Preparación para ampliar el banco (v0.9.2)

- Los casos se registran en **paquetes versionados y atómicos**: una situación mal definida no deja un paquete instalado a medias. `AtCOS.Data.audit()` examina coherencia de clientes, pedidos, traducciones, archivos y dependencias entre paquetes.
- `ScenarioSelector.choose()` selecciona hasta 12 casos por jornada mediante una semilla reproducible, intentando representar los cuatro canales y respetando **cadenas de requisitos completas**. No añade casos que no puedan empezar o desbloquearse razonablemente en esa jornada.
- Una jornada nueva conserva la relación con las versiones de paquetes usadas. Las partidas antiguas **no reciben casos nuevos automáticamente**; si una definición de caso falta temporalmente, su redacción se conserva en `parkedCases` y se recupera cuando regresa el mismo ID.
- Se añaden pruebas con un banco simulado de 32 situaciones, sin insertar nuevas situaciones en la interfaz. **Esta sección describe el estado histórico de v0.9.2; el catálogo actual tiene 100 casos.**

Guía para crear el banco real: **[docs/CASE_BANK.md](docs/CASE_BANK.md)**.


## Banco docente v0.10.0 — Primera colección A

La primera colección contiene **30 situaciones nuevas bilingües** (ocho correos, siete mensajerías, ocho llamadas y siete episodios de Instagram), con 55 intervenciones y consignas abiertas. Se han añadido **12 empresas y expedientes** con documentación ficticia consultable dentro del gestor de archivos. Los cinco casos piloto de v0.9.2 siguen intactos.

- **Paquetes:** data/scenarios/a-asesoramiento.js (10), a-produccion.js (10) y a-incidencias.js (10).
- **Datos compartidos:** data/clients-casebank-a.js, data/orders-casebank-a.js, data/received-files-casebank-a.js.
- **Secuencias relacionadas:** tres episodios enlazados del Festival Relleu, de correo a teléfono e Instagram, con dependencias verificadas.
- **Disponibilidad:** el selector ofrece hasta 12 situaciones por jornada; no abre todas las situaciones ni las asigna en bloque. Las sesiones antiguas guardadas conservan su propio catálogo/estado.
- **Limitación explícita:** el alumno redacta libremente; el programa registra acciones y respuestas, pero no interpreta su calidad. El informe PDF se revisa manualmente.
- **Documentos:** el VFS recibe fichas didácticas ficticias de expediente; las pruebas de diseño originales no están incluidas. Solo el informe PDF del alumno puede descargarse del entorno virtual.
- **Control de calidad:** \`npm run ci\` revisa scripts, relaciones, traducciones, dependencias, más de cien semillas de jornada, documentación y restauración sin regenerar archivos eliminados.
- **Guía editorial y criterios docentes:** [docs/COLLECTION_A_EDITORIAL.md](docs/COLLECTION_A_EDITORIAL.md).
- **Plan de ampliación:** [docs/CASE_BANK_MASTERPLAN.md](docs/CASE_BANK_MASTERPLAN.md). El objetivo editorial definitivo se ha fijado en 100 casos y está implementado en la colección C.

**Nota de implantación docente:** revisar el contenido y ejecutar una sesión de prueba con cada canal antes de utilizarlo en una actividad evaluable. Las fechas, empresas, documentos y pedidos son ficción didáctica.

## Banco docente v0.11.0 — Segunda colección B

La colección B añade **30 casos bilingües y 54 intervenciones** con temáticas de encuadernación, paginación, QR, tintas directas, hendido, lectura fácil, control de cantidades, logística y comunicación positiva. Incluye **12 nuevos clientes, 12 pedidos y 12 documentos simulados** dentro del VFS, además de siete nuevas fichas de consulta técnica para el alumnado.

- **Casos B:** ocho correos, siete mensajerías, ocho llamadas y siete situaciones en Instagram, repartidos en tres paquetes independientes.
- **Disponibilidad:** el banco ahora tiene 65 casos (cinco piloto + treinta A + treinta B), pero cada jornada contiene **hasta doce**; no se obliga al alumno a resolver todo el catálogo.
- **Continuidad:** la saga B de lectura fácil encadena correo → teléfono → Instagram, sin afirmar que la nueva prueba se haya recibido ni aprobado cuando no consta.
- **Calidad editorial:** se ha corregido una atribución errónea del encargo en la colección A, se han incorporado ilustraciones temáticas SVG originales y se han ampliado las comprobaciones de correspondencia entre datos y conversaciones.
- **Metadatos:** casos B con `objective.es/ca` y `evidence[]` como referencias formativas; no son puntuaciones ocultas ni requisitos automáticos.
- **Guía:** [Colección B y criterios de revisión docente](docs/COLLECTION_B_EDITORIAL.md). Los resultados de aprendizaje RA1–RA4 siguen sin mapearse oficialmente a la programación del módulo.
- **Revisión:** esta versión está preparada para pilotaje manual en navegador y aula; superar CI no implica que la evaluación didáctica esté concluida.

Como siempre, los archivos PDF simulados del VFS son fichas internas; **solo el informe del alumno** es una descarga real.

## v0.11.1 — Distribución de casos y cierre de jornada

- Cada jornada nueva selecciona **12 casos**, de los cuales al menos **10 son visibles al comenzar** cuando el banco dispone de asuntos independientes suficientes. Los restantes aparecen al completar las situaciones previas, manteniendo las sagas.
- El **escritorio muestra todos los casos activos** en lugar de limitar su lista a cinco, e indica cuántos están asignados, disponibles, completados y pendientes de llegada.
- Las **jornadas antiguas reanudadas no se rellenan automáticamente** con casos nuevos: se conserva su contenido y se indica el número de casos en el perfil guardado.
- **Apagar y generar informe** ahora conduce al informe en estado finalizado. El usuario debe **descargar el PDF** y, después, puede pulsar **Apagar y volver al inicio**; esta acción, previa confirmación, borra la jornada del almacenamiento del navegador. El archivo PDF descargado permanece en el equipo.
- Las respuestas y notas de la jornada finalizada ya no pueden modificarse. No se borra ninguna sesión automáticamente al abrir o preparar el informe.
- Se añaden pruebas automáticas de selección, visualización del escritorio, finalización, informe y restauración de una jornada anterior.


## v0.11.2 — Archivo recibido por jornada y lenguaje de oficina

- **Documentos relevantes:** las jornadas nuevas solo reciben fichas asociadas a casos actualmente visibles. El banco total conserva 27 archivos en sus recursos, pero no se inyectan los 27 a cada alumno.
- **Llegada progresiva:** si una gestión dependiente se desbloquea y tiene su propio archivo, este aparece en «Archivos recibidos». Las pruebas evitan duplicaciones al abrir el Explorador varias veces.
- **Persistencia respetada:** los archivos previamente movidos, eliminados o adjuntados no se reconstruyen automáticamente. Las jornadas creadas con versiones anteriores conservan sus documentos en el guardado; los documentos no relacionados con los casos activos dejan de saturar la bandeja de recibidos sin borrarse de la partida.
- **Inmersión:** retirada de expresiones como «documento ficticio», «ficha didáctica», «PDF de práctica» o «no es el arte final real» de la experiencia de lectura de la oficina. Las fuentes y también las vistas de archivos heredados ocultan esos avisos; las comprobaciones técnicas del expediente se mantienen.
- **Transparencia:** el aviso sobre almacenamiento **local** y la descarga de informe se conserva porque explica una característica real que el usuario debe conocer.
- **Límites:** las vistas previas de estos documentos están basadas en contenido textual de la ficha; no se han generado nuevos artes finales gráficos PDF. El banco conserva 65 casos y el informe PDF descargable sigue funcionando.
- **Próximas dinámicas:** [Plan de expansión de estados de pedido, pruebas, acciones y colección C](docs/NEXT_MECHANICS.md). Las mecánicas futuras están propuestas, no implementadas.


## v0.12.0 — Banco final de 100 casos

- **35 nuevos casos de la colección C**, con **64 intervenciones** bilingües, sumados a 5 pilotos, 30 de la colección A y 30 de la B.
- **16 nuevos clientes, pedidos y expedientes**. Total de 40 expedientes añadidos entre A/B/C, con documentación contextual y llegada ligada a casos activos.
- **Cobertura docente prioritaria:** más situaciones de RA1 (escucha, preguntas, público y tono) y RA4 (reclamaciones formales, evidencias, alternativas y coordinación). Se conservan venta, información al cliente, albaranes, entrega, conformidad, posventa y asesoramiento técnico de Artes Gráficas.
- **Dos nuevas sagas:** Ona Viva (correo → llamada → mensajería) y Llibreria Estiu (teléfono → correo), sin cambios mágicos de pedidos basados en la respuesta escrita.
- Los casos C incorporan `criteria` (criterios específicos RA1–RA4 que se pueden **practicar**) además de objetivo ES/CA y acciones de consulta sugeridas. Los campos no se interpretan ni puntúan de forma automática.
- **Guía final:** [Colección C y correspondencia curricular](docs/COLLECTION_C_EDITORIAL.md). Referente: módulo 3005 del RD 356/2014; la competencia oral y la imagen profesional presencial requieren actividades complementarias.
- **Banco cerrado:** las mejoras posteriores deben centrarse en depuración, accesibilidad, mecánicas útiles y revisión docente, no en aumentar el número por rutina.
- **Control de calidad:** `npm run ci` en la raíz y en AtC/OS, auditoría de datos, traducciones, dependencias, 700 semillas reproducibles, archivos vinculados y restauración de guardados anteriores.

La aplicación continúa con **cuatro canales**; no se ha introducido atención presencial ni un sistema que pretenda comprender automáticamente respuestas libres.

## v0.12.1 — Calidad de las jornadas, búsquedas y guardado

- **Variedad curricular de cada jornada nueva:** cuando el banco lo permite, el selector representa los cuatro RA, los cuatro canales, al menos un caso de iniciación y uno avanzado, y prefiere clientes distintos. Continúan los doce casos por jornada, con al menos diez disponibles al comenzar y las sagas completas; no altera sesiones guardadas.
- **Búsqueda contextual:** el menú Inicio solo muestra clientes, pedidos y casos asignados **y ya visibles** en esa jornada. No revela encargos ajenos del banco de cien casos. La búsqueda admite nombres sin tildes para encontrar nombres con tildes.
- **Restauración segura:** las notificaciones que apunten a un caso histórico ya ausente del catálogo no provocan errores al abrir el panel.
- **Protección del trabajo:** si el almacenamiento local está bloqueado o lleno, aparece un aviso persistente en la oficina. No se incorpora exportación/importación de partidas, conforme a las decisiones de producto previas.
- **Limpieza:** ayuda sin metarreferencias innecesarias y mensaje correcto al completar los asuntos de la jornada, en catalán y castellano.
- **Pruebas:** nuevas comprobaciones de selección equilibrada mediante 800 semillas, búsqueda restringida, notificaciones de partidas antiguas, guardado y textos bilingües.

La aplicación sigue siendo una oficina local con cien casos, cuatro canales y evaluación docente de la expresión libre. Una prueba humana en navegador y aula sigue siendo necesaria.

## v0.13.0 — Opciones de personalización de la oficina

Se incorporan **12 nuevas opciones en Ajustes**: cuatro fondos adicionales de escritorio (CMYK, papel, risografía y medianoche); tamaño de interfaz; densidad visual; alineación de la barra de tareas; sonidos discretos generados localmente; estilo de avisos; orden de los asuntos; destacado de los nuevos; duración (6, 9, 12 y **todos los 100 casos**); nivel de reto; preferencia temática (RA1–RA4); y un resumen de cierre con actividad por canal y progreso.

**Principio de seguridad:** los ajustes se guardan en una clave local separada (`atc-os-preferences-v1`), no sustituyen ni reformatean las partidas anteriores y se pueden restablecer. Los cambios visuales se aplican al guardar. Duración, dificultad y temática se aplican **solo al crear una jornada nueva**: no cambian los casos ni las respuestas de una partida abierta. La preferencia temática aumenta la frecuencia de un RA pero **no excluye los demás**; la dificultad también es una preferencia, no un filtro absoluto. Los sonidos están apagados por defecto y solo suenan tras una acción del usuario; no se utilizan archivos de audio externos.

### Jornada extra larga (100 casos)

Al seleccionar **100 casos** el motor toma los 100 IDs del catálogo actual sin alterar contenidos ni crear duplicados. Los casos con llegada dependiente permanecen bloqueados hasta completar sus predecesores; los de llegada por número de gestiones mantienen esa condición. El dashboard muestra un grupo inicial y un botón para desplegar toda la lista, para que una jornada larga no haga inmanejable el escritorio. El informe y el PDF incluyen la **totalidad de los casos**, también los no atendidos si se finaliza antes de tiempo.

Este modo **no está pensado para una sesión de clase ordinaria**; conviene guardar el progreso localmente y no borrar datos del navegador. La duración y las preferencias sobreviven al reinicio o apagado del simulador, pero el cierre completo de una jornada sigue eliminando sus datos locales una vez confirmado y descargado el PDF. La experiencia normal sigue configurada por defecto con **12 casos, dificultad equilibrada y todas las temáticas**.

Todos los cambios se someten a `npm run ci` y pruebas específicas de configuración, selector, sesiones previas, historial de casos, PDF e interfaz.

## v1.0.0 — Versión estable del banco de 100 casos (13-12-2026)

- Se cierra el banco principal en **100 casos** y se conserva la experiencia bilingüe en cuatro canales, jornadas de 6/9/12/100, sagas, archivos recibidos, guardado local e informe PDF.
- Etiqueta de Ajustes más clara: «**Restaurar opciones**» / «**Restaurar opcions**». La función sigue restableciendo únicamente las preferencias configurables, sin borrar una jornada guardada.
- Firma discreta «**T. Cardell**» enlazada a `https://argllomparttc.neocities.org/`, exclusivamente en la pantalla de configuración inicial. El enlace abre otra pestaña y no altera el escritorio, su menú Inicio ni el cierre de jornadas.
- Actualización del catálogo público: ya no indica incorrectamente que las jornadas se limitan a doce asuntos; incluye la opción voluntaria de cien casos.
- Publicación sujeta a `npm run ci` y pruebas de regresión de presencia/ausencia de la firma, idioma, versión, 100 casos, historial de partidas, selector, VFS e informe PDF.

El estado **estable** significa que la funcionalidad principal está cerrada y las comprobaciones automatizadas han pasado. No sustituye una revisión visual manual en diversos navegadores ni un pilotaje docente; las mejoras posteriores deben ser puntuales.

## v1.0.1 — Ubicación corregida de la firma

La firma «T. Cardell» enlaza a https://argllomparttc.neocities.org/ y aparece **exclusivamente en la pantalla inicial de acceso**, donde se introduce el nombre de usuario. Ya no se muestra en ninguna de las dos fases de configuración (empresa/colores) ni en el escritorio. No cambia la lógica de los 100 casos, partidas guardadas, ajustes, canales o generación del PDF.
