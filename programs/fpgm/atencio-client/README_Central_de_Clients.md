# Central de Clientes — README técnico (v9)

> **Documento de traspaso para otra instancia de ChatGPT, desarrollador/a o docente.**
> Describe **lo que está implementado en el archivo v9**, no todas las ideas discutidas durante el diseño. Se ha elaborado inspeccionando el código fuente real.
>
> **Archivo principal:** `Central_de_Clientes_bilingue_v9_puntuacion_pdf.html`  
> **Última versión documentada:** v9 (3 de noviembre de 2026)  
> **Idioma de este README:** español; aplicación disponible en español y catalán.  
> **Publicación utilizada por el centro:** https://sites.google.com/iesllompart.cat/arg21-b-at-al-client-simulador

## 1. Qué es y para qué se utiliza

**Central de Clientes** es un simulador educativo de **atención multicanal al cliente en una empresa de artes gráficas**. Está pensado para alumnado de Formación Profesional de **Preimpresión Digital**, módulo de **Atención al Cliente** (grupo ARG21-B en el proyecto de origen).

El alumno adopta el papel de trabajador/a de una empresa gráfica ficticia, debe atender consultas, encargos, cambios de pedidos, incidencias y quejas a través de varios canales, y entrega a su profesor un **informe individual PDF** generado al finalizar. No es un cuestionario lineal: se pueden abrir conversaciones, pausarlas, cambiar de canal y atender entradas nuevas durante una jornada simulada.

**Propósitos didácticos:** escucha y comprensión de necesidades; claridad y tono profesional; adaptación del registro al canal y al cliente; asesoramiento; verificación de versiones, cantidades y plazos; trazabilidad y confirmaciones por escrito; gestión responsable de incidencias, datos personales y quejas públicas.

**Lo que NO es:** una aplicación CRM conectada a una base de datos real, una plataforma de examen segura ni un corrector automático del contenido de las respuestas redactadas.

## 2. Distribución y requisitos técnicos

- Aplicación **autocontenida en un único `.html`**: HTML, CSS y JavaScript incluidos en el propio archivo.
- **Sin bibliotecas externas**, sin `fetch`, sin API de servidor, sin autenticación y sin necesidad de conexión a Internet para ejecutar la lógica una vez cargado el archivo.
- Compatible con navegadores de escritorio modernos que admitan JavaScript, `Blob`, `URL.createObjectURL`, `TextEncoder`, `canvas`, CSS variables y `color-mix()`.
- Interfaz enfocada a **ordenadores**, aunque tiene reglas CSS adaptativas. **El panel derecho se oculta por debajo de ~1150 px de anchura**, por lo que conviene usar una ventana amplia o un monitor de aula.
- Puede abrirse como archivo local o servirse desde un alojamiento web. En el centro se utiliza incrustado en **Google Sites**.
- Los datos de la jornada están **en memoria JavaScript**; **recargar/cerrar la pestaña pierde la sesión**. No hay `localStorage`, `sessionStorage` ni guardado remoto.
- El alumno entrega el **PDF descargado** a través de Google Classroom **manualmente**. El programa no se conecta a Classroom.

### Arranque rápido para quien vaya a mantenerlo

1. Conservar una copia del `.html` original.
2. Abrirlo en un navegador o servirlo mediante un servidor estático:

   ```bash
   python -m http.server 8000
   # Abrir http://localhost:8000/Central_de_Clientes_bilingue_v9_puntuacion_pdf.html
   ```

3. Completar **Nombre y apellidos** y **Empresa**; son obligatorios (mínimo dos caracteres tras recortar espacios).
4. Elegir `Español` o `Català`, uno de los **12 colores corporativos** y, opcionalmente, **modo claro/oscuro**.
5. Pulsar **Comenzar la jornada**. El idioma queda fijado para esa sesión.
6. Resolver casos o finalizar a las 14:00 simuladas; después revisar y descargar el PDF.

## 3. Arquitectura: todo vive en el mismo HTML

El documento contiene tres pantallas principales y dos diálogos superpuestos:

| Elemento DOM | Responsabilidad |
|---|---|
| `#startScreen` | Nombre, empresa, idioma, 12 colores, modo oscuro e instrucciones. |
| `#appScreen` | Aplicación principal: cabecera, canales, cola/caso y panel derecho. |
| `#listView` / `#caseView` | Vista de pendientes y vista de una conversación. |
| `#reportScreen` | Informe visual final y enlaces de exportación. |
| `#interruptOverlay` | Aviso de llegada mientras otro caso está abierto: atender ahora o más tarde. |
| `#closingOverlay` | Decisión a las 14:00: terminar con pendientes o hacer horas extra. |

