# Oficina de Reclamaciones

**README técnico y de traspaso · Versión definitiva 1.0**

> **Aplicación:** *Oficina de Reclamaciones* / *Oficina de Reclamacions*  
> **Archivo de referencia de esta edición:** `Oficina_de_Reclamaciones_v11b_Sellos_Restaurados.html`  
> **Versión pública propuesta:** **1.0** (la denominación `v11b` corresponde al historial de betas y revisiones).  
> **Fecha de corte de este documento:** 6 de noviembre de 2026.  
> **Contexto:** módulo **3005 – Atenció al Client**, grupo ARG21-B de Preimpresión Digital, IES Josep Maria Llompart (Palma).  
> **Idiomas del simulador:** español y catalán.  
> **Distribución prevista:** archivo HTML autocontenido, alojado directamente en **Neocities**.

**IMPORTANTE PARA OTRA INSTANCIA DE CHATGPT:** este README describe **el HTML v11b que acompaña al documento**. No confundas funciones existentes con ideas planteadas para futuras versiones. No reescribas el programa desde cero para un cambio pequeño. Antes de modificarlo, lee el HTML original y conserva una copia funcional. **Este README contiene la resolución recomendada de casos y no debería compartirse con el alumnado.**

---

## 1. Resumen ejecutivo

**Oficina de Reclamaciones** es un juego/simulador educativo de inspección documental inspirado **en la mecánica general de analizar papeles y sellar resoluciones** de *Papers, Please*, pero con una interfaz, escenarios, documentación, personajes y finalidad didáctica propios. El jugador trabaja en una empresa gráfica ficticia y recibe quejas de clientes sobre trabajos de impresión, preimpresión, acabados, facturación, transporte y entregas.

El objetivo **no es impedir presentar una reclamación**: todas las reclamaciones se reciben. El alumno debe examinar pruebas y formular una **propuesta interna** de resolución:

- **ESTIMAR (`accept`)**: los datos acreditan que la reclamación está fundada.
- **DESESTIMAR (`reject`)**: las pruebas disponibles no respaldan la petición o acreditan el cumplimiento del servicio.
- **PEDIR PRUEBAS (`pending`)**: falta información decisiva para concluir con fundamento.

El juego **no interpreta semánticamente la justificación escrita**. Comprueba la corrección del sello elegido respecto a una respuesta prevista en cada caso, registra el texto completo del alumno y genera un **PDF local** para su entrega y revisión docente.

**Cifras comprobadas del HTML v11b:**

| Elemento | Implementado |
|---|---|
| Expedientes disponibles | **21** (`RG-104` a `RG-124`) |
| Documentos de todo el banco | **95** |
| Expedientes por partida | **12**, sin repetir |
| Distribución por resolución en el banco | **7 / 7 / 7** |
| Distribución por partida | **4 estimar / 4 desestimar / 4 pedir pruebas** |
| Documentos por expediente | 4, 5 o 6 |
| Páginas de la guía | **8** |
| Colores corporativos | **12** |
| Emojis/logotipos elegibles | **12**, independientes del color |
| Temas visuales | Claro y oscuro |
| Informe final | PDF A4 auténtico, generado en el navegador |

## 2. Qué aprende el alumnado

Se relaciona especialmente con el **RA4** del módulo: atención de reclamaciones, protocolo de actuación, documentación, alternativas y registro. También complementa el **RA3**, puesto que exige conocer documentos de entrega y contrastar lo solicitado con lo realizado.

El alumno practica la identificación de la queja, lectura y comparación de documentos, diferenciación entre una afirmación y una evidencia, análisis de versiones de archivo, plazos y cantidades, reconocimiento de datos insuficientes, elección de una solución interna razonable y redacción de una justificación profesional.

**Alcance educativo:** las reglas y documentos son ficticios y deliberadamente simplificados. El sello no es una resolución administrativa ni sustituye procedimientos legales de consumo. Una persona de preimpresión real podría recopilar información y trasladar la incidencia a producción, comercial o calidad, en lugar de resolver unilateralmente todos los casos.

## 3. Instalación y publicación en Neocities

### Uso local

1. Descargar el archivo `Oficina_de_Reclamaciones_v11b_Sellos_Restaurados.html`.
2. Abrirlo directamente en un navegador de escritorio moderno; para las pruebas se ha utilizado **Chromium/Chrome**.
3. No se requieren dependencias, servidor, instalaciones ni claves de API.
4. Para desarrollo, también puede servirse estáticamente:

   ```bash
   python -m http.server 8000
   ```

   Después abrir `http://localhost:8000/Oficina_de_Reclamaciones_v11b_Sellos_Restaurados.html`.

