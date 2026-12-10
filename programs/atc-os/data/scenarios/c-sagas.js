/* AtC/OS · Colección C · Posventa y sagas de atención (28–35). */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "c28-agraiment-public",
    "channel": "social",
    "client": "mireiaC",
    "order": "C-4309",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "criteria": [
      "RA1.d",
      "RA1.h"
    ],
    "difficulty": 1,
    "tags": [
      "fidelización",
      "atención-positiva",
      "redes"
    ],
    "objective": {
      "es": "Responder a una mención pública positiva con gratitud, sin divulgar condiciones privadas.",
      "ca": "Respondre a una menció pública positiva amb gratitud, sense divulgar condicions privades."
    },
    "evidence": [
      "viewClient"
    ],
    "title": {
      "es": "Una clienta comparte la exposición",
      "ca": "Una clienta comparteix l'exposició"
    },
    "post": "post-riso.svg",
    "steps": [
      {
        "incoming": {
          "es": "La nueva exposición de Galeria Claror ya está abierta. ¡Nos encantan las láminas impresas, la textura del papel y el trato del equipo! Gracias por acompañarnos desde la primera prueba.",
          "ca": "La nova exposició de Galeria Claror ja és oberta. Ens encanten les làmines impreses, la textura del paper i el tracte de l'equip! Gràcies per acompanyar-nos des de la primera prova."
        },
        "prompt": {
          "es": "Agradece el reconocimiento de forma breve y personal; evita divulgar datos del presupuesto o de su pedido.",
          "ca": "Agraeix el reconeixement de manera breu i personal; evita divulgar dades del pressupost o de la comanda."
        }
      }
    ]
  },
  {
    "id": "c29-formulari-vals-regal",
    "channel": "email",
    "client": "carmeC",
    "order": "C-4316",
    "arrival": 0,
    "kind": "email",
    "ra": "RA4",
    "criteria": [
      "RA4.c",
      "RA4.d",
      "RA4.e"
    ],
    "difficulty": 3,
    "tags": [
      "reclamación-escrita",
      "registro",
      "evidencias"
    ],
    "objective": {
      "es": "Identificar los campos y las evidencias de un registro formal, y diferenciar solicitud de resolución.",
      "ca": "Identificar els camps i les proves d'un registre formal i diferenciar sol·licitud de resolució."
    },
    "evidence": [
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "Formalizar una reclamación con pruebas",
      "ca": "Formalitzar una reclamació amb proves"
    },
    "subject": {
      "es": "Formalizar una reclamación con pruebas",
      "ca": "Formalitzar una reclamació amb proves"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Hablo en nombre de Llibreria Estiu. De los 400 vales regalo del pedido C-4316, 25 tienen manchas de tinta. Vamos a presentar reclamación por escrito. Tenemos fotografías, fecha de entrega y ejemplares afectados. ¿Podéis indicarnos qué información debe contener la hoja y cómo dejar constancia de su recepción?",
          "ca": "Bon dia. Parl en nom de Llibreria Estiu. Dels 400 vals regal de la comanda C-4316, 25 tenen taques de tinta. Presentarem reclamació per escrit. Tenim fotografies, data de lliurament i exemplars afectats. Ens podeu indicar quina informació ha de contenir el full i com deixar constància que l'heu rebut?"
        },
        "prompt": {
          "es": "Recoge hechos, identificación, fecha, objeto, petición, pruebas y seguimiento; deja constancia de la incidencia con la acción de registro.",
          "ca": "Recull fets, identificació, data, objecte, petició, proves i seguiment; deixa constància de la incidència amb l'acció de registre."
        }
      },
      {
        "incoming": {
          "es": "Queremos solicitar la reposición de los 25 ejemplares, pero entendemos que todavía no está aceptada. ¿Cómo nos confirmaréis que la reclamación está registrada sin dar por resuelto el caso?",
          "ca": "Volem sol·licitar que es refacin els 25 exemplars, però entenem que encara no està acceptat. Com ens confirmareu que la reclamació està registrada sense donar-la per resolta?"
        },
        "prompt": {
          "es": "Redacta un acuse documental que distingue recepción, petición y futura respuesta de producción/calidad.",
          "ca": "Redacta un justificant que distingeixi recepció, petició i futura resposta de producció/qualitat."
        }
      }
    ]
  },
  {
    "id": "c30-repetir-tiratge",
    "channel": "social",
    "client": "mireiaC",
    "order": "C-4309",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA3",
    "criteria": [
      "RA3.f",
      "RA3.g"
    ],
    "difficulty": 1,
    "tags": [
      "fidelización",
      "reimpresión",
      "redes"
    ],
    "objective": {
      "es": "Responder a una petición pública de repetición sin confirmar condiciones privadas ni precio.",
      "ca": "Respondre a una petició pública de repetició sense confirmar condicions privades ni preu."
    },
    "evidence": [
      "viewClient",
      "openPrivate"
    ],
    "title": {
      "es": "¿Podemos repetir las láminas?",
      "ca": "Podem repetir les làmines?"
    },
    "post": "post-tipografia.svg",
    "steps": [
      {
        "incoming": {
          "es": "Las láminas han gustado tanto que quizá encarguemos otra pequeña tirada para una muestra itinerante. ¿Podríais hacernos exactamente lo mismo que la vez anterior?",
          "ca": "Les làmines han agradat tant que potser en demanarem un altre tiratge petit per a una mostra itinerant. Podríeu fer exactament el mateix que l'altra vegada?"
        },
        "prompt": {
          "es": "Agradece el interés, confirma que existe una referencia anterior y ofrece revisar cantidad, soporte y prueba por un canal adecuado.",
          "ca": "Agraeix l'interès, confirma que hi ha una referència anterior i ofereix revisar quantitat, suport i prova per un canal adequat."
        }
      },
      {
        "incoming": {
          "es": "Perfecto, podemos explicaros por privado cuántas nuevas láminas necesitamos y si cambian las dimensiones.",
          "ca": "Perfecte, us podem explicar en privat quantes làmines noves necessitam i si canvien les dimensions."
        },
        "prompt": {
          "es": "Si preparaste el canal privado, recoge los requisitos sin dar por aprobada una nueva tirada.",
          "ca": "Si has preparat el canal privat, recull els requisits sense donar per aprovat cap tiratge nou."
        },
        "requiresFlag": "openPrivate"
      }
    ]
  },
  {
    "id": "c31-saga-primer-contacte",
    "channel": "email",
    "client": "juliaC",
    "order": "C-4304",
    "arrival": 0,
    "kind": "email",
    "ra": "RA1",
    "criteria": [
      "RA1.c",
      "RA1.e"
    ],
    "difficulty": 1,
    "tags": [
      "saga",
      "primer-contacto",
      "venta"
    ],
    "objective": {
      "es": "Recabar las necesidades de la asociación y abrir una conversación comercial con claridad.",
      "ca": "Recollir les necessitats de l'associació i encetar una conversa comercial amb claredat."
    },
    "evidence": [
      "consultOrder",
      "viewClient"
    ],
    "title": {
      "es": "Saga: la primera consulta de Ona Viva",
      "ca": "Saga: la primera consulta d'Ona Viva"
    },
    "subject": {
      "es": "Saga: la primera consulta de Ona Viva",
      "ca": "Saga: la primera consulta d'Ona Viva"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días, somos la Associació Ona Viva. Organizamos un encuentro solidario y queremos 650 invitaciones A6. Nos gustaría que quedaran bonitas, pero el presupuesto es limitado y no sabemos por dónde empezar. ¿Podéis ayudarnos?",
          "ca": "Bon dia, som l'Associació Ona Viva. Organitzam una trobada solidària i volem 650 invitacions A6. Voldríem que quedassin guapes, però el pressupost és limitat i no sabem per on començar. Ens podeu ajudar?"
        },
        "prompt": {
          "es": "Da la bienvenida, pregunta por condiciones de uso y prioridades, y distingue orientación de presupuesto firme.",
          "ca": "Dona la benvinguda, demana per les condicions d'ús i les prioritats, i distingeix orientació de pressupost ferm."
        }
      },
      {
        "incoming": {
          "es": "La mitad se entregará en mano y otra parte viajará por correo. Nos interesa poder comparar opciones sin comprometernos todavía. ¿Qué información os viene bien que reunamos?",
          "ca": "La meitat es lliurarà en mà i una altra part viatjarà per correu. Ens interessa poder comparar opcions sense comprometre'ns encara. Quina informació us va bé que reunim?"
        },
        "prompt": {
          "es": "Resume el encargo y pide información que afecte al soporte, la distribución y la aprobación.",
          "ca": "Resumeix l'encàrrec i demana informació que afecti el suport, la distribució i l'aprovació."
        }
      }
    ]
  },
  {
    "id": "c32-saga-triar-paper",
    "channel": "phone",
    "client": "juliaC",
    "order": "C-4304",
    "arrival": "c31-saga-primer-contacte",
    "kind": "call",
    "ra": "RA2",
    "criteria": [
      "RA2.f",
      "RA2.g",
      "RA2.h"
    ],
    "difficulty": 2,
    "tags": [
      "saga",
      "asesoramiento",
      "elección"
    ],
    "objective": {
      "es": "Recuperar el correo y asesorar sobre dos alternativas, solicitando confirmación por el canal adecuado.",
      "ca": "Recuperar el correu i assessorar sobre dues alternatives, demanant confirmació pel canal adequat."
    },
    "evidence": [
      "consultOrder",
      "catalog"
    ],
    "title": {
      "es": "Saga: elegir el papel de las invitaciones",
      "ca": "Saga: triar el paper de les invitacions"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Júlia, de Ona Viva. Os envié un correo por las 650 invitaciones. He visto las dos opciones de papel, pero una persona de la asociación prefiere mate y otra estucado. ¿Qué les puedo explicar antes de decidir?",
          "ca": "Hola, som na Júlia, d'Ona Viva. Us vaig enviar un correu per les 650 invitacions. He vist les dues opcions de paper, però una persona de l'associació prefereix mat i l'altra estucat. Què els puc explicar abans de decidir?"
        },
        "prompt": {
          "es": "Recupera el expediente y explica ventajas y limitaciones de las dos alternativas según el uso.",
          "ca": "Recupera l'expedient i explica avantatges i limitacions de les dues alternatives segons l'ús."
        }
      },
      {
        "incoming": {
          "es": "¿Podríamos llevar la comparación a nuestra reunión y confirmar después por escrito la opción que elijamos? No queremos que se inicie la fabricación aún.",
          "ca": "Podríem dur la comparació a la nostra reunió i confirmar després per escrit l'opció que triem? Encara no volem que comenci la fabricació."
        },
        "prompt": {
          "es": "Respeta que la elección sigue pendiente y explica qué se necesita para una autorización posterior.",
          "ca": "Respecta que l'elecció continua pendent i explica què cal per a una autorització posterior."
        }
      }
    ]
  },
  {
    "id": "c33-saga-planificar-lliurament",
    "channel": "messages",
    "client": "juliaC",
    "order": "C-4304",
    "arrival": "c32-saga-triar-paper",
    "kind": "chat",
    "ra": "RA3",
    "criteria": [
      "RA3.b",
      "RA3.c"
    ],
    "difficulty": 2,
    "tags": [
      "saga",
      "entrega",
      "seguimiento"
    ],
    "objective": {
      "es": "Explicar documentación y próximos pasos de producción de un pedido aún no aprobado.",
      "ca": "Explicar documentació i passes següents de producció d'una comanda encara no aprovada."
    },
    "evidence": [
      "consultOrder",
      "consultProduction"
    ],
    "title": {
      "es": "Saga: preparar la entrega sin prometer fechas",
      "ca": "Saga: preparar el lliurament sense prometre dates"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Júlia otra vez. Ya hemos hablado de los papeles para las 650 invitaciones. Nos vendría bien saber qué pasos quedan desde que aprobemos la muestra hasta que podamos repartirlas. ¿Nos lo puedes explicar?",
          "ca": "Hola, som na Júlia una altra vegada. Ja hem parlat dels papers per les 650 invitacions. Ens aniria bé saber quines passes queden des que aprovam la mostra fins que les puguem repartir. Ens ho pots explicar?"
        },
        "prompt": {
          "es": "Consulta el estado real y describe un proceso orientativo: elección, prueba, aprobación, producción y documentación de entrega.",
          "ca": "Consulta l'estat real i descriu un procés orientatiu: elecció, prova, aprovació, producció i documentació de lliurament."
        }
      },
      {
        "incoming": {
          "es": "Gracias. Entonces prepararemos la respuesta de la asociación y el archivo final. ¿Podemos hacer constar qué está pendiente antes de hablar del día de recogida?",
          "ca": "Gràcies. Aleshores prepararem la resposta de l'associació i l'arxiu final. Podem deixar constància del que està pendent abans de parlar del dia de recollida?"
        },
        "prompt": {
          "es": "Resume las condiciones que faltan sin fingir que hay una fecha confirmada o trabajo terminado.",
          "ca": "Resumeix les condicions que manquen sense fingir que hi ha una data confirmada ni feina acabada."
        }
      }
    ]
  },
  {
    "id": "c34-saga-primer-avis",
    "channel": "phone",
    "client": "carmeC",
    "order": "C-4316",
    "arrival": 0,
    "kind": "call",
    "ra": "RA4",
    "criteria": [
      "RA4.a",
      "RA4.f"
    ],
    "difficulty": 3,
    "tags": [
      "saga",
      "reclamaciones",
      "escucha"
    ],
    "objective": {
      "es": "Acoger una incidencia de calidad y organizar su verificación con el equipo técnico.",
      "ca": "Atendre una incidència de qualitat i organitzar-ne la verificació amb l'equip tècnic."
    },
    "evidence": [
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "Saga: primera llamada por vales defectuosos",
      "ca": "Saga: primera telefonada per vals defectuosos"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días, soy Carme, de Llibreria Estiu. De los 400 vales que nos entregasteis hemos separado 25 con manchas de tinta. Los necesitamos para una campaña y estoy preocupada. ¿Nos podéis escuchar antes de decidir qué hacemos?",
          "ca": "Bon dia, som na Carme, de Llibreria Estiu. Dels 400 vals que ens vàreu lliurar n'hem separat 25 amb taques de tinta. Els necessitam per a una campanya i estic preocupada. Ens podeu escoltar abans de decidir què feim?"
        },
        "prompt": {
          "es": "Escucha los hechos, consulta el expediente y acuerda cómo registrar y comprobar las 25 unidades.",
          "ca": "Escolta els fets, consulta l'expedient i acorda com registrar i comprovar les 25 unitats."
        }
      },
      {
        "incoming": {
          "es": "Podemos guardar los ejemplares y enviar fotografías. Lo que quiero saber es cómo nos informaréis del resultado de la revisión sin que tengamos que repetirlo todo.",
          "ca": "Podem guardar els exemplars i enviar fotografies. Vull saber com ens informareu del resultat de la revisió sense haver de repetir-ho tot."
        },
        "prompt": {
          "es": "Propón trazabilidad, coordinación con calidad y siguiente contacto, sin atribuir de antemano la causa.",
          "ca": "Proposa traçabilitat, coordinació amb qualitat i contacte següent, sense atribuir abans d'hora la causa."
        }
      }
    ]
  },
  {
    "id": "c35-saga-reclamacio-escrita",
    "channel": "email",
    "client": "carmeC",
    "order": "C-4316",
    "arrival": "c34-saga-primer-avis",
    "kind": "email",
    "ra": "RA4",
    "criteria": [
      "RA4.c",
      "RA4.d",
      "RA4.e"
    ],
    "difficulty": 3,
    "tags": [
      "saga",
      "reclamación-escrita",
      "registro"
    ],
    "objective": {
      "es": "Confirmar recepción de una reclamación formal y separar los hechos de una posible resolución.",
      "ca": "Confirmar recepció d'una reclamació formal i separar els fets d'una possible resolució."
    },
    "evidence": [
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "Saga: dejar constancia escrita de la reclamación",
      "ca": "Saga: deixar constància escrita de la reclamació"
    },
    "subject": {
      "es": "Saga: dejar constancia escrita de la reclamación",
      "ca": "Saga: deixar constància escrita de la reclamació"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Tras nuestra conversación telefónica, queremos dejar registrada formalmente la reclamación por el pedido C-4316: 400 vales, 25 con manchas. Adjuntaremos imágenes y conservaremos las muestras. Solicitamos que se estudie la reposición de las unidades afectadas. ¿Podéis confirmarnos qué datos constarán en el registro?",
          "ca": "Bon dia. Després de la conversa telefònica, volem deixar registrada formalment la reclamació de la comanda C-4316: 400 vals, 25 amb taques. Adjuntarem imatges i guardarem les mostres. Demanam que s'estudiï refer les unitats afectades. Ens podeu confirmar quines dades constaran al registre?"
        },
        "prompt": {
          "es": "Registra la incidencia, identifica las pruebas y redacta un acuse que no convierta la petición de la clienta en solución aprobada.",
          "ca": "Registra la incidència, identifica les proves i redacta un justificant que no transformi la petició de la clienta en solució aprovada."
        }
      },
      {
        "incoming": {
          "es": "Gracias. Agradeceríamos que nos confirmaseis por escrito quién revisará las muestras y cómo nos llegará la respuesta. ¿Podéis cerrar vuestro correo dejando clara la situación actual?",
          "ca": "Gràcies. Agrairíem que ens confirméssiu per escrit qui revisarà les mostres i com ens arribarà la resposta. Podeu acabar el correu deixant clara la situació actual?"
        },
        "prompt": {
          "es": "Distingue reclamación recibida, verificación pendiente y respuesta futura, sin comprometer un plazo inexistente.",
          "ca": "Distingeix reclamació rebuda, verificació pendent i resposta futura, sense comprometre un termini inexistent."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-c-sagas',version:1,cases});
})();