### Paneles durante la jornada

- **Izquierdo:** `Todos los pendientes`, `Correo`, `Mensajes` (Instagram/WhatsApp), `Llamadas`, `Recepción` y `Resueltos`, con contadores.
- **Central:** cola de casos o conversación con mensajes, pregunta, botones de elección o editor de respuesta escrita.
- **Derecho:** resumen de jornada, ficha del cliente activo, conversaciones en curso **clicables**, prioridades **clicables**, avisos internos y notas editables. **Las prioridades orientan, pero no modifican la nota.**
- **Superior:** empresa, identificador de sesión, reloj ficticio y cronómetro real; control del modo oscuro.

### Estado global

La aplicación es una **IIFE** (`(() => { 'use strict'; ... })();`) y mantiene sus datos en un objeto privado `state`:

```js
const state = {
  lang: 'es', theme: 'teal', darkMode: false,
  student: '', company: '', session: '',
  realStart: null, realEnd: null, fakeMinutes: 540,
  sessionCases: [], currentFilter: 'all', currentCaseId: null,
  scores: { sat: 0, prec: 0, prof: 0, risk: 100 },
  gradeItems: [], decisions: 0, history: [], openResponses: [],
  flags: {}, notes: [], internalAlerts: [],
  overtime: false, closingPromptShown: false,
  nearCloseShown: false, forcedFinish: false
  // ...otros campos de control
};
```

**No modificar nombres/estructura de `state` sin revisar todas sus referencias.** Es el punto de unión entre motor de casos, navegación, tiempos, puntuación y exportación.

### Funciones principales (nombres exactos del código)

| Área | Funciones |
|---|---|
| Idioma/estilo | `T()`, `u()`, `applyLanguage()`, `applyTheme()`, `setDarkMode()`, `toggleDarkMode()` |
| Arranque y selección | `startGame()`, `buildSession()`, `assignIdentities()`, `prepareCase()` |
| Casos y navegación | `showList()`, `renderQueue()`, `openCase()`, `renderCase()`, `answerChoice()`, `answerText()`, `continueCurrent()`, `closeCase()` |
| Temporización | `updateElapsed()`, `syncSimClock()`, `checkArrivals()`, `revealCase()`, `pauseCurrent()` |
| Panel derecho | `updateSidebar()`, `priorityScore()`, `renderRightPanel()`, `addInternalAlert()`, `addNote()` |
| Cierre | `showClosingPrompt()`, `chooseOvertime()`, `finishGame()` |
| Evaluación | `eff()`, `overall()`, `rating()`, `feedback()`, `profile()` |
| Informe/PDF | `renderReport()`, `generateReportPdf()`, `prepareReportExports()`, `pdfName()`, `pdfLatin()`, `pdfHex()` |

## 4. Idiomas, colores y modo oscuro

- Traducciones generales: objeto `UI` con ramas `es` y `ca`.
- Textos de los casos: función `T(textoEspañol, textoCatalán)`; devuelve la versión correspondiente al idioma fijado.
- Las factorías de casos se ejecutan **al construir la sesión**, después de elegir idioma; los textos ya creados no se retraducen en caliente.
- Paletas corporativas: objeto `THEMES`. Opciones actuales: `teal`, `navy`, `blue`, `cyan`, `green`, `olive`, `ochre`, `orange`, `red`, `burgundy`, `magenta`, `purple`.
- La selección ajusta las variables CSS `--brand` y `--brand2`.
- Modo oscuro: clase `body.dark` con variables CSS y reglas específicas; no altera el color corporativo elegido. La apariencia del **PDF generado** es clara incluso si el alumno juega en oscuro.
- Si se añade una opción de color, actualizar **tanto** `THEMES` **como** el conjunto de botones `.color-swatch` de la pantalla inicial.

## 5. Banco de casos: contenido realmente implementado

La v9 contiene **29 factorías de casos**, **42 nodos** en el banco (38 de elección y 4 de redacción). Se generan **22 situaciones distintas por partida**. El plan anterior de crear un banco de 40–46 situaciones **no está implementado en v9**.