### Publicación

1. Subir el **HTML completo** a la cuenta de Neocities.
2. Elegir un nombre de archivo/URL estable; por ejemplo, `oficina-reclamaciones.html`. **Renombrarlo no obliga a modificar el código interno.**
3. Enlazar directamente esa página desde la web de proyectos o desde Classroom.
4. Probar en la **URL publicada** que funcionen el arrastre, la guía, el sello y la descarga del PDF.
5. Si se actualiza una versión, comprobar que no se está mostrando una copia antigua desde la caché del navegador.

**No se necesita Google Sites ni un iframe.** El cambio a Neocities permite abrir el juego como página independiente y evita algunas restricciones de los marcos incrustados. La v11b **ya no tiene botón de pantalla completa**, que causaba problemas de visibilidad.

### Requisitos prácticos

El juego está concebido principalmente para **ordenador con ratón**. La escena central tiene una anchura mínima funcional y puede aparecer desplazamiento horizontal en pantallas estrechas. No debe considerarse optimizado para móviles. El motor usa `Pointer Events`; se recomienda probar el comportamiento concreto en pantallas táctiles si se van a usar.

## 4. Flujo de una partida

**Portada** → nombre y apellidos → empresa ficticia (escrita o generada al azar) → idioma → color corporativo → emoji/logotipo → modo claro/oscuro → **Entrar a la oficina**.

Una vez dentro:

1. Aparece un cliente en la ventanilla con su reclamación, su nombre, empresa y avatar propio del expediente.
2. En el **mostrador izquierdo** se entregan documentos pequeños: se reconocen, pero **no se leen en detalle**.
3. El alumno arrastra un papel a la **mesa de inspección derecha**; cambia a la representación grande y legible del **mismo objeto lógico**. También puede llevarlo al escritorio con doble clic o teclado y devolverlo después al mostrador.
4. Consulta la **Guía del inspector**, que se presenta como cuaderno físico de ocho páginas, y examina/organiza las pruebas.
5. Elige un sello con clic, teclado o arrastrándolo a la hoja: **Estimar**, **Desestimar** o **Pedir pruebas**.
6. Escribe una justificación de **25 caracteres como mínimo**.
7. El botón **Registrar** solo se habilita tras seleccionar un sello, inspeccionar **al menos dos documentos** y escribir el mínimo requerido. El programa bloquea el registro duplicado.
8. Una nota de supervisión muestra la resolución recomendada y los fundamentos del caso. Se avanza al siguiente expediente.
9. Tras los **12 expedientes**, aparece el informe con aciertos y textos; puede descargarse/abrirse como PDF.
10. Es posible **volver al inicio**, pero mediante confirmación propia de la aplicación, que advierte de que se perderá la sesión y el acceso al informe no descargado.

**Importante:** los documentos inspeccionados se contabilizan cuando pasan a la mesa de trabajo. El juego no exige leer todos los documentos de cada expediente, sino dos como mínimo. Elegir el sello correcto determina el acierto automático; la calidad del razonamiento escrito queda a criterio del profesor.

## 5. Arquitectura de un solo archivo

El proyecto se distribuye en **un HTML autocontenido** (~193 KB sin compresión). Contiene:

- `<style>`: estilos de portada, escritorio, documentos, sellos, guía, modos claro/oscuro, componentes y adaptación a pantallas.
- Estructura HTML: barra superior, mostrador, zona de inspección, hoja de resolución, dock de sellos, guía flotante, indicadores, modales y confirmación de retorno.
- `<script>`: una **IIFE en JavaScript puro** (`(() => {'use strict'; ...})();`) que contiene todas las traducciones, casos, estados, mecánicas, validaciones y exportación de PDF.

No utiliza `fetch`, bibliotecas JavaScript externas, fuentes remotas ni API de inteligencia artificial. Los documentos y personajes se generan en el navegador usando **HTML/CSS y SVG**, no archivos descargados para cada expediente. El PDF se construye localmente.

### Capas conceptuales (dentro del mismo `<script>`)

