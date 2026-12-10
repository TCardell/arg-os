# PRISMA — README técnico

> **Versión:** 2.6 · **Estado:** definitiva para uso en clase (copia congelada)  
> **Fecha de validación:** 15 de noviembre de 2026  
> **Archivo principal:** `PRISMA_v2.6_DEFINITIVA.html`  
> **Idioma de documentación:** español  
> **Idiomas del simulador:** castellano y catalán

## 1. Qué es

**PRISMA** es un simulador didáctico de **elaboración y asesoramiento de presupuestos gráficos**, destinado a actividades de Atención al Cliente en Artes Gráficas. Las siglas significan **Presupuestos, Rentabilidad, Impresión, Soluciones, Materiales y Asesoramiento**.

El estudiante asume el papel de profesional de atención al cliente de una imprenta ficticia. Recibe encargos, interpreta necesidades, selecciona una propuesta de producción, calcula precios y márgenes y explica por escrito al cliente sus decisiones. Después presenta el presupuesto y recibe una valoración orientativa.

**Objetivo de la actividad:** trabajar la interpretación de pedidos, la elección justificada de materiales y procesos, la viabilidad económica y la comunicación comercial. **Evidencia recomendada:** el **PDF del informe de jornada** que genera PRISMA con los diez encargos.

## 2. Distribución y requisitos

- **Formato:** un único documento HTML con CSS y JavaScript incorporados.
- **Dependencias externas:** ninguna. No utiliza CDN, API, servidor ni base de datos.
- **Instalación:** no requiere instalación; puede abrirse en un navegador moderno o publicarse como archivo HTML estático (por ejemplo, en Neocities).
- **Navegador recomendado:** una versión actualizada de Chrome o Edge; también puede funcionar en otros navegadores modernos. Esta validación se ha realizado en Chromium, no constituye certificación en todos los navegadores.
- **Internet:** no es necesario para ejecutar el simulador ni para generar los PDF una vez que el HTML está disponible. La publicación y acceso a una página alojada sí requieren conectividad.
- **Almacenamiento:** `localStorage` del navegador. Para un uso en clase más fiable, se recomienda acceder desde **una URL estable** en lugar de abrir copias del archivo en ubicaciones distintas.
- **Pantallas:** interfaz adaptable a escritorio, tableta y teléfono. El uso principal resulta más cómodo con ordenador, teclado y ratón.

### Archivos de la entrega

| Archivo | Función |
| --- | --- |
| `PRISMA_v2.6_DEFINITIVA.html` | Programa ejecutable completo, listo para publicar. |
| `README_PRISMA_v2.6_DEFINITIVA.md` | Documentación técnica, instrucciones de aula y criterios de conservación. |

El nombre *definitiva* identifica esta entrega estable. **El contenido del HTML es idéntico a `PRISMA_v2.6.html`: no se ha modificado su código para renombrarlo.**

## 3. Flujo de uso del alumnado

1. Abrir el HTML o su dirección web y seleccionar el idioma; opcionalmente elegir tema de color, emblema y modo oscuro.
2. Introducir el **nombre del alumno/a** y el **nombre de la imprenta**; iniciar una partida nueva o pulsar **Continuar partida** si existe una guardada.
3. Elegir uno de los **10 encargos** que aparecen en la bandeja de trabajo.
4. Leer el **Encargo del cliente**, incluidos los límites de presupuesto y plazo. Consultar el **Catálogo de producción** cuando sea necesario.
5. Configurar categoría de producto, cantidad, formato, soporte, color, caras, sistema de impresión (digital u ófset cuando procede), acabado, archivos, entrega, urgencia, margen y descuento opcional.
6. Observar los **precios orientativos**, los gráficos y la calculadora en tiempo real. Revisar el resumen esquemático de la propuesta.
7. **Solo cuando el cliente lo solicita**, realizar la consulta previa o guardar **dos alternativas técnicas diferentes** y recomendar una.
8. Escribir una **justificación comercial en palabras propias** (el formulario exige al menos 40 caracteres). Se debe explicar por qué las elecciones responden al pedido, no limitarse a enumerarlas.
9. Si se desea, abrir **Consultar al jefe/a**: es una pista voluntaria que queda registrada cuando se consulta con la configuración completa. Presentar el presupuesto, revisar el resultado y continuar.
10. Cuando el contador indique **10/10**, abrir **Informe de jornada**, pulsar **Descargar PDF** y entregar **ese dossier final** por el aula virtual.