Cada factoría crea un caso con `id`, categoría, dificultad, canal, cliente, título, nodo inicial y un mapa de nodos. Hay variaciones aleatorias menores (cantidades, productos, fechas, etc.).

### Inventario de las 29 factorías

| ID interno | Tema / título visible | Canal | Dificultad |
|---|---|---|---|
| `hours` | Consulta sencilla (horario) | Instagram | 1 |
| `flyers` | Consulta comercial | Instagram | 2 |
| `quote` | Presupuesto y trazabilidad | Correo | 2 |
| `phonechange` | Cambio de un pedido | Teléfono | 2 |
| `publiccomplaint` | Queja pública (incluye redacción) | Instagram | 3 |
| `late` | Retraso de un pedido | Teléfono | 3 |
| `wrongfile` | Archivo inconsistente | Correo | 2 |
| `urgentmsg` | Cambios encadenados | WhatsApp | 3 |
| `indecisive` | Cliente que necesita orientación | Presencial | 2 |
| `expert` | Adaptación al perfil del cliente | Teléfono | 2 |
| `privacy` | ¿Público o privado? | Instagram | 2 |
| `unknown` | Cuando no sabes la respuesta | Teléfono | 1 |
| `longchat` | Cuándo cambiar de canal | WhatsApp | 2 |
| `color` | Resultado diferente de lo esperado | Presencial | 3 |
| `audio` | Información en una nota de voz | WhatsApp | 2 |
| `review` | Respuesta a una reseña (redacción) | Instagram | 3 |
| `confirm` | Cerrar una conversación | Teléfono | 2 |
| `talkative` | La llamada que no termina nunca | Teléfono | 2 |
| `monosyllabic` | Cliente de respuestas monosilábicas | Presencial | 2 |
| `internethalf` | «En Internet cuesta la mitad» (redacción) | Presencial | 2 |
| `logobigger` | «Haz el logo más grande» (redacción) | Correo | 2 |
| `wedding` | La boda es mañana | Teléfono | 3 |
| `colleague` | «Tu compañero me dijo que sí» | Presencial | 2 |
| `missingunits` | Faltan unidades | Teléfono | 2 |
| `allcaps` | TODO EN MAYÚSCULAS | Correo | 1 |
| `pickupmystery` | «Vengo a recoger lo mío» | Presencial | 1 |
| `hugefile` | El archivo de 850 MB | WhatsApp | 1 |
| `clientgone` | El cliente ha desaparecido | Correo | 2 |
| `damaged` | Parte del pedido llegó dañado | Correo | 2 |

Categorías internas: `consult` (6), `order` (3), `change` (2), `public` (3), `incident` (7), `difficult` (4) y `channel` (4). Dificultades del banco: **5 nivel 1, 18 nivel 2 y 6 nivel 3**.

### Estructura simplificada de un caso

Este fragmento es **ilustrativo de la estructura**, no una copia de un caso existente:

```js
function cNuevoCaso() {
  return {
    id: 'nuevo_caso',
    category: 'consult',           // categoría usada por selección y prioridades
    difficulty: 2,                // 1 / 2 / 3
    channel: 'email',              // email / instagram / whatsapp / phone / desk
    client: '',                   // assignIdentities() lo reemplazará
    meta: T('Correo · consulta', 'Correu · consulta'),
    title: T('Título del caso', 'Títol del cas'),
    start: 'n1',
    nodes: {
      n1: {
        type: 'choice',
        message: T('Mensaje del cliente', 'Missatge del client'),
        prompt: T('¿Qué harías?', 'Què faries?'),
        choices: [
          C(T('Opción óptima', 'Opció òptima'), 3, { prec: 2 }, T('Reacción', 'Reacció'), null, true),
          C(T('Opción razonable', 'Opció raonable'), 2, {}, T('Reacción', 'Reacció'), null, true),
          C(T('Opción débil', 'Opció feble'), 1, {}, T('Reacción', 'Reacció'), null, true),
          C(T('Opción incorrecta', 'Opció incorrecta'), 0, { risk: 3 }, T('Reacción', 'Reacció'), null, true)
        ]
      }
    }
  };
}
// Registrar después la función en el array `factories`.
```

Constructor de opciones real: **`C(t, q, e, r, next = null, end = false, flag = null)`**.