| Área | Identificadores y funciones reales |
|---|---|
| Traducciones | `T(es,ca)`, `L(valor)`, objeto `U`, variable `lang`, `uiSet()` |
| Colores y logotipos | `THEMES`, `LOGOS`, `applyPreferences()` |
| Nombres de empresa | `COMPANY_DESCRIPTORS`, `COMPANY_NOUNS`, `randomCompanyName()` |
| Expedientes | `CASES`, `ADDITIONAL_CASE_DATA`, `convertCaseData()`, `doc()`, `field()` |
| Validaciones de datos | `checkCaseBank()` |
| Aleatoriedad | `shuffled()`, `selectSession()` |
| Fechas relativas | `DATE_REFERENCE_UTC`, `sessionDateShiftDays()`, `shiftDatesInCase()` |
| Inicio / portada | `intro()`, `startGame()` |
| Estado | Objeto `state`, `current()` |
| Documentos | `renderPapers()`, `renderPaperLocation()`, `moveToZone()`, `wireDragging()` |
| Posicionamiento | `paperSize()`, `zoneBoundary()`, `initialPaperPlace()`, `clampPaper()` |
| Guía y modal | `manual`, `renderManual()`, `openModal()`, `closeModal()` |
| Sellado / evidencias | `setDecision()`, `updateEvidence()`, `updateReady()`, `submitCase()` |
| Cambio de expediente | `renderCase()`, `advance()` |
| Personajes | `portraitSVG()` |
| Movimiento de guía/hoja | `attachMovable()` |
| Informe | `endGame()`, `makePdf()`, `pdfBytes()`, `toHex()` |
| Regreso al inicio | `showReturnConfirmation()`, `confirmedReturnHome()` |

### Estado global de la sesión

Un único objeto `state` conserva el progreso. Entre sus propiedades relevantes:

```js
const state = {
  startedAt: null, endedAt: null,
  name: '', company: '', theme: 'teal', logoEmoji: '🦚', dark: false,
  tutorialSeen: false,
  sessionCases: [], index: 0,
  reviews: new Set(), decision: null, reason: '',
  results: [], positions: {}, z: 20,
  manualPage: 0, pdfUrl: null,
  caseFiled: false, supervisionOpen: false
};
```

- `sessionCases`: los doce casos seleccionados para la sesión, con fechas ajustadas.
- `index`: posición del expediente actual.
- `reviews`: identificadores de documentos abiertos/trasladados al escritorio de inspección en el caso actual.
- `positions`: posición y zona de cada papel del caso actual.
- `results`: historial definitivo de registros: sello, justificación, acierto y pruebas consultadas.
- `caseFiled`: evita registros duplicados.
- `pdfUrl`: URL temporal `blob:` del informe generado.

**No existe guardado automático.** Recargar o cerrar la página pierde la partida en memoria. No hay `localStorage`, `sessionStorage`, backend, cuentas ni recuperación de sesiones. El PDF debe descargarse **antes de volver al inicio**.

## 6. El sistema de los dos escritorios

Este fue el requisito central del diseño: **un documento en dos representaciones, pero una sola entidad lógica**.

| Zona | Estado | Tamaño de referencia | Qué muestra |
|---|---|---|---|
| Mostrador izquierdo | `counter`, clase `is-mini` | Normalmente **86 × 113 px**, reducido si hay muchos documentos o poco espacio | Tipo de documento, aspecto de papel, identificador |
| Mesa derecha | `work`, clase `is-large` | **328 × 454 px** | Título, campos bilingües, observaciones, datos secundarios |

En el DOM **cada documento es un único `article.paper-v2`** que contiene una vista `.paper-mini` y otra `.paper-large`. El programa alterna cuál se muestra mediante clases, en lugar de crear dos documentos independientes.

`wireDragging()` usa eventos `pointerdown`, `pointermove` y `pointerup`; conserva la proporción del punto donde se agarró el papel para que el salto de escala mantenga una posición visual razonable. La separación entre superficies se calcula con `zoneBoundary()`. `moveToZone()` actualiza la posición y registra el documento como inspeccionado cuando entra en `work`.

Se puede traer un papel desde el mostrador con **doble clic** y, con el foco sobre un documento, mediante **Enter o barra espaciadora**. La organización automática se recupera con **«Ordenar papeles»**; las posiciones manuales se mantienen mientras se trabaja en el expediente.

### Otros objetos

- **Guía:** tarjeta/cuaderno flotante, movible por su asidero; al abrirla aparece el visor de ocho páginas.
- **Hoja de resolución:** `#resolutionSheet`; incluye código del caso, motivo, empresa cliente, firma con el nombre del alumno, área de sello y texto libre.
- **Dock de sellos:** `.desk-tools`. En la **v11b se ha restaurado intencionadamente su posición inicial clásica definida por CSS**. **Solo sigue a la hoja cuando el alumno empieza a arrastrar la resolución.** No «corregir» este comportamiento sin petición expresa: es una decisión visual adoptada tras varias pruebas.
- **Avatares:** `portraitSVG()` recibe el perfil `avatar` de cada expediente. Su género/estilo están definidos expresamente en los datos; no se infieren del nombre.