**Importante para la clase:** el presupuesto PDF individual de cada encargo **no sustituye** al PDF de la jornada. Antes de enviar, verificar que el informe contiene los diez presupuestos y el nombre del alumno/a.

## 4. Contenido y mecánicas del juego

- **25 modelos de encargo** en el banco interno (`CASE_BANK`).
- **10 encargos por partida**, seleccionados aleatoriamente, con **2 de cada una de las 5 familias**: folletos, tarjetas, trípticos, carteles y cuadernillos.
- Se garantiza la presencia de, al menos, un encargo de **consulta al cliente** y uno de **comparación de alternativas** durante la jornada. No se exigen estas mecánicas en todos los casos.
- **Consulta:** cada caso designado ofrece tres preguntas preparadas; hay que identificar qué información es necesaria para el presupuesto y escoger la pregunta pertinente.
- **Comparación:** el caso designado pide guardar dos alternativas con diferencias técnicas suficientes y seleccionar cuál se recomienda.
- **Catálogo:** materiales, formatos, acabados y convenciones técnicas propias del simulador; no es una tarifa profesional real.
- **Personalización:** 12 colores y 12 emojis; sin selección se aplica la presentación predeterminada. También hay cambio de idioma y modo oscuro.
- **Ayudas:** consejos cerrables por partida y revisión opcional del jefe/a.
- **Seguimiento:** estados pendiente / en elaboración / enviado; puntuaciones, beneficios orientativos, resumen de jornada y enlaces PDF.

## 5. Modelo de costes y evaluación

### Costes didácticos

El cálculo se realiza en el navegador mediante `quote(spec)`. Incluye, según el caso, preparación, papel, impresión, manipulados, archivos, entrega, urgencia y margen; aplica **IVA simulado del 21 %**. El motor compara digital y ófset utilizando costes y tiempos internos, no tarifas del mercado.

El **margen comercial** se calcula sobre el precio de venta **sin IVA**. Un descuento reduce el precio y puede reducir el margen real: **no es obligatorio aplicar descuentos**. La evaluación contempla, entre otros aspectos, un umbral de **15 % de margen real**. Los importes y los plazos son **ficticios y consistentes dentro de PRISMA**, pero no son presupuestos utilizables comercialmente.

### Evaluación orientativa

El motor utiliza `evaluationCore(c, spec)` / `evalQuote(c, spec)` y `diagnose(c, spec)` para puntuar y explicar errores. Entre otros criterios comprueba:

- Categoría de producto (una categoría claramente equivocada obtiene **0/100**).
- Cantidad solicitada, presupuesto máximo y plazo.
- Coherencia técnica con materiales, formatos, caras impresas, acabados y archivos.
- Margen real y adecuación comercial a la prioridad expresada.
- Consulta al cliente o comparación **cuando el caso concreto las exige**.

**La cantidad normalmente debe coincidir con la solicitada**. Existe una tolerancia limitada para el caso que expresamente pide una cantidad aproximada («unos 850»). El alumno puede consultar al jefe/a antes de presentar; el informe registra si ha utilizado la pista.

Tras cada entrega hay comentarios y una propuesta de referencia. **La propuesta de referencia no es necesariamente la única correcta.** La valoración es una rúbrica automática simplificada, no una calificación docente completa: **PRISMA solo valida la longitud mínima de la justificación escrita; no comprende ni califica su calidad argumentativa**. Conviene que el profesor revise ese texto y la pertinencia de las decisiones.