- `t`: texto de la opción.
- `q`: calidad de 0 a 3.
- `e`: modificadores por competencia (`sat`, `prec`, `prof`, `risk`).
- `r`: reacción/explicación después de elegir.
- `next`: identificador del siguiente nodo (si lo hay).
- `end`: cerrar caso al pulsar «Continuar» después de la reacción.
- `flag`: clave opcional para estadísticas/retroalimentación (por ejemplo, una promesa sin verificar).

Un nodo `type: 'text'` lleva `message`, `prompt`, `max` y `next` (si continúa). `answerText()` requiere **al menos 20 caracteres**; el texto se guarda en el historial de la sesión y en `state.openResponses`. **No se puntúa automáticamente.**

**Importante al ampliar el banco:** cada `next` debe apuntar a un nodo existente y todos los recorridos deben poder terminar. Revisar también que el caso funcione en ambos idiomas y que el texto de la respuesta sea contextual, no un distractor genérico desacoplado.

### Opciones mínimas y prevención de duplicados

`augmentCaseChoices()` amplía las preguntas que tenían menos de 4 alternativas. Utiliza `extraChoiceFor()` según la categoría y añade respuestas de reserva si hace falta. `normalizeChoiceText()` elimina diferencias triviales de mayúsculas, acentos y espacios para detectar duplicados. `renderCase()` realiza **una segunda deduplicación antes de mostrar los botones**.

**Advertencia editorial:** el relleno automático evita opciones insuficientes, pero **no garantiza por sí solo que la calidad pedagógica o el salto de nodo de cada distractor sea perfecto**. Una nueva versión debería priorizar cuatro opciones escritas expresamente para cada nodo y revisar sus consecuencias.

## 6. Selección de jornada e identidades

La función **`buildSession()`**:

1. Ejecuta todas las factorías de `factories` y amplía/deduplica alternativas.
2. Selecciona **22 casos sin repetir `id`**, buscando una mezcla de categorías.
3. Garantiza representación de **Correo, Mensajes, Teléfono y Presencial**.
4. Intenta garantizar al menos **3 casos que incluyan redacción**; en las comprobaciones realizadas se ha cumplido.
5. Llama a **`assignIdentities()`**.
6. Marca **8 casos como disponibles desde el principio**, procurando incluir los cuatro canales.
7. Deja **14 casos ocultos**, con disparadores de llegada por reloj **o** por número de situaciones resueltas.
8. Selecciona hasta **4 posibles interrupciones** entre los casos que llegarán después, priorizando incidencias, quejas públicas y cambios.

### Identidades aleatorias

`FIRST_NAMES`, `LAST_NAMES`, `COMPANY_POOLS`, `CASE_KIND` y `INDIVIDUAL_CASES` construyen nombres/apellidos y negocios diversos (españoles generales y algunos baleares/catalanes). Cada caso recibe `identity = { name, first, company, handle }` y se presenta con nombre, empresa o usuario de red según el canal. El código evita repetir **personas** y procura no repetir **empresas** dentro de la sesión.

**Estado real de v9:** hay **22 identidades distintas para 22 situaciones**. **Todavía NO existen clientes recurrentes conectados narrativamente entre varios casos**, ni eventos posteriores condicionados por decisiones tomadas con ese cliente. Esas características se diseñaron conceptualmente, pero no se implementaron en esta versión. Por ello, la ficha «Contactos hoy» no despliega todavía todo su potencial.

### Sesión e identificadores

`sid()` genera un ID visual tipo **`AC-XXXXXX`**. `uid` se genera para cada caso. La aleatoriedad depende de **`Math.random()`**: **el ID de sesión NO es una semilla y no permite reconstruir exactamente la partida**. Si se requiere reproducibilidad, habrá que introducir un PRNG con semilla y conservarla en el PDF.

## 7. Dos relojes, llegadas, interrupciones y cierre

### Reloj real

`realStart`/`realEnd` registran inicio y final reales con `Date`. El contador superior muestra minutos/segundos reales. Para cada caso abierto, `pauseCurrent()` y `performance.now()` acumulan **solo tiempo activo en esa conversación**, sin sumar el intervalo mientras el alumno atiende otra.

### Reloj simulado

`syncSimClock()` calcula:

```js
state.fakeMinutes = 9 * 60 + Math.floor(segundosRealesTranscurridos / 7);
```

Esto equivale a **1 minuto ficticio cada 7 segundos reales**. La jornada empieza a las **09:00**, llega a las **14:00** tras unos **35 minutos reales** y puede continuar en horas extra. El cálculo usa el tiempo real transcurrido: no depende de contar «ticks» de manera acumulativa.