## 7. Banco de expedientes y estructura de datos

Hay **tres casos históricos escritos directamente en `CASES`** (`RG-104`–`RG-106`) y **18 casos adicionales** en `ADDITIONAL_CASE_DATA` (`RG-107`–`RG-124`). Los segundos se convierten con `convertCaseData()` y se añaden al mismo array mediante `CASES.push(...)`. **No hay un controlador distinto para cada caso.**

Los datos principales de un expediente son:

```js
{
  id: 'RG-125',               // único en todo el banco
  name: 'Nombre ficticio',
  company: 'Empresa ficticia',
  avatar: { gender: 'woman', style: 'bob', skin: '#...', shirt: '#...', hair: '#...' },
  summary: ['Motivo en español', 'Motiu en català'],
  speech: ['Lo que dice el cliente', 'El que diu el client'],
  expected: 'pending',       // accept | reject | pending
  feedback: ['Explicación docente', 'Explicació docent'],
  difficulty: 'M',           // metadato opcional en los casos nuevos
  docs: [/* varios documentos */]
}
```

**Advertencia:** el fragmento muestra el formato de entrada de `ADDITIONAL_CASE_DATA`, con parejas de cadenas en arrays; `CASES` contiene objetos ya convertidos a `{es,ca}`. Un nuevo caso debe seguir **uno de los dos esquemas**, no mezclarlos.

Cada documento incluye:

```js
{
  id: 'order',             // único dentro de ESTE expediente
  title: ['Orden de trabajo', 'Ordre de treball'],
  kind: 'OT-000',          // referencia visual
  fields: [
    [['Cantidad', 'Quantitat'], ['500 unidades', '500 unitats']]
  ],
  note: ['Observación complementaria', 'Observació complementària']
}
```

Los campos están escritos para ambos idiomas. `administrativeDetail()` añade algunas anotaciones secundarias a documentos breves, para dar verosimilitud sin aportar nuevas pruebas decisivas.

### Inventario de los 21 expedientes (USO DOCENTE: incluye soluciones)

| ID | Motivo | Resolución prevista | Documentos |
|---|---|---|---:|
| RG-104 | Diferencia de color en tarjetas | Estimar | 4 |
| RG-105 | Reclamación por supuesto retraso | Desestimar | 4 |
| RG-106 | Unidades presuntamente desaparecidas | Pedir pruebas | 4 |
| RG-107 | Folletos sin impresión en el reverso | Estimar | 4 |
| RG-108 | Trípticos con plegado incorrecto | Estimar | 4 |
| RG-109 | Programas impresos con una versión antigua | Estimar | 5 |
| RG-110 | Carpetas brillantes en lugar de mates | Estimar | 4 |
| RG-111 | Corte cobrado dos veces | Estimar | 4 |
| RG-112 | Carteles de exterior realizados con papel interior | Estimar | 5 |
| RG-113 | Carteles sin plastificar | Desestimar | 4 |
| RG-114 | Etiquetas blancas en lugar de kraft | Desestimar | 4 |
| RG-115 | Número de teléfono de unas tarjetas | Desestimar | 5 |
| RG-116 | Reparto que no se contrató | Desestimar | 4 |
| RG-117 | Folletos que parecen demasiado pequeños | Desestimar | 4 |
| RG-118 | Cuarto paquete localizado en almacén | Desestimar | 5 |
| RG-119 | Diplomas con posibles rayas | Pedir pruebas | 5 |
| RG-120 | Envío supuestamente entregado a un desconocido | Pedir pruebas | 5 |
| RG-121 | Código QR que no puede escanearse | Pedir pruebas | 5 |
| RG-122 | Posible cobro duplicado | Pedir pruebas | 5 |
| RG-123 | Dípticos presuntamente torcidos | Pedir pruebas | 5 |
| RG-124 | Vinilo que se despega del escaparate | Pedir pruebas | 6 |

**Total verificado: 21 expedientes, 95 documentos, con 7 casos de cada tipo.** Las dificultades `B`, `M` y `A` aparecen como metadatos en los 18 casos nuevos, pero **actualmente no se utilizan para seleccionar o puntuar**. Los tres casos históricos no tienen ese campo.

### Validación automática del banco

