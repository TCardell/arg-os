# AtC/OS · Colección C: cierre del banco de 100 casos

**Versión:** v0.12.0 · **Estado:** implementado en la rama de revisión; pendiente de pilotaje presencial antes de darlo por certificado para evaluación.  
**Contenido:** 35 casos nuevos, 64 intervenciones bilingües, 16 clientes, 16 pedidos y 16 expedientes documentales internos.

## Alcance completo de AtC/OS

El banco contiene **100 situaciones**: 5 casos piloto + 30 de la colección A + 30 de la B + 35 de la C. Cada jornada nueva elige **12** casos, con al menos 10 asuntos que pueden atenderse inmediatamente cuando el catálogo lo permite. Las partidas antiguas permanecen con su selección original. Continúan los cuatro canales existentes: correo, mensajería, teléfono e Instagram. No se añade atención presencial.

**Equilibrio de esta colección:** RA1 11, RA2 7, RA3 8, RA4 9; correo 10, mensajería 8, teléfono 8, Instagram 9.

## Correspondencia curricular

Referente utilizado: **Módulo 3005 Atención al cliente**, Anexo de Artes Gráficas del Real Decreto 356/2014 (texto consolidado del BOE, edición vigente consultada en diciembre de 2026). Fuente: https://www.boe.es/buscar/act.php?id=BOE-A-2014-5591

- **RA1**: atender a posibles clientes mediante técnicas de comunicación, análisis de conducta, preguntas, aclaraciones, cortesía y claridad.
- **RA2**: informar de opciones de servicio gráfico, diferenciar cliente/proveedor/público, distinguir información/publicidad, argumentar prestaciones y pedir elección expresa.
- **RA3**: informar del servicio realizado, operaciones y plazos, albaranes y entrega, conformidad, objeciones, fidelización y consulta de garantías.
- **RA4**: atender reclamaciones, ofrecer alternativas, explicar documentación y procedimiento, registrar pruebas, cumplimentar registros y compartir hechos con el equipo.

Cada caso nuevo tiene un **RA principal** y metadatos `criteria` de los criterios concretos que permite **practicar**. No significan una calificación automática ni constituyen un certificado curricular. Los criterios **RA1.g (expresión oral real)** y **RA3.e (imagen/presencia física)** no pueden acreditarse plenamente con respuestas escritas en el navegador; requieren práctica oral y observación docente. La **cumplimentación formal de una hoja de reclamación (RA4.e)** puede ensayarse mediante las notas y el informe escrito, pero no existe todavía un formulario oficial interactivo editable dentro de la aplicación.

## Inventario de los 35 casos

