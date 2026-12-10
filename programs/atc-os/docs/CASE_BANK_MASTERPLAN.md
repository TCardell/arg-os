# AtC/OS — Plan director del banco de casos
*Propuesta pedagógica y editorial · Diciembre de 2026*

> **Documento histórico:** el objetivo original de 120 casos nuevos quedó reemplazado por un banco definitivo de **100 casos totales** (5 piloto + 30 A + 30 B + 35 C), desarrollado en v0.12.0. El contenido siguiente describe la planificación anterior; **no** es la hoja de ruta vigente. Ver [COLLECTION_C_EDITORIAL.md](COLLECTION_C_EDITORIAL.md) y [ROADMAP.md](ROADMAP.md). Los cinco casos piloto permanecen intactos. Este documento amplía la visión de CASE_BANK.md; no sustituye los contratos técnicos de CASE_BANK.md, ARCHITECTURE.md ni PRODUCT_DECISIONS.md.

> **Historial 10-12-2026 — Primera colección implementada:** la rama de desarrollo de AtC/OS v0.10.0 ya contiene **30 casos nuevos (55 intervenciones en ES/CA)**, además de los cinco pilotos, distribuidos en tres paquetes. Hay **12 expedientes** con clientes, pedidos y fichas de archivo ficticios. El contenido sigue pendiente de pruebas didácticas en aula. La colección B de otros 30 casos está implementada en la rama v0.11.0. El resto, hasta alcanzar 120 casos nuevos, sigue pendiente. Ver [COLLECTION_A_EDITORIAL.md](COLLECTION_A_EDITORIAL.md) y [COLLECTION_B_EDITORIAL.md](COLLECTION_B_EDITORIAL.md).

## 1. Objetivo

Crear una oficina gráfica virtual **creíble, extensa, variada y coherente**, con clientes recurrentes, pedidos verificables, documentos de consulta y situaciones que enseñen comunicación profesional, asesoramiento, seguimiento e incidencias.

La calidad es prioritaria: **120 situaciones distintas** no significan 120 mensajes iguales con nombres cambiados.

### Decisiones que debemos conservar

- Solo cuatro canales: correo electrónico, mensajería, llamada telefónica e Instagram (publicaciones y comentarios ya existentes, con posible continuación privada). **La atención presencial fue descartada.**
- Respuestas **libres**: se conservan literalmente y el profesorado las revisa en el informe PDF. El motor **no interpreta ni puntúa semánticamente** lo escrito.
- Los pasos automáticos dependen de datos y **acciones verificables**, no de adivinar qué quiso decir el alumno.
- Cliente, pedido, plazo, archivo y estado deben mantener coherencia entre canales. Un archivo afirmado como «recibido» debe estar de verdad en el sistema virtual y pertenecer al expediente.
- Los documentos de trabajo se consultan en AtC/OS; no se descargan físicamente. **Solo el informe PDF final** sale al ordenador.
- Todos los textos deben estar bien escritos en español y catalán.
- La biblioteca debe equilibrar conversaciones normales, agradecimientos, asesoramiento, conflictos, cambios y reclamaciones.

## 2. Escala de construcción

| Etapa | Nuevos casos | Objetivo |
|---|---:|---|
| Piloto vigente | 5 existentes | Conservar compatibilidad. |
| A · Primera colección | **30** | Banco inicial bien revisado, con cuatro canales y distintos niveles. |
| B · Ampliación | **60 acumulados** | Nuevos clientes, encargos y episodios multicanal. |
| C · Colección extensa | **120 acumulados** | Diversidad suficiente para muchas jornadas y revisiones. |

Los 120 son un horizonte editorial. Las colecciones A y B, con 60 casos nuevos, ya están codificadas en ramas de revisión. Deben probarse con docentes/alumnado antes de publicarse o ampliarse. Debemos decidir si los cinco casos piloto participan en jornadas de clase o permanecen en una colección de demostración.

**Las jornadas siguen siendo de hasta doce situaciones:** así funciona actualmente el selector reproducible del motor. Aumentar el banco no significa aumentar el trabajo del alumno por jornada.

