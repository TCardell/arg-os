/* AtC/OS · Colección C · Comunicación, públicos y asesoramiento (casos 01–09). */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "c01-clienta-amb-pressa",
    "channel": "phone",
    "client": "claraC",
    "order": "C-4301",
    "arrival": 0,
    "kind": "call",
    "ra": "RA1",
    "criteria": [
      "RA1.a",
      "RA1.b",
      "RA1.c",
      "RA1.h"
    ],
    "difficulty": 1,
    "tags": [
      "escucha",
      "síntesis",
      "priorización"
    ],
    "objective": {
      "es": "Reconocer la urgencia emocional, preguntar por necesidades y acordar un próximo contacto claro.",
      "ca": "Reconèixer la urgència emocional, demanar necessitats i acordar un contacte posterior clar."
    },
    "evidence": [
      "consultOrder"
    ],
    "title": {
      "es": "Una consulta con poco tiempo",
      "ca": "Una consulta amb poc temps"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días, llamo de la Biblioteca del Pont. Me han encargado preguntar por unas guías y tengo solo dos minutos antes de entrar a una reunión. No entiendo de papeles. ¿Me podrías orientar sin darme demasiados datos de golpe?",
          "ca": "Bon dia, telefon de la Biblioteca del Pont. M'han encarregat demanar per unes guies i només tenc dos minuts abans d'entrar a una reunió. No entenc de papers. Em podries orientar sense donar-me massa dades de cop?"
        },
        "prompt": {
          "es": "Responde con calma, identifica lo imprescindible y ofrece continuar cuando pueda hablar.",
          "ca": "Respon amb calma, identifica el que és imprescindible i ofereix continuar quan pugui parlar."
        }
      },
      {
        "incoming": {
          "es": "Gracias. No puedo revisar ahora todas las opciones. ¿Qué dos preguntas debo llevar a mi equipo para que la próxima llamada sea útil?",
          "ca": "Gràcies. Ara no puc revisar totes les opcions. Quines dues preguntes hauria de dur al meu equip perquè la pròxima telefonada sigui útil?"
        },
        "prompt": {
          "es": "Resume las dos decisiones más útiles para preparar la consulta de los 300 trípticos.",
          "ca": "Resumeix les dues decisions més útils per preparar la consulta dels 300 tríptics."
        }
      }
    ]
  },
  {
    "id": "c02-missatges-breus",
    "channel": "messages",
    "client": "raulC",
    "order": "C-4308",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA1",
    "criteria": [
      "RA1.c",
      "RA1.e",
      "RA1.i"
    ],
    "difficulty": 1,
    "tags": [
      "escucha",
      "preguntas",
      "comunicación-escrita"
    ],
    "objective": {
      "es": "Conducir una conversación fragmentada con preguntas breves y verificables.",
      "ca": "Conduir una conversa fragmentada amb preguntes breus i verificables."
    },
    "evidence": [
      "consultOrder",
      "catalog"
    ],
    "title": {
      "es": "Respuestas de una sola palabra",
      "ca": "Respostes d'una sola paraula"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola. Tarjetas. 400. ¿Precio?",
          "ca": "Hola. Targetes. 400. Preu?"
        },
        "prompt": {
          "es": "Solicita con amabilidad las especificaciones que faltan para responder de forma comercialmente útil.",
          "ca": "Demana amb amabilitat les especificacions que falten per respondre de manera comercialment útil."
        }
      },
      {
        "incoming": {
          "es": "Mate. O natural. No sé. Quiero poder apuntar un teléfono detrás. ¿Me sigues?",
          "ca": "Mat. O natural. No ho sé. Vull poder apuntar un telèfon darrere. M'entens?"
        },
        "prompt": {
          "es": "Recoge su necesidad real y formula una pregunta fácil que permita concretar la opción.",
          "ca": "Recull la necessitat real i formula una pregunta fàcil que permeti concretar l'opció."
        }
      }
    ]
  },
  {
    "id": "c03-client-proveidor",
    "channel": "email",
    "client": "felipC",
    "order": "C-4302",
    "arrival": 0,
    "kind": "email",
    "ra": "RA2",
    "criteria": [
      "RA2.a",
      "RA2.b",
      "RA2.c"
    ],
    "difficulty": 2,
    "tags": [
      "roles-comerciales",
      "proveedores",
      "confidencialidad"
    ],
    "objective": {
      "es": "Distinguir la consulta de colaboración comercial de una solicitud de datos de terceros.",
      "ca": "Distingir la consulta de col·laboració comercial d'una petició de dades de tercers."
    },
    "evidence": [
      "viewClient",
      "catalog"
    ],
    "title": {
      "es": "¿Cliente o proveedor?",
      "ca": "Client o proveïdor?"
    },
    "subject": {
      "es": "¿Cliente o proveedor?",
      "ca": "Client o proveïdor?"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Somos Taller Nou Nord, otro estudio gráfico. A veces compramos papel a proveedores y otras veces encargamos impresión a talleres. Nos interesa vuestro muestrario de 200 ejemplares y también saber qué empresas os encargan tiradas grandes. ¿Nos podéis enviar un listado?",
          "ca": "Bon dia. Som Taller Nou Nord, un altre estudi gràfic. De vegades compram paper a proveïdors i d'altres encarregam impressió a tallers. Ens interessa el vostre mostrari de 200 exemplars i també saber quines empreses us encomanen tiratges grans. Ens en podeu enviar una llista?"
        },
        "prompt": {
          "es": "Separa la solicitud legítima de servicios de la información de terceros que no se debe compartir.",
          "ca": "Separa la petició legítima de serveis de la informació de tercers que no s'ha de compartir."
        }
      },
      {
        "incoming": {
          "es": "Comprendido. Entonces, ¿podríais explicarnos cómo trabajáis con estudios colaboradores sin revelar nada de vuestra cartera de clientes?",
          "ca": "Entesos. Aleshores, podríeu explicar-nos com feis feina amb estudis col·laboradors sense revelar res de la vostra cartera de clients?"
        },
        "prompt": {
          "es": "Describe qué información profesional sí puede facilitarse y qué habría que consultar para una colaboración concreta.",
          "ca": "Descriu quina informació professional sí que es pot facilitar i què caldria consultar per a una col·laboració concreta."
        }
      }
    ]
  },
  {
    "id": "c04-informacio-publicitat",
    "channel": "social",
    "client": "aminC",
    "order": "C-4303",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA2",
    "criteria": [
      "RA2.d",
      "RA2.e",
      "RA2.f"
    ],
    "difficulty": 2,
    "tags": [
      "publicidad",
      "información",
      "materiales"
    ],
    "objective": {
      "es": "Diferenciar una explicación técnica de un reclamo publicitario no acreditado.",
      "ca": "Diferenciar una explicació tècnica d'una afirmació publicitària no acreditada."
    },
    "evidence": [
      "consultFile",
      "catalog"
    ],
    "title": {
      "es": "¿Todo lo reciclado es ecológico?",
      "ca": "Tot el reciclat és ecològic?"
    },
    "post": "post-eco.svg",
    "steps": [
      {
        "incoming": {
          "es": "Tenemos dos modelos de etiqueta para los productos de Baladre. ¿Es correcto anunciar en una publicación que las dos son «cero residuos» porque una usa papel reciclado?",
          "ca": "Tenim dos models d'etiqueta per als productes de Baladre. És correcte anunciar en una publicació que tots dos són «residu zero» perquè un fa servir paper reciclat?"
        },
        "prompt": {
          "es": "Responde públicamente diferenciando los materiales conocidos de las afirmaciones que requieren prueba.",
          "ca": "Respon públicament distingint els materials coneguts de les afirmacions que requereixen prova."
        }
      },
      {
        "incoming": {
          "es": "Queremos explicar lo que sí sabemos. ¿Qué datos concretos os solicitaríais antes de preparar una publicación sobre los materiales?",
          "ca": "Volem explicar el que sí que sabem. Quines dades concretes ens demanaríeu abans de preparar una publicació sobre els materials?"
        },
        "prompt": {
          "es": "Ofrece una manera veraz de presentar características sin atribuir certificaciones inexistentes.",
          "ca": "Ofereix una manera veraç de presentar característiques sense atribuir certificacions inexistents."
        }
      }
    ]
  },
  {
    "id": "c05-dues-opcions-targetes",
    "channel": "email",
    "client": "raulC",
    "order": "C-4308",
    "arrival": 0,
    "kind": "email",
    "ra": "RA2",
    "criteria": [
      "RA2.f",
      "RA2.g",
      "RA2.h"
    ],
    "difficulty": 2,
    "tags": [
      "venta",
      "opciones",
      "confirmación"
    ],
    "objective": {
      "es": "Comparar ventajas de acabados según uso y pedir elección expresa sin presión.",
      "ca": "Comparar els avantatges dels acabats segons l'ús i demanar una elecció expressa sense pressió."
    },
    "evidence": [
      "consultOrder",
      "catalog"
    ],
    "title": {
      "es": "Dos acabados para las mismas tarjetas",
      "ca": "Dos acabats per a les mateixes targetes"
    },
    "subject": {
      "es": "Dos acabados para las mismas tarjetas",
      "ca": "Dos acabats per a les mateixes targetes"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola. En Estudi Línia necesitamos 400 tarjetas. Nos ofrecéis papel sin estucar y una alternativa plastificada mate. Es importante poder apuntar a mano el móvil de cada cliente detrás. ¿Qué opción nos conviene más?",
          "ca": "Hola. A Estudi Línia necessitam 400 targetes. Ens oferiu paper sense estucar i una alternativa plastificada mat. És important poder apuntar a mà el mòbil de cada client darrere. Quina opció ens convé més?"
        },
        "prompt": {
          "es": "Compara tacto y posibilidad de escribir, sin inventar precios de las muestras.",
          "ca": "Compara tacte i possibilitat d'escriure, sense inventar preus de les mostres."
        }
      },
      {
        "incoming": {
          "es": "Nos convence la opción que permita escribir, pero la responsable de compras tiene que decidir. ¿Qué le mandamos para que confirme exactamente la variante?",
          "ca": "Ens convenç l'opció que permeti escriure, però la responsable de compres ha de decidir. Què li enviam perquè confirmi exactament la variant?"
        },
        "prompt": {
          "es": "Resume las alternativas y solicita aprobación inequívoca de la opción elegida.",
          "ca": "Resumeix les alternatives i demana una aprovació inequívoca de l'opció triada."
        }
      }
    ]
  },
  {
    "id": "c06-retols-exterior",
    "channel": "social",
    "client": "sofiaC",
    "order": "C-4313",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA2",
    "criteria": [
      "RA2.e",
      "RA2.f",
      "RA2.g"
    ],
    "difficulty": 1,
    "tags": [
      "asesoramiento",
      "materiales",
      "exterior"
    ],
    "objective": {
      "es": "Aconsejar condiciones de uso y materiales sin prometer durabilidad no comprobada.",
      "ca": "Aconsellar condicions d'ús i materials sense prometre una durada no comprovada."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "Rótulos para el jardín durante el invierno",
      "ca": "Rètols per al jardí durant l'hivern"
    },
    "post": "post-acabats.svg",
    "steps": [
      {
        "incoming": {
          "es": "Estamos preparando una zona de plantas al aire libre. Para poner nombres y precios, ¿podríamos utilizar cartón plastificado como el de nuestros carteles interiores? Aquí llueve bastante.",
          "ca": "Preparam una zona de plantes a l'aire lliure. Per posar noms i preus, podríem fer servir cartó plastificat com el dels cartells interiors? Aquí plou bastant."
        },
        "prompt": {
          "es": "Da una orientación pública prudente sobre interior/exterior e invita a concretar las condiciones.",
          "ca": "Dona una orientació pública prudent sobre interior/exterior i convida a concretar les condicions."
        }
      }
    ]
  },
  {
    "id": "c07-quantitat-fulls",
    "channel": "messages",
    "client": "mariaC",
    "order": "C-4305",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA1",
    "criteria": [
      "RA1.c",
      "RA1.e",
      "RA1.i"
    ],
    "difficulty": 2,
    "tags": [
      "léxico-comercial",
      "albarán",
      "aclaración"
    ],
    "objective": {
      "es": "Resolver una confusión terminológica mediante reformulación y comprobación del pedido.",
      "ca": "Resoldre una confusió terminològica amb reformulació i comprovació de la comanda."
    },
    "evidence": [
      "consultOrder",
      "consultFile"
    ],
    "title": {
      "es": "¿Doscientas hojas o doscientos manuales?",
      "ca": "Dos-cents fulls o dos-cents manuals?"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Me dijeron que tenemos doscientas hojas y no sé qué significa. Encargamos doscientos manuales completos; ¿ha habido un error y nos han impreso solo una parte?",
          "ca": "Bon dia. Em varen dir que tenim dos-cents fulls i no sé què vol dir. Vàrem encomanar dos-cents manuals complets; hi ha hagut una errada i només n'han imprès una part?"
        },
        "prompt": {
          "es": "Consulta el albarán y explica con lenguaje accesible qué cantidad de productos terminados consta.",
          "ca": "Consulta l'albarà i explica amb llenguatge accessible quina quantitat de productes acabats hi consta."
        }
      },
      {
        "incoming": {
          "es": "Ah, entonces las cuatro cajas llevan cincuenta manuales completos cada una. ¿Podrías confirmarme cuándo se pueden recoger y cómo quedará registrado?",
          "ca": "Ah, aleshores les quatre capses duen cinquanta manuals complets cadascuna. Em pots confirmar quan es poden recollir i com quedarà registrat?"
        },
        "prompt": {
          "es": "Resume la información real y distingue disponibilidad de recogida y firma de recepción.",
          "ca": "Resumeix la informació real i distingeix disponibilitat de recollida i signatura de recepció."
        }
      }
    ]
  },
  {
    "id": "c08-comentari-ironic",
    "channel": "social",
    "client": "claraC",
    "order": "C-4301",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "criteria": [
      "RA1.b",
      "RA1.h",
      "RA1.i"
    ],
    "difficulty": 2,
    "tags": [
      "trato",
      "críticas",
      "redes"
    ],
    "objective": {
      "es": "Responder a una crítica ambigua sin sarcasmo, defendiendo la comunicación clara.",
      "ca": "Respondre a una crítica ambigua sense sarcasme i defensant la comunicació clara."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "Un comentario irónico sobre la letra pequeña",
      "ca": "Un comentari irònic sobre la lletra petita"
    },
    "post": "post-acces.svg",
    "steps": [
      {
        "incoming": {
          "es": "Vuestras guías son muy bonitas, pero la última que leí parecía diseñada para personas con lupa. ¿Hacéis alguna que podamos leer sin esfuerzo? 🙃",
          "ca": "Les vostres guies són molt guapes, però la darrera que vaig llegir semblava feta per a gent amb lupa. En feis cap que puguem llegir sense esforç? 🙃"
        },
        "prompt": {
          "es": "Responde públicamente con respeto y ofrece un canal para recoger necesidades concretas de lectura.",
          "ca": "Respon públicament amb respecte i ofereix un canal per recollir necessitats concretes de lectura."
        }
      }
    ]
  },
  {
    "id": "c09-lliurament-manuals",
    "channel": "email",
    "client": "mariaC",
    "order": "C-4305",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "criteria": [
      "RA3.a",
      "RA3.b",
      "RA3.c"
    ],
    "difficulty": 2,
    "tags": [
      "entrega",
      "albarán",
      "acabados"
    ],
    "objective": {
      "es": "Explicar operaciones realizadas y documentos que acompañan la recogida.",
      "ca": "Explicar les operacions fetes i els documents que acompanyen la recollida."
    },
    "evidence": [
      "consultOrder",
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "Entrega de 200 manuales terminados",
      "ca": "Lliurament de 200 manuals acabats"
    },
    "subject": {
      "es": "Entrega de 200 manuales terminados",
      "ca": "Lliurament de 200 manuals acabats"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola. Estamos preparando el viaje para recoger los 200 manuales de Editorial Camins. Nos vendría bien saber qué operaciones habéis realizado y cómo comprobar que nos llevamos todo el trabajo.",
          "ca": "Hola. Preparam el viatge per recollir els 200 manuals d'Editorial Camins. Ens aniria bé saber quines operacions heu fet i com comprovar que ens enduim tota la feina."
        },
        "prompt": {
          "es": "Revisa el albarán y explica cantidad, acabado y forma de documentar la recepción.",
          "ca": "Revisa l'albarà i explica quantitat, acabat i manera de documentar la recepció."
        }
      },
      {
        "incoming": {
          "es": "Si al abrir una caja encontramos algo distinto de lo previsto, ¿lo hacemos constar antes de firmar la conformidad?",
          "ca": "Si en obrir una capsa hi trobam res diferent del previst, ho feim constar abans de signar la conformitat?"
        },
        "prompt": {
          "es": "Explica cómo registrar observaciones sin confundir entrega con aceptación sin reservas.",
          "ca": "Explica com registrar observacions sense confondre lliurament amb acceptació sense reserves."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-c-comunicacion',version:1,cases});
})();