### Llegada de casos

`checkArrivals()` activa casos nuevos cuando se cumple **uno** de dos criterios:

- tiempo real transcurrido (14 umbrales, aproximadamente desde **75 s** hasta **1320 s**); **o**
- número de casos ya resueltos (umbrales de progreso entre 1 y 20).

El comprobador se ejecuta periódicamente y tras cerrar casos. A las **13:30 simuladas** se revelan de golpe los casos ocultos que todavía queden, para que estén disponibles antes del cierre. Una entrada marcada como interrupción puede abrir `#interruptOverlay`; si el alumno la atiende, el caso que tenía abierto se pausa sin perder el punto.

### Cierre

- **13:40:** aviso interno de que faltan 20 minutos simulados.
- **14:00:** si aún quedan casos, `#closingOverlay` ofrece **Finalizar jornada** o **Hacer horas extra**.
- **Finalizar:** genera un informe con casos pendientes y puntuación sobre las decisiones **efectivamente contestadas**.
- **Horas extra:** permite seguir hasta completar la jornada; se registran minutos ficticios después de las 14:00.
- **Si resuelve los 22 casos antes**, aparece el botón para ver el informe.

**No hay penalización numérica por esperas, orden de atención, casos pendientes ni horas extra.** Son elementos operativos y descriptivos.

## 8. Puntuación de la v9 (importante)

La v8 tenía una base elevada que inflaba las notas. En la v9 la puntuación es **una media de decisiones de elección realmente contestadas**; **no hay 72–80 puntos iniciales**.

### Calidad de respuesta

| `q` | Interpretación | Puntuación base |
|---:|---|---:|
| 0 | Incorrecta / arriesgada | 0 |
| 1 | Débil | 25 |
| 2 | Razonable pero incompleta | 65 |
| 3 | Óptima | 100 |

Constante real: **`QUALITY_POINTS = [0, 25, 65, 100]`**.

### Ponderación por dificultad

- Nivel 1: **1.00**.
- Nivel 2: **1.25**.
- Nivel 3: **1.55**.

Cada elección genera una entrada en `state.gradeItems`. La nota general procede de `overall()`:

```text
Nota = redondear( suma(puntos_de_cada_elección × peso_dificultad)
                  / suma(pesos_de_las_elecciones_contestadas) )
```

**Se pondera por elección, no primero por caso:** un caso con varias decisiones puntuables influye más que otro con una única decisión, además de la ponderación por dificultad.

`eff()` calcula de forma paralela cuatro dimensiones: satisfacción (`sat`), precisión (`prec`), profesionalidad (`prof`) y seguridad/riesgo (`risk`). Cada competencia parte de la calidad de la respuesta y aplica ajustes acotados de `e` (máximo ±14 puntos por decisión). **La nota general NO es la media de las cuatro barras**: esas barras son indicadores diagnósticos.

Las respuestas abiertas se conservan **sin puntuación semántica ni bonificación por longitud**. El informe indica que requieren **revisión docente**. **Si el alumno finaliza con decisiones sin contestar, esas decisiones no se incluyen como ceros en la media**; el número de casos pendientes sí se muestra. Tener esto en cuenta al usar la nota como calificación formal.

`rating()` transforma medias de calidad dentro del caso en etiquetas; `feedback()` genera fortalezas/mejoras; `profile()` elige un perfil final por bandas de nota. La corrección se realiza **localmente en el navegador**, y el código/clave de puntuación está dentro del HTML: **no es un examen resistente a manipulación técnica**.

## 9. Panel derecho: qué hace y qué no hace

- **Resumen:** casos resueltos, revelados pendientes, nuevos y en curso; tiempo restante hasta cierre.
- **Ficha del cliente:** identidad, empresa, canal, estado y número de contactos con esa identidad en la sesión.
- **En curso:** hasta cuatro conversaciones pausadas, **clicables**, con salto directo a `openCase(uid)`.
- **Prioridades:** las tres más altas, **clicables**. `priorityScore()` combina dificultad, espera (con límite), categoría e indicador «en curso». Es **una ordenación visual, no una nota**.
- **Avisos:** se guardan los últimos ocho internamente y se muestran los últimos cinco: inicio, entradas, cierre de casos, horas extra, aviso de cierre.
- **Notas:** texto breve introducido/borrado por el alumno; se mantiene mientras la página no se recargue.