`checkCaseBank()` se ejecuta al cargar la aplicación y comprueba actualmente:

- `id` único en todo el banco.
- `expected` válido (`accept`, `reject`, `pending`).
- Género del avatar declarado y estilo coherente con la representación programada.
- Al menos tres documentos por expediente y sus `id` distintos dentro de cada caso.
- Traducciones presentes en resumen, intervención, feedback, títulos y notas.
- **Exactamente 21 casos y exactamente 7 por cada resultado.**

**Esto último se debe adaptar cuando ampliemos el banco.** Si agregas el caso número 22 sin cambiar la validación, **el juego lanzará un error de inicialización**. La validación no comprueba todavía la coherencia cronológica o el contenido semántico de los documentos, ni todos los campos bilingües de cada documento.

## 8. Aleatoriedad

`selectSession()` toma casos de `CASES` por resultado esperado. En cada ejecución:

1. Filtra `accept`, `reject` y `pending`.
2. Baraja cada grupo con `shuffled()` (Fisher–Yates).
3. Escoge **4 casos de cada grupo**.
4. Mezcla los 12 elegidos y devuelve la jornada.

El resultado **no repite expedientes en una misma sesión**. Se utiliza `Math.random()`; no existe una semilla reproducible ni se almacena la secuencia de azar para reconstruir una partida exactamente.

Existe la constante `SESSION_LENGTH = 12`, pero **la función de selección utiliza actualmente un `slice(0,4)` literal para cada grupo**: cambiar solo `SESSION_LENGTH` **no modifica por sí mismo** el número real de casos. Actualizar las dos cosas de forma coherente cuando se cambie la duración de las partidas.

**Limitación didáctica:** la distribución **siempre** es 4/4/4. Un alumno que repita suficientes veces podría reconocer este patrón. No es necesario cambiarlo para la versión 1.0, pero sí conviene recordarlo si se pretende una evaluación formal.

## 9. Fechas dinámicas

Los expedientes fueron redactados tomando como referencia **el 6 de noviembre de 2026** (`DATE_REFERENCE_UTC`). Al iniciar cada jornada, `sessionDateShiftDays()` consulta la fecha **local del navegador** y obtiene cuántos días han transcurrido desde esa referencia.

`shiftDatesInCase()` recorre los datos del expediente seleccionado y desplaza las fechas de texto del tipo **`dd/mm/aaaa` o `dd-mm-aaaa`** manteniendo la separación temporal entre eventos. No cambia el banco original: la transformación se aplica a los casos de la partida (`sessionCases`).

**Limitaciones importantes:**

- Depende del reloj del dispositivo. Si está mal ajustado, los documentos también tendrán fechas incorrectas.
- Si el año local queda fuera del rango aceptado por el código (**2024–2100**), no se aplica desplazamiento.
- El desplazamiento afecta a fechas numéricas con año completo, **no a frases narrativas** como «el 18 de noviembre» o «ayer» ni a etiquetas sin año, por ejemplo `OK 28/10`.
- Por ello, **no garantiza automáticamente la coherencia completa de todos los textos de fechas** en años posteriores. Debe revisarse si se amplían casos o se usa el juego en otro periodo.
- No conviene añadir nuevas fechas fijas sin seguir este criterio y verificar el resultado al cruzar meses y años.

## 10. Guía del inspector

La guía es un cuaderno flotante con **ocho páginas**, en ambos idiomas, cuyo título muestra **«Guía del inspector» y debajo el nombre de la empresa del alumno**. La página exterior conserva un tamaño constante; el contenido interior puede desplazarse. Incluye resaltados amarillos selectivos mediante marcas `==texto==` y negritas con `**texto**`.

Páginas del array `manual`:

1. **Cómo jugar**: mostrador, mesa, papeles, guía, sellos y registro.
2. **Qué es cada documento**: reclamación, presupuesto, orden, prueba, registro, factura, mensajes y albarán.
3. **Entender la reclamación**: hechos, opiniones, solicitudes.
4. **Investigar un expediente**: referencias, versiones, datos y fases del trabajo.
5. **Valorar las pruebas**: calidad y alcance de los justificantes.
6. **Elegir una resolución**: significado de los tres sellos.
7. **Justificar con claridad**: argumentación profesional.
8. **Antes de registrar**: comprobación final y entrega del PDF.

El visor se construye con `renderManual()` y el formato lo interpreta `formatManualParagraph()`. **No introducir soluciones concretas del banco en la guía**, porque se convertiría en un solucionario encubierto. El aviso de «¿Perdido en tu primer día de trabajo?» se muestra únicamente en el primer expediente hasta que se abre o descarta.