## 6. Guardado de partida

PRISMA guarda la partida automáticamente en `localStorage` con la clave:

```text
prisma_v2_student_session
```

El estado contiene la identidad introducida, la imprenta, el identificador de sesión (`PR-...`), preferencias, textos y opciones, los 10 encargos elegidos, borradores, preguntas, alternativas, puntuaciones y datos para los informes. **No hay envío de estos datos a un servidor por parte del simulador.**

Al volver a abrir la aplicación se muestra la **portada** y, si hay datos conservados en ese mismo navegador y origen, se ofrece **Continuar partida**. Al iniciar una nueva partida se solicita confirmación porque se **reemplaza la partida anterior**; la opción de reinicio elimina los datos locales de esa partida.

**Limitaciones relevantes:**

- El guardado es **local**, no se sincroniza entre ordenadores, navegadores, perfiles o dominios.
- Borrar los datos del sitio, utilizar ciertos modos privados o cambiar la dirección de alojamiento puede impedir recuperar el progreso.
- Hay **una sola partida guardada por navegador y origen**. Mantener varias versiones de PRISMA bajo el mismo dominio puede hacer que compartan esa clave y alteren el mismo estado.
- En equipos escolares compartidos, los datos locales incluyen **nombres y textos**. Tras entregar el PDF, el alumno debe cerrar o reiniciar su partida y el centro debe aplicar sus procedimientos habituales de protección de datos. No introducir datos sensibles innecesarios.
- El tiempo que muestra el informe se calcula desde la fecha de inicio de la sesión; **no es un cronómetro de trabajo activo**.

## 7. Informes PDF

El programa incluye su propio generador PDF (`makePdf`) con salida `Blob` y `URL.createObjectURL`, **sin librerías ni servicios externos**. Se pueden descargar:

1. **Presupuesto individual:** un encargo, su configuración y sus importes.
2. **Informe de jornada:** resumen de la partida, presupuestos enviados, puntuaciones, consultas, pistas y justificaciones escritas. Es el **documento recomendado como evidencia para el profesor**.

El nombre del PDF incorpora datos de la sesión. Comprobar que el navegador permite descargar archivos; si un navegador bloquea una descarga, probar con Chrome o Edge actualizado.

Los PDF **no están firmados digitalmente** y el nombre del alumno es autodeclarado; por tanto, sirven como **evidencia de actividad**, no como prueba infalsificable de autoría. La docente o el docente determina su valoración final.

## 8. Publicación y mantenimiento

### Publicar en un alojamiento estático

1. Conservar una copia inalterada de `PRISMA_v2.6_DEFINITIVA.html` en el archivo del proyecto.
2. Subir ese archivo al alojamiento (por ejemplo, Neocities). Puede publicarse con su nombre de versión o renombrarse allí a `prisma.html` para ofrecer una URL más corta.
3. Verificar la URL pública **antes de repartirla al alumnado**: abrir portada, iniciar un encargo y hacer una descarga PDF de prueba.
4. Repartir una **única dirección estable**. Evitar cambiar versiones o rutas a mitad de las actividades.
5. Guardar el README con el HTML en el repositorio o copia de seguridad; **no es necesario subir el README para que la aplicación funcione**.

Si se incorpora en Google Sites u otra página mediante un marco incrustado, el almacenamiento y las descargas pueden depender de las restricciones del navegador o del marco. **Para una actividad evaluable, es preferible enlazar al HTML en una pestaña completa** y comprobar el PDF antes de usarlo en el aula.

### Puntos de extensión para una futura edición

Todo está en un mismo fichero: el bloque `<style>` define el aspecto y el bloque `<script>` contiene el motor. Los elementos principales identificables son:

| Elemento | Función |
| --- | --- |
| `I.es` / `I.ca`, `t()` y `tr()` | Traducciones y cadenas mostradas al usuario. |
| `THEMES`, `EMOJIS` | Personalización visual. |
| `STOCKS`, `PRODUCTS`, `PRODUCTION`, `FINISHES` | Catálogo técnico y costes aproximados. |
| `CASE_BANK`, `CHALLENGES` | Banco de casos y reglas especiales. |
| `makeSession()`, `initCase()` | Selección de jornada y preparación de casos. |
| `newSpec()`, `quote()` | Configuración inicial y presupuesto. |
| `evaluationCore()`, `diagnose()`, `referenceSpec()` | Puntuación, comentarios y solución de referencia. |
| `renderCase()`, `renderRight()`, `renderReport()` | Pantallas de encargo, panel lateral e informe. |
| `save()`, `restore()`, `resetGame()` | Persistencia y recuperación. |
| `makePdf()`, `pdfFilename()` | Generación y nombres de PDF. |

**Precaución al modificar:** cambiar casos, gramajes, criterios de puntuación o precios puede desajustar presupuestos y propuestas de referencia. En una versión posterior conviene usar **una nueva clave de guardado** si se rompe la compatibilidad del estado anterior y repetir la batería de pruebas.

## 9. Validación de esta entrega

Se revisó el **archivo original `PRISMA_v2.6.html`** antes de congelar esta copia. Resumen de comprobaciones:

- Portada, introducción de datos, inicio, bandeja con diez encargos, catálogo y apertura de un caso.
- Opciones técnicas inicialmente sin marcar; sistemas de impresión disponibles sin «Automático» seleccionable.
- Cálculo dinámico con entrada de cantidad y cumplimentación de un presupuesto **mediante controles de la interfaz**, incluida la justificación; envío satisfactorio.
- Consulta al cliente (preguntas y respuesta) y presencia del apartado de comparación donde corresponde.
- Portada, continuación de partida, idioma catalán y confirmación de sustitución; comprobación del estado guardado en una sesión controlada.
- Anchos de pantalla **320, 390, 768, 1024, 1440 y 1920 px**, sin desbordamiento horizontal detectado en el recorrido comprobado.
- **25/25 modelos** con una configuración de referencia que permite **100/100**, incluidos los casos especiales con sus condiciones satisfechas.
- Categoría de producto equivocada: **0 puntos**; comprobación de cantidades fuera de lo pedido y cálculo del 15 % de margen.
- PDF individual válido (una página) y dossier completo de diez casos **válido (nueve páginas)**; se inspeccionaron visualmente páginas de la exportación.
- No se observaron excepciones de JavaScript durante las pruebas funcionales efectuadas en Chromium.

**Alcance:** estas pruebas son una comprobación de regresión razonable, **no garantizan ausencia absoluta de fallos** ni sustituyen una prueba con los equipos y navegadores reales del aula. Las pruebas en navegador se realizaron en un entorno controlado; no se ha certificado la persistencia o las descargas en todos los servicios de alojamiento ni bajo las políticas de todos los centros educativos.

## 10. Integridad y archivo

**SHA-256 del HTML definitivo (idéntico al de la V2.6 original):**

```text
de293d4a7009e1523f2ddd2b12dc417e91d22e153d2e465b3c0ac2b6dcaf7287
```

**Tamaño:** 206,203 bytes.  
Se recomienda conservar esta copia como **referencia estable** y hacer cualquier experimento posterior en archivos con otra versión, sin sobrescribirla.

### Comprobar el SHA-256

```bash
sha256sum PRISMA_v2.6_DEFINITIVA.html
```

En PowerShell (Windows):

```powershell
Get-FileHash .\PRISMA_v2.6_DEFINITIVA.html -Algorithm SHA256
```

---

**Decisión de cierre:** PRISMA **2.6 — versión definitiva para aula**, con el código congelado y la documentación guardada. **La revisión pedagógica de las justificaciones sigue correspondiendo al docente.**
