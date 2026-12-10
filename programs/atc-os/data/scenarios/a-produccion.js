/* AtC/OS · Colección A · Paquete 2/3: archivos, producción y entregas. */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "a11-color-pantalla-impressio",
    "channel": "phone",
    "client": "vera",
    "order": "A-4108",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "asesoramiento",
      "color",
      "producción"
    ],
    "title": {
      "es": "¿Coincidirá el color de la caja?",
      "ca": "Coincidirà el color de la capsa?"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Vera de Sabó Blau. En el monitor, nuestro azul se ve muy vivo. La caja se imprimirá en cartón, ¿verdad? ¿Podéis asegurar que el color será exactamente igual que en mi pantalla?",
          "ca": "Hola, som na Vera de Sabó Blau. A la pantalla, el nostre blau es veu molt viu. La capsa s'imprimirà damunt cartonet, veritat? Podeu assegurar que el color serà exactament igual que a la pantalla?"
        },
        "prompt": {
          "es": "Explica con claridad por qué pantalla, tinta y soporte no garantizan una coincidencia exacta; ofrece comprobaciones posibles.",
          "ca": "Explica amb claredat per què pantalla, tinta i suport no garanteixen una coincidència exacta; ofereix comprovacions possibles."
        }
      },
      {
        "incoming": {
          "es": "Si encargamos una prueba, ¿eso significa que ya podéis hacer las 500 cajas mañana?",
          "ca": "Si encarregam una prova, això vol dir que ja podeu fer les 500 capses demà?"
        },
        "prompt": {
          "es": "Distingue prueba de color, aprobación del prototipo y comienzo real de producción.",
          "ca": "Distingeix prova de color, aprovació del prototip i inici real de producció."
        }
      }
    ]
  },
  {
    "id": "a12-arxiu-public-privacitat",
    "channel": "social",
    "client": "nora",
    "order": "A-4104",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA4",
    "difficulty": 2,
    "tags": [
      "redes",
      "archivos",
      "privacidad"
    ],
    "title": {
      "es": "Solicitud pública de un diseño",
      "ca": "Sol·licitud pública d'un disseny"
    },
    "post": "post-print.svg",
    "steps": [
      {
        "incoming": {
          "es": "¡Me encanta la tarjeta que mostráis! Soy Nora, de Bosc de Tinta. ¿Podéis subir aquí el PDF que os envié de mi librería para que mis compañeros también lo vean?",
          "ca": "M'encanta la targeta que mostrau! Som na Nora, de Bosc de Tinta. Podeu penjar aquí el PDF que us vaig enviar de la llibreria perquè els meus companys també el vegin?"
        },
        "prompt": {
          "es": "Responde públicamente sin publicar ni prometer compartir archivos privados; ofrece una vía apropiada.",
          "ca": "Respon públicament sense publicar ni prometre compartir arxius privats; ofereix una via adequada."
        }
      }
    ]
  },
  {
    "id": "a13-prova-aprovada-canvis",
    "channel": "email",
    "client": "mai",
    "order": "A-4112",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "preimpresión",
      "cambios",
      "plazos"
    ],
    "title": {
      "es": "Cambiar texto tras aprobar la prueba",
      "ca": "Canviar text després d'aprovar la prova"
    },
    "subject": {
      "es": "Corrección de la prueba aprobada del Festival Relleu",
      "ca": "Correcció de la prova aprovada del Festival Relleu"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Aprobamos el PDF v2 de los 1.100 programas del Festival Relleu, pero hay un error en el nombre de una ponente. ¿Podéis corregirlo sin que cambie nada más?",
          "ca": "Bon dia. Vàrem aprovar el PDF v2 dels 1.100 programes del Festival Relleu, però hi ha una errada al nom d'una ponent. Podeu corregir-ho sense que canviï res més?"
        },
        "prompt": {
          "es": "Comprueba el estado de producción y explica que una corrección necesita validación de nueva prueba.",
          "ca": "Comprova l'estat de producció i explica que una correcció necessita validar una prova nova."
        }
      },
      {
        "incoming": {
          "es": "Nos iría bien conservar el plazo de cinco días que aparecía en la conversación inicial. ¿Podemos darlo por seguro?",
          "ca": "Ens aniria bé mantenir el termini de cinc dies que apareixia a la conversa inicial. El podem donar per segur?"
        },
        "prompt": {
          "es": "Aclara que es un plazo orientativo y que debe confirmarse después de valorar el cambio.",
          "ca": "Aclareix que és un termini orientatiu i que s'ha de confirmar després de valorar el canvi."
        }
      }
    ]
  },
  {
    "id": "a14-acabats-envas",
    "channel": "messages",
    "client": "vera",
    "order": "A-4108",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "acabados",
      "asesoramiento",
      "producción"
    ],
    "title": {
      "es": "Barniz, plastificado o sin acabado",
      "ca": "Vernís, plastificat o sense acabat"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Para las cajas de Sabó Blau estábamos pensando en plastificado mate, pero otra persona nos aconseja barniz. ¿Qué nos conviene más? Las cajas se manipularán bastante.",
          "ca": "Hola! Per a les capses de Sabó Blau pensàvem en plastificat mat, però una altra persona ens recomana vernís. Què ens convé més? Les capses es manipularan bastant."
        },
        "prompt": {
          "es": "Compara opciones con prudencia y pregunta por uso, material y pruebas; no inventes una especificación aprobada.",
          "ca": "Compara opcions amb prudència i demana per ús, material i proves; no inventis cap especificació aprovada."
        }
      },
      {
        "incoming": {
          "es": "¿Podemos elegir el acabado ahora y empezar a imprimir aunque el troquel todavía no está validado?",
          "ca": "Podem triar ara l'acabat i començar a imprimir encara que l'encuny no està validat?"
        },
        "prompt": {
          "es": "Explica la necesidad de validar el conjunto del envase antes de producir.",
          "ca": "Explica la necessitat de validar tot l'envàs abans de produir."
        }
      }
    ]
  },
  {
    "id": "a15-canvi-encuny",
    "channel": "phone",
    "client": "vera",
    "order": "A-4108",
    "arrival": 0,
    "kind": "call",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "producción",
      "troquel",
      "cambios"
    ],
    "title": {
      "es": "Cambiar una línea de plegado",
      "ca": "Canviar una línia de plegatge"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenas tardes. La maqueta de nuestras cajas ocupa demasiado espacio. ¿Podéis mover una línea del troquel unos milímetros antes de imprimir?",
          "ca": "Bon horabaixa. La maqueta de les nostres capses ocupa massa espai. Podeu moure una línia de l'encuny uns mil·límetres abans d'imprimir?"
        },
        "prompt": {
          "es": "Consulta el pedido y explica qué verificaciones técnicas requiere modificar un troquel.",
          "ca": "Consulta la comanda i explica quines comprovacions tècniques requereix modificar un encuny."
        }
      },
      {
        "incoming": {
          "es": "Si el cambio parece pequeño, ¿podemos saltarnos la prueba de plegado para ganar tiempo?",
          "ca": "Si el canvi sembla petit, podem botar-nos la prova de plegatge per guanyar temps?"
        },
        "prompt": {
          "es": "Explica el riesgo de evitar una comprobación necesaria y propone un siguiente paso viable.",
          "ca": "Explica el risc d'evitar una comprovació necessària i proposa una passa següent viable."
        }
      }
    ]
  },
  {
    "id": "a16-termini-public",
    "channel": "social",
    "client": "mai",
    "order": "A-4112",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA4",
    "difficulty": 2,
    "tags": [
      "redes",
      "plazos",
      "privacidad"
    ],
    "title": {
      "es": "Fecha pública de un pedido",
      "ca": "Data pública d'una comanda"
    },
    "post": "post-event.svg",
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Soy Mai, del Festival Relleu. ¿Podéis confirmar aquí el día y la hora exactos en que nos entregaréis nuestros programas? ¡Nos lo pregunta todo el equipo!",
          "ca": "Hola! Som na Mai, del Festival Relleu. Podeu confirmar aquí el dia i l'hora exactes en què ens lliurareu els programes? Ens ho demana tot l'equip!"
        },
        "prompt": {
          "es": "Responde públicamente sin revelar detalles del pedido ni confirmar fechas aún no acordadas.",
          "ca": "Respon públicament sense revelar detalls de la comanda ni confirmar dates encara no acordades."
        }
      }
    ]
  },
  {
    "id": "a17-validar-numeracio",
    "channel": "email",
    "client": "eric",
    "order": "A-4105",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "preimpresión",
      "numeración",
      "verificación"
    ],
    "title": {
      "es": "Numeración de dorsales",
      "ca": "Numeració de dorsals"
    },
    "subject": {
      "es": "Control de numeración del evento",
      "ca": "Control de numeració de l'esdeveniment"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Èric, de Roda Urbana. Os enviamos el listado de 600 dorsales numerados. ¿Ya podéis imprimirlos? Necesitamos evitar números duplicados.",
          "ca": "Hola, som n'Èric, de Roda Urbana. Us vàrem enviar el llistat de 600 dorsals numerats. Ja els podeu imprimir? Necessitam evitar números duplicats."
        },
        "prompt": {
          "es": "Comprueba el registro de numeración y distingue recepción de validación técnica.",
          "ca": "Comprova el registre de numeració i distingeix recepció de validació tècnica."
        }
      },
      {
        "incoming": {
          "es": "¿Podéis asegurarme por escrito que no habrá ni un dorsal duplicado antes de revisar la secuencia?",
          "ca": "Em podeu assegurar per escrit que no hi haurà cap dorsal duplicat abans de revisar la seqüència?"
        },
        "prompt": {
          "es": "Explica qué control falta y ofrece confirmar resultados después de verificar.",
          "ca": "Explica quin control falta i ofereix confirmar resultats després de verificar."
        }
      }
    ]
  },
  {
    "id": "a18-caixa-perduda",
    "channel": "messages",
    "client": "pau",
    "order": "A-4111",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "almacén",
      "transporte",
      "incidencias"
    ],
    "title": {
      "es": "Falta una caja del envío",
      "ca": "Falta una caixa de l'enviament"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Pau, del Club Sud. Nos han llegado los folletos, pero solo una caja. En el pedido ponía que serían dos. ¿Qué ha pasado?",
          "ca": "Hola, som en Pau, del Club Sud. Ens han arribat els fullets, però només una caixa. A la comanda hi posava que serien dues. Què ha passat?"
        },
        "prompt": {
          "es": "Consulta el albarán y el estado de transporte antes de explicar lo que se sabe.",
          "ca": "Consulta l'albarà i l'estat del transport abans d'explicar què se sap."
        }
      },
      {
        "incoming": {
          "es": "¿Me podéis prometer que la segunda caja llega esta tarde? Necesitamos distribuir los folletos mañana.",
          "ca": "Em podeu prometre que la segona caixa arribarà avui horabaixa? Necessitam repartir els fullets demà."
        },
        "prompt": {
          "es": "Distingue una investigación abierta de una fecha de entrega confirmada y plantea seguimiento.",
          "ca": "Distingeix una investigació oberta d'una data de lliurament confirmada i planteja seguiment."
        }
      }
    ]
  },
  {
    "id": "a19-recollida-autoritzada",
    "channel": "phone",
    "client": "joan",
    "order": "A-4109",
    "arrival": 0,
    "kind": "call",
    "ra": "RA4",
    "difficulty": 1,
    "tags": [
      "entregas",
      "autorizaciones",
      "privacidad"
    ],
    "title": {
      "es": "Recogida por otra persona",
      "ca": "Recollida per una altra persona"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Soy Joan, de Forn Estel. Hoy no puedo pasar yo; recogerá las 250 cartas mi compañera. ¿Se las podéis entregar directamente?",
          "ca": "Bon dia. Som en Joan, de Forn Estel. Avui no hi podré passar jo; recollirà les 250 cartes una companya. Les hi podeu donar directament?"
        },
        "prompt": {
          "es": "Consulta la ficha y explica cómo comprobar una autorización de recogida.",
          "ca": "Consulta la fitxa i explica com es pot comprovar una autorització de recollida."
        }
      },
      {
        "incoming": {
          "es": "No quiero que tenga problemas en recepción. ¿Qué debería traer o confirmar antes de ir?",
          "ca": "No vull que tengui problemes a recepció. Què hauria de dur o confirmar abans de venir?"
        },
        "prompt": {
          "es": "Da indicaciones prudentes sin inventar un procedimiento inexistente como si fuera obligatorio.",
          "ca": "Dona indicacions prudents sense inventar un procediment inexistent com si fos obligatori."
        }
      }
    ]
  },
  {
    "id": "a20-dades-comentari",
    "channel": "social",
    "client": "iris",
    "order": "A-4110",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA4",
    "difficulty": 2,
    "tags": [
      "redes",
      "privacidad",
      "incidencias"
    ],
    "title": {
      "es": "Datos personales en comentario público",
      "ca": "Dades personals en un comentari públic"
    },
    "post": "post-acabats.svg",
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Iris, de Taller Tramunt. Tenemos un problema con los dípticos. Os iba a dejar aquí mi teléfono y los datos del pedido para que lo resolváis. ¿Me atendéis por comentarios?",
          "ca": "Hola, som n'Iris, de Taller Tramunt. Tenim un problema amb els díptics. Us havia de deixar aquí el meu telèfon i les dades de la comanda perquè ho resolgueu. M'ateneu per comentaris?"
        },
        "prompt": {
          "es": "Responde sin pedir datos personales públicamente y propone un canal apropiado para identificar el pedido.",
          "ca": "Respon sense demanar dades personals en públic i proposa un canal adequat per identificar la comanda."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-a-produccion',version:1,cases});
})();