**No existe todavía** extracción inteligente de compromisos, recordatorios automáticos de promesas, análisis de las notas ni exportación de esas notas al informe. Tampoco se programan reacciones reales de un cliente según los minutos que haya esperado.

## 10. Informe final y PDF (v9)

`renderReport()` construye el informe HTML visible. Incluye:

- nombre del alumno y empresa ficticia;
- fecha, hora real de inicio/final, duración e ID de sesión;
- situaciones resueltas/pendientes y decisiones registradas;
- nota general /100 y competencias;
- valoración descriptiva, fortalezas y aspectos a mejorar;
- historial de situaciones, cliente, canal, valoración y tiempo activo;
- respuestas libres completas, separadas para revisión del profesor;
- tiempo simulado extra, si lo hay.

### Exportaciones disponibles

1. **Descargar informe PDF:** enlace `#pdfDownload` a un `blob:` creado en el navegador, con atributo `download`.
2. **Abrir PDF para imprimir:** enlace `#pdfOpen` al mismo `blob:`, con `target="_blank"`.
3. **Imprimir desde navegador:** `#printBtn` ejecuta `window.print()` como alternativa.

`generateReportPdf()` construye un **PDF 1.4 real**, formato **A4**, con texto seleccionable, Helvetica / Helvetica-Bold, paginación y contenido mediante operadores PDF. **No es una captura de pantalla** ni requiere jsPDF u otra biblioteca externa. `prepareReportExports()` crea el `Blob`, hace `URL.createObjectURL()` y asigna la URL a los dos enlaces; cuando corresponde, revoca una URL anterior.

Nombre de archivo: `Informe_Central_de_Clientes_<Alumno>_<ID-de-sesión>.pdf`.

### Limitaciones técnicas del PDF

- El motor utiliza **WinAnsi / alfabeto latino** (`pdfLatin()`): tildes, ñ, ç y caracteres usuales del español/catalán están contemplados; otros caracteres fuera de ese repertorio pueden convertirse en `?` u omitirse (por ejemplo, emojis).
- El ajuste de línea usa `canvas.measureText()` con Arial como aproximación a Helvetica; validar el diseño al cambiar fuentes, tamaños o anchuras.
- Generar el PDF en el navegador **no garantiza automáticamente** que Google Sites permita descargar o abrir un `blob:` dentro de todos sus marcos de seguridad. **La publicación concreta debe probarse** con los equipos/navegadores del alumnado.
- Dentro de ciertos iframes, **`window.print()` puede quedar bloqueado**; por ese motivo el PDF directo es la opción principal.
- Los enlaces del PDF solo existen **al finalizar** y prepararse el informe: no son URLs permanentes reutilizables.

## 11. Integración con Google Sites y Classroom

Dirección proporcionada por el centro:

**https://sites.google.com/iesllompart.cat/arg21-b-at-al-client-simulador**

Flujo docente: publicar/incrustar el HTML en Sites → alumnado completa la simulación → **Descargar informe PDF** → adjuntar el PDF a la tarea de Classroom. El simulador no sabe si el documento se ha subido ni comprueba automáticamente su entrega.

En caso de problemas de descarga desde Google Sites:

1. Probar el enlace **Descargar informe PDF** dentro del simulador.
2. Si no responde, usar **Abrir PDF para imprimir**.
3. Si el navegador/sandbox bloquea ambos, alojar el HTML en una URL propia y **abrirlo directamente en una pestaña fuera del iframe** (para jugar la sesión desde el principio, no copiar una sesión en curso).
4. `window.print()` es un recurso adicional, no el mecanismo principal en Sites.

**Atención:** si se recarga la página al intentar cambiar de entorno, la sesión **no se recupera**: no hay persistencia. No prometer que abrir una pestaña nueva transferirá los datos del juego en curso.

## 12. Cómo cambiar o ampliar el programa

### Para añadir un nuevo caso