| Nº | Identificador estable | Canal | Nivel | RA | Criterios de práctica | Situación |
|---:|---|---|---:|---|---|---|
| 01 | `c01-clienta-amb-pressa` | Teléfono | 1 | RA1 | RA1.a, RA1.b, RA1.c, RA1.h | Una consulta con poco tiempo |
| 02 | `c02-missatges-breus` | Mensajería | 1 | RA1 | RA1.c, RA1.e, RA1.i | Respuestas de una sola palabra |
| 03 | `c03-client-proveidor` | Correo | 2 | RA2 | RA2.a, RA2.b, RA2.c | ¿Cliente o proveedor? |
| 04 | `c04-informacio-publicitat` | Instagram | 2 | RA2 | RA2.d, RA2.e, RA2.f | ¿Todo lo reciclado es ecológico? |
| 05 | `c05-dues-opcions-targetes` | Correo | 2 | RA2 | RA2.f, RA2.g, RA2.h | Dos acabados para las mismas tarjetas |
| 06 | `c06-retols-exterior` | Instagram | 1 | RA2 | RA2.e, RA2.f, RA2.g | Rótulos para el jardín durante el invierno |
| 07 | `c07-quantitat-fulls` | Mensajería | 2 | RA1 | RA1.c, RA1.e, RA1.i | ¿Doscientas hojas o doscientos manuales? |
| 08 | `c08-comentari-ironic` | Instagram | 2 | RA1 | RA1.b, RA1.h, RA1.i | Un comentario irónico sobre la letra pequeña |
| 09 | `c09-lliurament-manuals` | Correo | 2 | RA3 | RA3.a, RA3.b, RA3.c | Entrega de 200 manuales terminados |
| 10 | `c10-etiquetes-caixes` | Mensajería | 2 | RA3 | RA3.a, RA3.b, RA3.c | Las etiquetas no coinciden con el albarán |
| 11 | `c11-conformitat-amb-reserves` | Teléfono | 2 | RA3 | RA3.a, RA3.d, RA3.f | Conformidad con una observación |
| 12 | `c12-garantia-per-xarxes` | Instagram | 2 | RA3 | RA3.f, RA3.h | ¿Qué hago si una carta se despega? |
| 13 | `c13-clienta-agraida` | Mensajería | 1 | RA1 | RA1.d, RA1.h, RA1.i | Nos han felicitado por la exposición |
| 14 | `c14-demanar-full-reclamacio` | Teléfono | 3 | RA4 | RA4.b, RA4.c | Solicitud de hoja de reclamaciones |
| 15 | `c15-registre-reclamacio` | Correo | 3 | RA4 | RA4.c, RA4.d, RA4.e | Datos para registrar la reclamación escrita |
| 16 | `c16-alternatives-val-regal` | Mensajería | 3 | RA4 | RA4.a, RA4.f | ¿Reimprimir o revisar primero? |
| 17 | `c17-queixa-sense-dades` | Instagram | 3 | RA4 | RA4.b, RA4.c | Una queja pública sin exponer el expediente |
| 18 | `c18-discussio-garantia` | Teléfono | 3 | RA4 | RA4.a, RA4.b | Una clienta discrepa sobre la garantía |
| 19 | `c19-traspàs-incidencia` | Correo | 3 | RA4 | RA4.d, RA4.f | Trasladar la incidencia al equipo técnico |
| 20 | `c20-resum-escrit` | Teléfono | 2 | RA1 | RA1.b, RA1.d, RA1.i | Una llamada que necesita resumen por escrito |
| 21 | `c21-canvi-interlocutor` | Mensajería | 2 | RA1 | RA1.c, RA1.e, RA1.i | Retomar una conversación que llevaba un compañero |
| 22 | `c22-eleccio-material` | Correo | 2 | RA2 | RA2.d, RA2.f, RA2.h | Elegir el material de una etiqueta responsable |
| 23 | `c23-serveis-estudi` | Instagram | 1 | RA1 | RA1.f, RA1.i | ¿Qué trabajos puede encargar un estudio? |
| 24 | `c24-dues-llengues-un-programa` | Instagram | 2 | RA2 | RA2.e, RA2.f, RA2.g | Un programa de teatro en dos idiomas |
| 25 | `c25-albara-abans-signar` | Correo | 3 | RA3 | RA3.a, RA3.c, RA3.d | No firmar una entrega antes de comprobarla |
| 26 | `c26-llum-color-posvenda` | Mensajería | 2 | RA3 | RA3.f, RA3.g | El color cambia bajo otra iluminación |
| 27 | `c27-clienta-pressupost` | Teléfono | 1 | RA1 | RA1.a, RA1.b, RA1.c | «Quiero lo más barato» |
| 28 | `c28-agraiment-public` | Instagram | 1 | RA1 | RA1.d, RA1.h | Una clienta comparte la exposición |
| 29 | `c29-formulari-vals-regal` | Correo | 3 | RA4 | RA4.c, RA4.d, RA4.e | Formalizar una reclamación con pruebas |
| 30 | `c30-repetir-tiratge` | Instagram | 1 | RA3 | RA3.f, RA3.g | ¿Podemos repetir las láminas? |
| 31 | `c31-saga-primer-contacte` | Correo | 1 | RA1 | RA1.c, RA1.e | Saga: la primera consulta de Ona Viva |
| 32 | `c32-saga-triar-paper` | Teléfono | 2 | RA2 | RA2.f, RA2.g, RA2.h | Saga: elegir el papel de las invitaciones |
| 33 | `c33-saga-planificar-lliurament` | Mensajería | 2 | RA3 | RA3.b, RA3.c | Saga: preparar la entrega sin prometer fechas |
| 34 | `c34-saga-primer-avís` | Teléfono | 3 | RA4 | RA4.a, RA4.f | Saga: primera llamada por vales defectuosos |
| 35 | `c35-saga-reclamacio-escrita` | Correo | 3 | RA4 | RA4.c, RA4.d, RA4.e | Saga: dejar constancia escrita de la reclamación |

**Cadenas con dependencias:** C31 → C32 → C33 (Ona Viva: primera consulta, elección de soporte, planificación de entrega); C34 → C35 (Llibreria Estiu: notificación telefónica y reclamación escrita). Las cadenas respetan un único pedido por historia, conservan la evidencia documental original y no modifican un estado de producción porque el alumnado escriba palabras determinadas.

## Nuevos expedientes de la oficina