## 11. Puntuación y supervisión

Cada expediente tiene una única respuesta `expected` programada. Cuando el alumno pulsa **Registrar**, `submitCase()` crea un registro con:

```js
{
  id, name, company, summary,
  decision, expected,
  correct,             // decision === expected
  reason,              // texto literal del alumno
  reviewed,            // ids de documentos trasladados al escritorio
  feedback             // explicación bilingüe del banco
}
```

Después muestra una **nota de supervisión** con la resolución recomendada y el razonamiento previsto. La pantalla final cuenta las decisiones correctas, por ejemplo **8 / 12**.

**La justificación del alumno no recibe una nota automática de calidad.** El programa solo exige al menos 25 caracteres, lo que **no implica** que la explicación sea correcta, suficiente o relevante. El profesor puede revisar el texto en el PDF y valorarlo con sus propios criterios.

El código `caseFiled` y una comprobación de `state.results` impiden enviar la misma reclamación dos veces. El modal de supervisión no se puede cerrar para volver a registrar: la acción prevista es avanzar.

## 12. Informe PDF

La v11b produce un **PDF A4 real (`%PDF-1.4`)**, no una captura y no una llamada a `window.print()`. El código `makePdf()` construye directamente objetos y flujos PDF, añade saltos de página y emplea **Helvetica/Helvetica-Bold** con codificación **WinAnsi**. El documento es ligero, tiene texto seleccionable y usa el color corporativo elegido para cabeceras y elementos gráficos.

Incluye:

- Nombre del alumno, empresa ficticia, fecha/hora real de inicio, duración y número de casos.
- Contador de resoluciones acertadas.
- Para cada expediente: identificador, resumen, cliente, empresa, títulos de documentos consultados, sello elegido, acierto/error, justificación literal, resolución recomendada y comentario de supervisión.
- Notas sobre el carácter didáctico de las resoluciones y paginación.

Al finalizar, `endGame()` genera un `Blob`, crea una URL temporal mediante `URL.createObjectURL()` y ofrece dos enlaces: **descargar el PDF** o **abrirlo en otra pestaña**. El nombre de descarga incorpora el nombre del alumno normalizado: `Informe_Reclamaciones_<Alumno>.pdf`.

**Limitaciones:**

- El motor PDF no tiene soporte completo Unicode: las letras y acentos habituales de español/catalán funcionan, pero emojis y algunos símbolos especiales pueden omitirse o sustituirse.
- El ajuste de línea usa medidas de texto en un `canvas` como aproximación a la fuente PDF.
- Hay que verificar el PDF después de incorporar documentos o explicaciones especialmente largas; las funciones de paginación son automáticas, pero la composición de cada bloque requiere revisión visual.
- Si se vuelve al inicio, se revoca la URL del PDF y se elimina el estado de la partida. **El archivo descargado permanece en el equipo**, pero el programa no conserva una copia.

## 13. Personalización

Los doce esquemas están definidos en `THEMES`: `teal`, `navy`, `blue`, `cyan`, `green`, `olive`, `ochre`, `orange`, `red`, `burgundy`, `magenta` y `purple`. Cada uno define color principal, tonalidad oscura y fondo suave. El banner usa degradado y el color se refleja en el informe PDF.

`LOGOS` contiene doce emojis independientes del color. **El usuario puede combinar cualquier emoji con cualquier paleta**. Se ha retirado el icono de copa de vino en favor de una opción familiar.

`randomCompanyName()` forma nombres de imprenta o estudio a partir de descriptores en español/catalán, una lista de sustantivos y, en ocasiones, terminaciones como `S.L.` o `Cooperativa`. El usuario puede escribir un nombre propio o pedir varios nombres aleatorios. La empresa aparece en cabecera, guía, hoja de resolución e informe.

El modo oscuro puede seleccionarse **en portada y alternarse durante la partida**; el selector de idioma está en la portada y el idioma queda fijado al iniciar la sesión. No se vuelven a generar las respuestas ni los expedientes al cambiar el modo oscuro.

## 14. Cómo ampliar el banco sin romper la versión 1.0

Recomendación: **añadir casos como datos**, no inventar una función nueva de renderizado por cada expediente.