1. Crear `function cNombreNuevo(){ return {...} }` siguiendo la estructura existente.
2. Darle un `id` único, `category` válida, `difficulty` 1–3 y `channel` de `CHANNELS`.
3. Escribir textos **español/catalán** con `T(...)`.
4. Diseñar **al menos cuatro respuestas pedagógicamente distintas** por cada nodo `choice`, con calidades 0–3 y reacciones apropiadas.
5. Si hay ramas, garantizar que todos los `next` existen y que cada camino concluye.
6. Si hay nodo `text`, establecer un `max` coherente, comprobar longitud mínima y diseñar su continuación.
7. Registrar la factoría en `factories`.
8. Si el perfil comercial necesita una empresa concreta, revisar `CASE_KIND`, `COMPANY_POOLS` e `INDIVIDUAL_CASES`.
9. Revisar `buildSession()` si cambia la distribución de categorías o cantidad total de situaciones.
10. Probar todas las ramas, el idioma catalán, el PDF y el marco de Google Sites.

### Para cambiar el número de situaciones

No basta con cambiar un «22» aislado. Revisar **`buildSession()`** (selección, garantías, reparto inicial, `targets`, `thresholds`, interrupciones), textos de inicio `UI.es`/`UI.ca` y cualquier informe o prueba que asuma el número actual. El cierre ya consulta en gran parte `state.sessionCases.length` dinámicamente.

### Para recalibrar la nota

Modificar **`QUALITY_POINTS`**, la tabla de pesos en **`eff()`**, y, si hace falta, `rating()`, `profile()`, `feedback()` y los textos explicativos del informe. **Volver a simular respuestas óptimas, aleatorias e incorrectas**: no basarse en una sola partida para juzgar la dureza.

### Para introducir clientes recurrentes reales (no implementado)

Separar la identidad del caso (`identityId` o perfil estable) de la identidad visible; reservar una misma identidad para **dos o tres casos relacionados**, almacenar los acuerdos del primero, condicionar futuras llegadas a las decisiones previas y ajustar la ficha «Contactos hoy». **No volver a asignar la misma identidad a casos independientes sin una historia compartida**, porque se pierde coherencia.

## 13. Pruebas y verificación

**Comprobación hecha para este README:** inspección del fuente v9 e instrumentación temporal **sin modificar el archivo original** en Chromium. Se recorrieron **400 selecciones aleatorias de jornada** y se verificó que todas tenían 22 situaciones, 8 iniciales, 22 nombres distintos, representación de los cuatro grupos de canales, al menos 3 casos con redacción y un mínimo de 4 alternativas distintas por nodo de elección. No se observaron excepciones JavaScript en esa comprobación. **Esto no equivale a una validación en el Google Sites real ni a un recorrido manual de las 29 factorías y todas sus ramas.**

### Validación sintáctica del JavaScript incrustado

Extraer el script a un `.js` temporal y ejecutar `node --check`:

```python
from pathlib import Path
import re
html = Path('Central_de_Clientes_bilingue_v9_puntuacion_pdf.html').read_text(encoding='utf-8')
scripts = re.findall(r'<script[^>]*>(.*?)</script>', html, flags=re.S | re.I)
assert len(scripts) == 1
Path('central_temporal.js').write_text(scripts[0], encoding='utf-8')
```

```bash
node --check central_temporal.js
```

### Checklist funcional recomendada (especialmente antes de publicar)

- Arranque: no debe habilitar «Comenzar» sin nombre y empresa.
- Ambos idiomas: etiquetas, opciones y respuestas, no solo menús.
- Los 12 colores y el cambio claro/oscuro deben mantener contraste legible.
- Los cuatro canales deben tener casos, y los filtros mostrar contadores correctos.
- Cambiar de canal a mitad de un caso no debe perder respuestas o borradores.
- Las opciones de elección no deben repetirse visualmente; cada nodo debe ofrecer al menos 4.
- Los nodos de redacción deben dejar escribir y enviar; validar 20 caracteres y máximos.
- Las 14 entradas progresivas y posibles interrupciones deben abrir el caso correcto.
- «En curso» y «Prioridades» deben navegar de forma funcional.
- Panel: crear/borrar nota, ver aviso, volver al caso sin pérdida de estado.
- Cierre a las 14:00 y dos salidas: finalizar o horas extra.
- Informe: casos, puntuaciones, respuestas libres y tiempos coherentes.
- PDF: descarga real (`%PDF-1.4`), apertura, varias páginas, texto seleccionable, catalán y acentos.
- **Google Sites del centro:** comprobar descargar/abrir el PDF desde el iframe en **Chrome real del aula**.

## 14. Limitaciones y deuda técnica conocidas