## 3. Familias editoriales (objetivo de 120)

| Familia | Casos | Aprendizajes |
|---|---:|---|
| Consultas y asesoramiento | 16 | Escuchar necesidades y recomendar papeles, acabados y formatos. |
| Presupuestos y ventas | 14 | Solicitar especificaciones y no inventar precios ni promesas. |
| Archivos y preimpresión | 18 | Sangrado, resolución, color, versiones y aprobación de pruebas. |
| Producción y acabados | 16 | Comprobar procesos y consecuencias de cambios. |
| Almacén y entregas | 12 | Preparación, recogidas, transporte, faltantes y autorizaciones. |
| Incidencias y reclamaciones | 16 | Investigar, registrar, comunicar y dar seguimiento. |
| Redes sociales | 10 | Responder públicamente, derivar a privado, cuidar reputación. |
| Privacidad y accesibilidad | 8 | Verificar identidad, tratar datos y adaptar comunicación. |
| Fidelización y seguimiento | 5 | Confirmaciones, agradecimientos y prevención de errores. |
| Coordinación multicanal | 5 | Mantener el contexto al pasar de un canal a otro. |
| **Total** | **120** | |

Estas son **familias pedagógicas**, no canales técnicos. Una familia puede contener casos de distintos canales.

Distribución de canales deseable a largo plazo (aproximada, no cuota rígida): correo 30–34 %, mensajería 25–30 %, teléfono 20–25 %, Instagram 15–20 %. La selección actual solo procura cubrir los cuatro canales cuando puede; aún no equilibra automáticamente dificultad, resultados de aprendizaje o familias.

## 4. Construir un mundo coherente

Antes de programar casos, preparar un **universo compartido**:

**Clientes y empresas.** Conservar los cuatro clientes actuales. Incorporar, gradualmente, asociaciones, comercios, imprentas colaboradoras, restaurantes, museos, autores, centros educativos, entidades deportivas y profesionales del diseño. Variar experiencia técnica, urgencia y estilos comunicativos; **la dificultad no debe depender únicamente de enfados**.

**Pedidos.** Cada encargo debe tener un cliente propietario y datos coherentes: cantidad, soporte, formato, acabado, archivo de referencia, revisión, estado de producción, fecha y condiciones conocidas. Los presupuestos y plazos serán ficticios, pero consistentes.

**Documentos.** Las pruebas PDF, fichas técnicas, presupuestos, partes de producción y registros de recepción deben existir dentro del VFS si el relato exige consultarlos. Nunca fingir que hay un documento o arte final inexistente. Los archivos actuales de práctica son fichas didácticas, no el diseño gráfico original.

**Historias continuadas.** Una empresa puede contactar por correo, después por teléfono y finalmente por Instagram, manteniendo un mismo expediente. Las cadenas de dos o tres episodios son muy útiles, pero no deben acaparar toda una jornada.

**Límites actuales.** El motor NO modifica el estado de producción por interpretar la respuesta libre. Si queremos ramificaciones materiales, habrá que diseñar acciones estructuradas y estados reales; no simular comprensión textual inexistente.

## 5. Primera colección A: 30 casos a redactar

Los siguientes fueron **conceptos editoriales y hoy están implementados en la colección A** con guiones completos: ocho de correo, siete de mensajería, ocho de teléfono y siete de Instagram. La guía editorial recoge sus IDs técnicos y expedientes. La clasificación de RA queda pendiente de revisar con la programación docente real.