1. Trabajar sobre **una copia** del HTML definitivo; no sobrescribir la versión publicada antes de probar.
2. Crear el caso en el mismo formato que `ADDITIONAL_CASE_DATA`, con ID único, cliente, empresa, `avatar`, `summary`, `speech`, `feedback`, `expected`, `difficulty` (si se usa) y documentos.
3. Dar a cada documento un **`id` único dentro del expediente**, un título, `kind`, campos y `note`, todo lo que sea visible al usuario traducido a **español/catalán**.
4. Preparar un expediente con evidencias que permitan la conclusión pretendida, **sin depender de pistas externas al papel**. Para casos `pending`, dejar claro qué prueba decisiva falta, sin inventar que se puede saber la respuesta.
5. Pasar las validaciones `checkCaseBank()`. **Actualizar el control rígido de 21 casos y 7/7/7** para que no falle la inicialización con un banco mayor.
6. Revisar `selectSession()` si la distribución deseada o el número de casos por partida cambia. Recuerda que **`SESSION_LENGTH` no controla por sí sola el `slice(0,4)`**.
7. Revisar fechas (numéricas y narrativas), las dos traducciones, nombres de empresa y coherencia de los avatares.
8. Probar casos con **4, 5 y 6 documentos**, comprobando que todos caben en el mostrador, se amplían, se pueden superponer y volver a su sitio.
9. Verificar sellos, bloqueo de registros duplicados, guía, modo oscuro, pantalla de 1366 × 768 y PDF final con una partida completa.
10. Conservar este README actualizado y documentar qué se incorporó o cambió.

### Ejemplo de comprobación de un caso

Antes de programarlo, responder por escrito:

- ¿Qué reclama el cliente y qué solución pretende?
- ¿Cuáles son las pruebas determinantes y en qué documentos aparecen?
- ¿Hay información complementaria realista pero no decisiva?
- ¿Cuál es la propuesta correcta y por qué?
- ¿Podría otra persona llegar a esa conclusión **leyendo solo los documentos**?
- ¿El catalán mantiene exactamente el mismo sentido que el castellano?
- ¿Se mantiene la coherencia de fechas al desplazar el calendario?

**Un caso interesante no debe regalar la respuesta**: las pruebas deben permitir que el alumno la descubra, no declararla directamente en una nota.

## 15. Pruebas realizadas sobre la v11b y pruebas futuras

Para elaborar este README se ha revisado el archivo fuente **v11b** y ejecutado una comprobación adicional en Chromium, sin modificar los bytes del HTML entregado:

- **Validación sintáctica** del JavaScript con `node --check`.
- **1.000 selecciones aleatorias** en el navegador: las partidas tenían 12 IDs únicos y 4 de cada resolución.
- Inventario de **21 casos, 95 documentos**, distribución `7/7/7`, ocho páginas de guía.
- **Una jornada completa automatizada de 12 expedientes**, con 12 registros y comprobación de que un segundo intento de registrar el mismo caso no añade resultados.
- Descarga de PDF auténtico: **7 páginas**, texto seleccionable y conservación de acentos en nombre/empresa de prueba.
- Sin excepciones de JavaScript observadas durante estas comprobaciones.

**Alcance real de estas pruebas:** la finalización automatizada validó la lógica de registro y PDF; **no sustituye** una prueba manual de la manipulación de cada papel, de todos los expedientes en ambos idiomas, ni la comprobación del HTML publicado en Neocities en los ordenadores del aula. El arrastre y la interfaz también se revisaron en las iteraciones anteriores, pero una nueva versión debe volver a probarlos.

### Prueba técnica rápida del código

Si se modifica el HTML, extraer temporalmente su único `<script>` y verificar sintaxis:

```python
from pathlib import Path
import re

html = Path('Oficina_de_Reclamaciones_v11b_Sellos_Restaurados.html').read_text(encoding='utf-8')
scripts = re.findall(r'<script[^>]*>(.*?)</script>', html, flags=re.I | re.S)
assert len(scripts) == 1
Path('_script_temporal.js').write_text(scripts[0], encoding='utf-8')
```

```bash
node --check _script_temporal.js
```

**Checklist antes de publicar una futura versión:** portada válida; nombre aleatorio; 12 colores; 12 emojis; idioma catalán; modo oscuro durante el juego; arrastre izquierda→derecha→izquierda; documentos ampliados legibles; «Ordenar papeles»; guía con ocho páginas; sello por clic y arrastre; justificación mínima; registro una sola vez; 12 casos; PDF descargable; retorno al inicio con confirmación; prueba en Neocities.

## 16. Limitaciones conocidas y precauciones de mantenimiento