1. **Sin persistencia:** cerrar o actualizar la página pierde el trabajo; para usarlo en clase, advertir al alumnado que no recargue.
2. **Sin clientes recurrentes narrativos:** los 22 casos usan 22 identidades distintas. Las continuaciones dependientes de decisiones siguen pendientes de desarrollo.
3. **Sin puntuación de respuestas abiertas:** es una decisión pedagógica explícita; requiere revisión docente.
4. **Sin penalización por tiempo ni prioridades:** se eligió conscientemente no evaluarlas. Terminar con casos pendientes no resta puntos de forma automática, aunque quede registrado.
5. **Aleatoriedad no reproducible:** `Math.random()` y `shuffle()` mediante `sort(() => Math.random() - .5)`; para estadísticas rigurosas o reconstruir sesiones sería preferible Fisher–Yates más una semilla registrada.
6. **Autogeneración de distractores:** ayuda a asegurar 4 respuestas, pero exige revisión editorial y de ramas; idealmente escribir cuatro alternativas específicas para cada pregunta.
7. **PDF artesanal y limitado a WinAnsi:** comprobar textos y paginación después de ampliar casos o incluir símbolos extraños.
8. **Permisos del iframe de Google Sites:** descargas y apertura de `blob:` dependen del navegador y de la política efectiva del alojamiento; no se controlan desde el HTML.
9. **Concentración del código:** todo está en una única IIFE; mantener el archivo único para despliegue es útil, pero para desarrollo complejo convendría separar temporalmente JS/CSS y recompilar en un solo HTML.
10. **Registro repetido de escuchadores:** en el fuente v9, `activateNav()` registra handlers de `addNoteBtn`, `noteInput`, `overtimeBtn` y `finishNowBtn` cada vez que se activa un filtro. Conviene **mover esos `addEventListener` a la inicialización única del final del script**; aunque algunas acciones parezcan funcionar, acumular listeners es deuda técnica real.
11. **Calificación de sesiones incompletas:** si el alumno finaliza con pendientes, el promedio solo considera las elecciones contestadas, lo que puede favorecer un cierre prematuro. Si se usa como calificación sumativa, definir una norma docente sobre casos no realizados **antes** de alterar la fórmula.
12. **Sin seguridad antifraude:** el alumno puede inspeccionar el HTML y, con conocimientos técnicos, ver las calidades de las alternativas o manipular el entorno. El PDF no está firmado digitalmente.

## 15. Qué NO se debe asumir al continuar el proyecto

- **NO** afirmar que hay 46 casos programados: actualmente hay **29** y se seleccionan **22**.
- **NO** afirmar que aparecen clientes recurrentes o consecuencias diferidas: todavía no.
- **NO** afirmar que el orden de atención, el tiempo de espera, las notas ni las horas extra influyen en la calificación: **no influyen**.
- **NO** afirmar que el programa evalúa el contenido de las respuestas escritas: las almacena, sin valoración automática.
- **NO** afirmar que Google Sites permite siempre descargar/abrir el PDF: verificar el despliegue real.
- **NO** afirmar que el ID de sesión permite reproducir el azar: no es una semilla.
- **NO** introducir una dependencia externa en el PDF o el juego sin evaluar su efecto sobre el HTML autocontenido y su funcionamiento incrustado.

## 16. Prioridades sugeridas si otra instancia retoma el mantenimiento

**P0 — estabilidad:** corregir la acumulación de listeners en `activateNav()`; comprobar en el Google Sites real los botones PDF; verificar que las opciones añadidas automáticamente no tienen contradicciones de contexto ni ramas inapropiadas.

**P1 — calidad didáctica:** revisar las cuatro respuestas de cada nodo manualmente, calibrar dificultad con alumnado real y establecer un criterio docente para partidas acabadas con casos pendientes.

**P2 — evolución opcional:** persistencia recuperable (con precaución por el sandbox de Google Sites), casos recurrentes con consecuencias diferidas, semilla de sesión para reproducibilidad, mejores mecanismos de accesibilidad y una herramienta de pruebas automatizadas del banco.

---

**Resumen para otra IA:** parte siempre del archivo HTML **v9** adjunto, no de supuestos de versiones anteriores. El simulador ya contiene los canales, la jornada con 22 casos, identidad aleatoria individual, navegación y modo oscuro, evaluación por opciones desde cero, respuestas escritas conservadas y PDF local real. Preserva estas funciones, corrige primero el problema de listeners y valida cualquier cambio en **español/catalán, Chrome de escritorio, 22 casos completos y exportación PDF en Google Sites**.
