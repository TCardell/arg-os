# AtC/OS · Próximas mecánicas (banco principal completado)

**Estado:** propuestas de mecánicas para después de v0.12.0. La colección C de 35 casos ya está implementada, por lo que su planificación original figura abajo solo como referencia histórica.  
**Base real:** 100 casos (cinco piloto + treinta A + treinta B + treinta y cinco C), cuatro canales, jornadas de doce casos, redacción libre, PDF de actividad y archivos virtuales.

## Principios

1. **Oficina creíble.** El usuario no debe leer disclaimers, referencias al motor ni soluciones dentro de los expedientes. La información debe parecer propia de una empresa gráfica: briefing, presupuesto, prueba, albarán, incidencia, correos y archivos realmente recibidos.
2. **Evidencia antes que automatismos.** Las decisiones del cliente dependen de estados y acciones explícitas, no de buscar palabras sueltas en las respuestas del alumno.
3. **Progresión.** Introducir las mecánicas con casos fáciles y sin saturar al alumno desde el primer minuto.
4. **Persistencia y accesibilidad.** Nuevos módulos opcionales y versiones de estado compatibles con jornadas anteriores. Interfaces por teclado, lenguaje ES/CA y buena lectura en pantallas escolares.
5. **Evaluación docente.** No fingir que el programa comprende el texto libre: el informe registra decisiones, datos consultados y respuestas literales para revisión.

## Prioridad 1 — Estados de pedido y archivo (versión posterior)

Diseñar un expediente que evolucione realmente: **solicitud → presupuesto → prueba → revisión → aprobado → producción → entrega**. Acciones estructuradas («Solicitar archivo corregido», «Registrar incidencia», «Preparar presupuesto» y «Marcar prueba recibida») cambian estados del expediente únicamente cuando se cumplen las condiciones.

- En casos adecuados, la llegada de un nuevo documento deja el anterior en su histórico (v1/v2) en lugar de reemplazarlo.
- No se permite «aprobar para producción» sin comprobaciones y una acción explícita: un mensaje cordial nunca modifica por sí solo un encargo.
- Los cambios se reflejan en la ficha del pedido, los nuevos mensajes y el PDF final.
- Añadir pruebas que comprueben que reabrir la partida no reescribe el historial ni duplica documentos.

**Primer prototipo recomendado:** tres casos encadenados de un mismo cliente, con cambio de texto, nueva prueba y autorización de impresión.

## Prioridad 2 — Decisiones profesionales verificables

Introducir pequeñas actividades con entradas estructuradas donde sí exista una respuesta objetiva:

- **Reparto de unidades.** Comprobar que varias tiradas parciales suman el total autorizado, informar del error y pedir confirmación.
- **Preimpresión.** Comparar dos fichas de exportación, sangrado, perfil de color, dimensiones y resolución.
- **Planificación.** Elegir orden de trabajos en función de fecha comprometida y disponibilidad de materiales.
- **Transporte.** Evaluar una lista de verificación para evitar mezclar protección de producto y embalaje decorativo.

Estas acciones pueden dar retroalimentación automática **solo cuando el programa dispone de datos inequívocos**. La calidad del mensaje libre sigue revisándola el profesor.

## Prioridad 3 — Más vida en la oficina

- **Bandeja de entrada gradual.** Ya iniciada en la corrección v0.11.2: los documentos aparecen ligados al pedido activo; ampliar en el futuro a mensajes y acontecimientos con momentos concretos de la jornada.
- **Avisos y seguimiento.** Una solicitud no contestada puede generar una llamada o mensaje posterior, sin castigar arbitrariamente al alumno.
- **Tablero de prioridades.** Señalar urgencia, fase, próxima acción y responsabilidad, con opción de ordenar el trabajo.
- **Relación a largo plazo.** Un cliente satisfecho reaparece con una repetición de pedido; otro pide presupuesto después de una incidencia bien documentada. Los hechos deben depender del expediente, no de supuestas emociones inferidas por IA.

Evitar un cronómetro punitivo: los alumnos necesitan tiempo para leer, investigar y escribir bien.

## Archivo histórico: ideas antiguas de colección C (sustituidas por la colección real de 35 casos)

Distribuir diez casos en cada bloque, ES/CA y cuatro canales:

**C01–C10 · Presupuestos y producción:** cantidades alternativas; urgencias reales frente a estimadas; papel disponible; mermas; presupuestos comparados; doble versión lingüística; pruebas de sangrado; imposición; cambio de acabado; autorización antes de imprimir.

**C11–C20 · Archivo y calidad:** confusión entre versiones; adjunto equivocado; código QR que funciona en pantalla y falla en soporte; una imagen vinculada ausente; tipografías no incrustadas; diferencias de tinta plana/CMYK; texto cortado; hoja fuera de orden; plegado incompatibles; recuento en almacén.

**C21–C30 · Coordinación y clientes:** visita de proveedor (sin canal presencial obligatorio; gestionar por llamada/correo); confirmación de recogida; paquete entregado a dirección incorrecta; queja pública que pasa a privado; seguimiento de una prueba; valoración positiva y segundo pedido; cambio de responsable del encargo; recordatorio de un documento pendiente; disputa entre objetivos de marketing y legibilidad; revisión final de campaña.

La colección C debe combinar **decisiones técnicas**, interacción comercial y relaciones constructivas. Antes de redactarla, crear entre 8 y 12 expedientes maestros y comprobar que cada caso añade una destreza distinta.

## Qué medir al pilotar

- Cuántos casos pueden completar los alumnos por sesión, y cuánto tiempo dedican a consultar documentos.
- Dónde confunden «recibido», «verificado», «aprobado» y «producido».
- Si se entienden las acciones de oficina sin explicaciones de que se trata de un programa.
- Si los documentos son suficientemente informativos para responder, pero no dan la respuesta hecha.
- Si los canales y niveles están bien equilibrados.
- Si el informe permite al profesor comprender las decisiones y las respuestas.

**Próxima entrega recomendada:** pilotaje del banco de 100 casos y, solamente si resulta pedagógicamente útil, un prototipo pequeño de estados de pedido y documentos versionados. No ampliar el banco por cantidad.