1. **Sin persistencia.** Una recarga pierde el progreso. Es la principal limitación operativa al usarlo con estudiantes.
2. **Sin seguridad antifraude.** La solución `expected` de cada expediente está dentro del HTML y una persona con conocimientos técnicos puede verla. Adecuado como herramienta didáctica, no como examen supervisado seguro.
3. **La redacción no se evalúa semánticamente.** Se registra para la corrección humana; el contador automático refleja aciertos de sello.
4. **Selección equilibrada y previsible en proporciones.** Siempre cuatro expedientes por resultado, aunque el orden y los casos concretos varían.
5. **Fechas solo parcialmente dinámicas.** Las referencias en lenguaje natural y sin año no se desplazan; requieren comprobación manual.
6. **PDF WinAnsi, no Unicode completo.** Evitar prometer representación de todos los caracteres o emojis.
7. **Prioridad a escritorio con ratón.** El juego tiene ciertos apoyos de teclado, pero no se ha verificado accesibilidad integral con lectores de pantalla ni manejo móvil equivalente.
8. **No hay backend.** No existe recogida automática de resultados ni comunicación directa con Classroom.
9. **CSS histórico.** El archivo contiene estilos acumulados y sobrescrituras de distintas betas. **No eliminar reglas solo porque parezcan antiguas**: algunas son anuladas deliberadamente por reglas posteriores o siguen aplicándose en resoluciones específicas. Una limpieza agresiva puede romper el diseño.
10. **Sellos v11b.** Su posición inicial y el seguimiento de la hoja tras arrastrarla son **intencionadamente distintos**. No reintroducir el cálculo automático inicial que se descartó.
11. **Las validaciones rígidas bloquean ampliaciones no coordinadas.** Actualizar el banco y las invariantes conjuntamente.
12. **No sustituir procedimientos de consumo reales.** Los criterios del simulador son educativos, no dictámenes jurídicos.

## 17. Política recomendada para futuras versiones

La prioridad es **preservar la jugabilidad**. Si se solicita un cambio pequeño, realizarlo en el archivo existente, evitar reformas visuales no pedidas, comparar el comportamiento anterior y posterior y volver a ejecutar las pruebas de regresión. Si otra IA retoma el desarrollo, debe utilizar este README como mapa, pero verificar siempre contra **el HTML más reciente**.

Si el proyecto crece sustancialmente, es posible organizar temporalmente el código en módulos durante el desarrollo y volver a generar un único HTML para publicar. **No es un requisito de la versión 1.0**: el usuario ha preferido expresamente una distribución sencilla, autocontenida y fácil de subir a Neocities.

### Historia de la publicación

- **Betas v1–v3:** prototipos de escritorio y arrastre; incorporación de los dos tamaños de documento.
- **Betas v4–v6:** estética modernizada, manual ampliado, mejoras de legibilidad e informe PDF.
- **v7:** banco de 21 expedientes y partidas aleatorias.
- **v8–v10:** guía en formato cuaderno, personalización, fechas relativas, más realismo documental y pulido.
- **v11:** correcciones visuales finales y auditoría.
- **v11b:** restauración elegida para los sellos. **Es el archivo que se inaugura como versión definitiva 1.0.**

---

## Ficha de traspaso rápido para otra IA

> **Producto:** Oficina de Reclamaciones (Oficina de Reclamacions), simulador educativo en un único HTML.  
> **Fuente válida:** `Oficina_de_Reclamaciones_v11b_Sellos_Restaurados.html`.  
> **No reescribir desde cero.**  
> **Motor:** JavaScript puro en IIFE; estado `state`; 21 casos y 95 documentos; 12 por partida, 4 de cada sello.  
> **Mecánica clave:** dos zonas y dos vistas del mismo documento, pequeño ilegible a la izquierda, grande legible a la derecha.  
> **Guía:** ocho páginas bilingües, aspecto de cuaderno, sin spoilers.  
> **Control:** leer al menos dos documentos + elegir sello + justificar ≥25 caracteres; registro único.  
> **PDF:** generado localmente, A4, descargable, con textos completos del alumno.  
> **Despliegue:** Neocities, directamente en una pestaña, sin dependencias.  
> **Riesgos:** pérdida al recargar, fechas narrativas, validación fija de 21/7/7, `SESSION_LENGTH` no gobierna por sí sola la selección, CSS histórico y posición intencionada del dock de sellos en v11b.  
> **Siguiente paso:** mantener la versión 1.0 estable y realizar solo cambios solicitados con pruebas de regresión.

**Fin del README técnico de Oficina de Reclamaciones, versión definitiva 1.0.**