| Pedido | Cliente | Trabajo | Archivo de referencia interno |
|---|---|---|---|
| C-4301 | Biblioteca del Pont | 300 guías de biblioteca | `consulta_guies_pont.pdf` |
| C-4302 | Taller Nou Nord | 200 muestras para estudio y colaborador | `mostrari_nounord_consulta.pdf` |
| C-4303 | Cooperativa Baladre | 1.200 etiquetas para productos de cooperativa | `etiquetes_baladre_opcions.pdf` |
| C-4304 | Associació Ona Viva | 650 invitaciones para encuentro solidario | `invitacions_ona_opcions.pdf` |
| C-4305 | Editorial Camins | 200 manuales encuadernados | `albara_manuals_camins.pdf` |
| C-4306 | Fira de la Terra | 950 programas para feria | `expedicio_terra_etiquetes.pdf` |
| C-4307 | Hostal Puig Blau | 220 carpetas de bienvenida para hostal | `recepcio_hostal_observacions.pdf` |
| C-4308 | Estudi Línia | 400 tarjetas de contacto corporativas | `comparativa_targetes_linia.pdf` |
| C-4309 | Galeria Claror | 70 láminas de exposición | `lamines_claror_qualitat.pdf` |
| C-4310 | Associació Barri Viu | 500 folletos para campaña vecinal | `reclamacio_barri_imatges.pdf` |
| C-4311 | Forn Sa Lluna | 200 cartas plastificadas para horno | `garantia_cartes_salluna.pdf` |
| C-4312 | Equip Esportiu Nord | 600 entradas para torneo | `entrades_esport_nord_rangs.pdf` |
| C-4313 | Centre Jardí Obert | 180 rótulos temporales para vivero | `retols_jardi_opcions.pdf` |
| C-4314 | Cercle de Teatre | 600 programas bilingües de teatro | `programes_teatre_revisio.pdf` |
| C-4315 | Museu de la Llum | 400 planos de visita accesibles | `plano_museu_llums_observacions.pdf` |
| C-4316 | Llibreria Estiu | 400 vales regalo para librería | `incidencia_vales_estiu.pdf` |

Los documentos disponibles son **fichas internas con datos técnicos y observaciones del expediente**. AtC/OS no necesita producir una reproducción visual del arte final para que pueda consultarse la información y tomar decisiones. Los archivos llegan de manera contextual cuando el pedido aparece en una gestión activa.

## Diversidad editorial

Los casos C no se limitan a repetir «no prometas fechas». Se han incorporado intencionadamente:

- **Atención realista:** personas con poco tiempo, interlocutores que escriben mensajes mínimos, clientes con presupuestos ajustados, cambios de empleado, críticas irónicas, y necesidades de un resumen accesible.
- **Venta y asesoramiento:** preguntas abiertas sobre usos, elección entre acabados, explicación de ventajas y solicitud de confirmación de una variante; distinción proveedor-cliente y publicidad-información.
- **Entrega y posventa:** albaranes con error de etiquetado aunque las cantidades reales cuadren; conformidad con reservas; seguimiento de una prueba de calidad; condiciones de garantía sin inventar plazos legales; repetición de encargos.
- **Reclamaciones:** petición de documentación, registro de hechos y pruebas, alternativas condicionadas, coordinación con acabado/calidad, conversación pública → privada y acuse de recepción de una reclamación escrita.

Se mantiene la **redacción libre** y su corrección manual por el profesorado. La aplicación registra consultas y acciones explícitas, pero no infiere una decisión de calidad, garantía o conformidad a partir del contenido semántico de una respuesta.

## Sugerencia de práctica y rúbrica

La rúbrica manual recomendada tiene cinco dimensiones (0–4 puntos cada una, máximo 20): comprensión y escucha; información/precisión técnica; comunicación adaptada al canal; propuesta/seguimiento; privacidad, documentación y responsabilidad. Se puede ajustar según grupo y criterio curricular. En tareas RA4 formales, pedir al alumnado que ordene **identificación, pedido, hechos, pruebas, petición, acuse y seguimiento** en las notas o el informe. Para el trabajo verdaderamente oral, combinar una conversación telefónica escrita con una simulación oral entre compañeros.

## Control de calidad

- Registro atómico de cuatro paquetes C y revisión de traducciones ES/CA de todos los mensajes.
- Auditoría de 16 clientes / pedidos / documentos y enlaces correctos.
- Pruebas sobre criterios RA, casos independientes y sagas, permisos de archivo y selección mediante centenas de semillas.
- Verificación de las **100 situaciones** en el catálogo, sus IDs, cuatro canales y compatibilidad de partidas guardadas.
- Compilación estática desde la raíz de ARG/OS, compatible con GitHub Pages y exportación para Neocities.

**Límites:** no se han añadido motores de interpretación lingüística, puntuación automática ni PDFs gráficos complejos. Antes de usar el banco en una evaluación oficial conviene revisión lingüística humana externa y una prueba docente representativa.

## Mantenimiento posterior

El **banco principal se da por cerrado en 100 casos**. Evolucionar la aplicación mediante correcciones de contenido, mejor selección según RA/dificultad, mejoras de accesibilidad y mecánicas puntuales que respondan a una necesidad docente demostrada. No expandir por cantidad sin objetivo pedagógico.