| ID de trabajo | Canal | Nivel | Argumento y objetivo |
|---|---|---:|---|
| A-01 | Correo | 1 | Centro cultural pregunta mate o brillo para carteles: identificar lugar de uso. |
| A-02 | Mensajería | 1 | Comercio duda entre adhesivo de papel o vinilo para escaparate: asesorar según duración. |
| A-03 | Teléfono | 1 | Cafetería pregunta si puede recoger cartas terminadas: consultar estado. |
| A-04 | Instagram | 1 | Consulta pública sobre acabados: respuesta orientativa sin inventar presupuesto. |
| A-05 | Correo | 1 | Presupuesto de tarjetas sin suficientes datos: pedir especificaciones completas. |
| A-06 | Mensajería | 2 | Asociación compara tiradas de 300 y 1000 folletos: explicar condiciones. |
| A-07 | Teléfono | 2 | Encargo urgente para mañana: no garantizar plazo sin confirmar producción. |
| A-08 | Instagram | 2 | Duda sobre afirmación «100 % ecológico»: no prometer atributos no comprobados. |
| A-09 | Correo | 2 | PDF sin sangrado: explicar problema y solicitar archivo corregido. |
| A-10 | Mensajería | 2 | Imagen de baja resolución: consultar un documento recibido existente. |
| A-11 | Teléfono | 2 | Cliente no entiende RGB/CMYK: explicación accesible sin prometer color idéntico. |
| A-12 | Instagram | 2 | Solicitud pública de ver archivos de un encargo: respetar confidencialidad. |
| A-13 | Correo | 2 | Cambio de texto tras aprobar una prueba: verificar plazos y consecuencias. |
| A-14 | Mensajería | 2 | Elegir plastificado o barniz: recomendaciones según uso real. |
| A-15 | Teléfono | 2 | Solicitan otro plegado después de preparar producción: comprobar estado. |
| A-16 | Instagram | 2 | Piden fecha exacta de pedido en público: no divulgar información privada. |
| A-17 | Correo | 2 | Actualización del estado de producción: coordinarse antes de confirmar. |
| A-18 | Mensajería | 2 | Entrega parcial de cajas: registrar faltantes y ofrecer seguimiento. |
| A-19 | Teléfono | 1 | Recogida por persona autorizada: explicar comprobaciones previas. |
| A-20 | Instagram | 2 | Usuario publica un dato personal en comentario: no amplificarlo. |
| A-21 | Correo | 2 | Faltan unidades en una tirada: verificar datos y abrir incidencia. |
| A-22 | Mensajería | 3 | Fotografías de un acabado defectuoso: investigar sin anticipar culpables. |
| A-23 | Teléfono | 3 | Cliente frustrado por varias gestiones: escuchar, resumir y registrar. |
| A-24 | Instagram | 3 | Comentario negativo visible: respuesta pública y traslado a privado. |
| A-25 | Correo | 3 | Tercero solicita datos de otro pedido: límites y verificación de identidad. |
| A-26 | Mensajería | 3 | Remitente no identificado pretende modificar dirección de entrega: comprobar autorización. |
| A-27 | Teléfono | 3 | Solicitan información confidencial de un antiguo cliente: alternativa segura. |
| A-28 | Correo | 2 | **Saga 1/3:** modificar cantidad y plazo en un expediente documentado. |
| A-29 | Teléfono | 3 | **Saga 2/3:** recuperar el expediente anterior por otro canal. |
| A-30 | Instagram | 3 | **Saga 3/3:** mantener privacidad y continuidad ante un comentario público. |

La saga A-29/A-30 deberá enlazarse a sus requisitos mediante arrival y seleccionar la **cadena completa**. Los identificadores técnicos definitivos serán estables y se ajustarán al formato que valida el motor.

## 6. Dos ejemplos de la calidad que exigimos

**A-10 · PDF con imagen deficiente.** La clienta afirma que el folleto está listo. El documento está realmente en el VFS y su ficha informa de una imagen con poca resolución. El alumno debe **consultarlo**, explicar qué riesgo presenta y pedir la corrección necesaria. El simulador verifica que se consultó el archivo; **no** puede comprobar automáticamente si la respuesta está bien redactada.

**A-28 a A-30 · Una historia por tres canales.** Un mismo cliente contacta por correo y vuelve por teléfono. Más tarde escribe públicamente en Instagram. Toda intervención debe respetar el mismo pedido, sus plazos y estado. Un botón explícito permite abrir privado; el sistema no deduce esa acción de lo que escribió el alumno.

## 7. Ficha obligatoria antes de codificar

Cada situación debe documentar:

1. Identificador estable, paquete, canal, dificultad, título y versiones ES/CA.
2. **Objetivo de aprendizaje verificable** y resultado curricular (RA1–RA4 del motor, pendiente de alinear con la programación real).
3. Cliente, pedido, contexto y hechos disponibles.
4. Archivos y datos de consulta **realmente disponibles**.
5. Mensaje de apertura, pasos y objetivos de cada respuesta libre.
6. Acciones estructuradas que sí se pueden comprobar: consultar pedido, archivo, producción, ficha de cliente, catálogo, registrar incidencia o abrir privado.
7. Límites y errores profesionales: no inventar fechas, prometer compensaciones, publicar datos o culpar prematuramente.
8. Guía de revisión manual para docente, con varias respuestas aceptables (nunca una única frase secreta).
9. Dependencias de llegada y pruebas de continuidad.
10. Comprobación editorial en catalán y castellano.

### Rúbrica docente propuesta (manual, no automática)

Cinco dimensiones de **0 a 4** (total orientativo 20): precisión y comprensión; claridad y empatía; verificación/procedimiento; solución y seguimiento; privacidad/responsabilidad. El informe PDF conserva las intervenciones literales para que el profesorado valore contexto y criterio. No introducir pseudoevaluación mediante palabras clave.

## 8. Jornadas y futura selección

El motor actual elige hasta doce casos con semilla, incluye requisitos completos y procura cubrir los cuatro canales. **No** tiene todavía modos de dificultad ni selección equilibrada por familia/RA.

A futuro, estudiar:
- **Iniciació:** casos sencillos/medios y orientaciones claras.
- **General:** mezcla profesional de asesoramiento, producción, documentos e incidencias.
- **Repte:** varias situaciones avanzadas y continuidad entre canales.
- **Taller temàtic:** foco en archivos, pedidos, acabados o reclamaciones.
- **Jornada reproducible:** semilla compartible por el docente; no se sincronizan las respuestas ni las cuentas.

Para crear estos modos hay que modificar **y probar** el selector. No anunciar ninguna opción como funcional hasta implementarla.

## 9. Paquetes y seguridad

Mantener el registro atómico actual mediante AtCOS.Data.addPack. Organizar el contenido en paquetes temáticos en data/scenarios (por ejemplo consultas, presupuestos, preimpresión, producción, entregas, incidencias, redes, privacidad y sagas), sin duplicar los datos de clientes y pedidos.

- Cada paquete debe pasar la validación de traducciones, relaciones y dependencias sin ciclos.
- Cada nuevo archivo de escenario debe cargarse en index.html después de clientes/pedidos y antes de scenario-selector.js.
- No añadir datos reales de personas o alumnado.
- No hacer públicas respuestas «secretas» o notas docentes confidenciales dentro del HTML o JS distribuido.
- No cambiar los IDs existentes ni borrar casos a mitad de una actividad. Las sesiones antiguas deben recuperarse sin pérdida de borradores.
- Probar en ARG/OS, URL individual, escritorio/móvil y contextos iframe.

## 10. Criterios de calidad y lanzamiento

Antes de publicar una colección:

- Toda situación debe ser creíble, no repetitiva y tener un objetivo pedagógico propio.
- Toda pregunta debe poder resolverse con hechos conocidos o indicar qué falta por comprobar.
- Revisión lingüística ES/CA de todos los mensajes.
- Auditoría de datos, pedidos, archivos y cadenas completas.
- Pruebas automáticas con npm run ci y tests nuevos por paquete.
- Simular muchas semillas de jornada: cobertura por canal, inicio disponible, diversidad, cadenas posibles y ausencia de sobrecarga de reclamaciones.
- Probar manualmente los casos y el PDF resultante.
- Restaurar una jornada anterior y confirmar que no desaparecen respuestas ni archivos.
- Publicar de forma escalonada, con PR de GitHub, sin alterar el piloto.

## 11. Primer paso

**Pilotar las dos colecciones implementadas (60 casos nuevos) con docentes y alumnado**, revisar tiempos, variedad, claridad lingüística y resultados de aprendizaje; después crear la colección C con expedientes propios, sin repetir situaciones de A y B.

El diseño del banco debe preceder a la escritura masiva de código.
