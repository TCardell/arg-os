/* AtC/OS · Colección A · Paquete 1/3: consultas y asesoramiento.
 * Mensajes ficticios bilingües; la respuesta del alumno se evalúa manualmente. */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "a01-cartells-acabat",
    "channel": "email",
    "client": "lia",
    "order": "A-4101",
    "arrival": 0,
    "kind": "email",
    "ra": "RA2",
    "difficulty": 1,
    "tags": [
      "asesoramiento",
      "papel",
      "acabados",
      "presupuesto"
    ],
    "title": {
      "es": "¿Carteles mate o brillo?",
      "ca": "Cartells mats o brillants?"
    },
    "subject": {
      "es": "Consulta de acabado para 250 carteles",
      "ca": "Consulta d'acabat per a 250 cartells"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Estamos preparando una exposición de fotografía en el Centre Cultural Far Blau. Necesitamos 250 carteles A3 y no sabemos si elegir mate o brillo. Habrá focos cerca de algunos carteles. ¿Qué nos recomendáis?",
          "ca": "Bon dia. Preparam una exposició de fotografia al Centre Cultural Far Blau. Necessitam 250 cartells A3 i no sabem si triar mat o brillant. Hi haurà focus a prop d'alguns cartells. Què ens recomanau?"
        },
        "prompt": {
          "es": "Redacta una respuesta que tenga en cuenta el uso, las luces y los datos todavía pendientes.",
          "ca": "Redacta una resposta que tingui en compte l'ús, els llums i les dades encara pendents."
        }
      },
      {
        "incoming": {
          "es": "Gracias. Una parte irá en una zona con luz natural. ¿Con vuestra recomendación ya podemos considerar confirmado el presupuesto?",
          "ca": "Gràcies. Una part anirà a una zona amb llum natural. Amb la vostra recomanació ja podem donar el pressupost per confirmat?"
        },
        "prompt": {
          "es": "Aclara la diferencia entre orientación técnica y presupuesto aceptado, sin inventar precios.",
          "ca": "Aclareix la diferència entre orientació tècnica i pressupost acceptat, sense inventar preus."
        }
      }
    ]
  },
  {
    "id": "a02-adhesius-aparador",
    "channel": "messages",
    "client": "andreu",
    "order": "A-4102",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 1,
    "tags": [
      "asesoramiento",
      "materiales",
      "exterior"
    ],
    "title": {
      "es": "Adhesivos para escaparate",
      "ca": "Adhesius per a aparador"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Queremos 80 adhesivos para el escaparate. ¿Es lo mismo imprimirlos en papel adhesivo que en vinilo? Les da el sol por las tardes.",
          "ca": "Hola! Volem 80 adhesius per a l'aparador. És igual imprimir-los en paper adhesiu que en vinil? Els toca el sol els horabaixes."
        },
        "prompt": {
          "es": "Pregunta por la colocación y la duración prevista antes de recomendar un soporte.",
          "ca": "Demana on s'han de col·locar i quant han de durar abans de recomanar un suport."
        }
      },
      {
        "incoming": {
          "es": "Todavía no sé si los pegaremos por dentro o por fuera del cristal. ¿Nos puedes asegurar que durarán todo el año?",
          "ca": "Encara no sé si els aferrarem per dedins o per defora del vidre. Ens pots assegurar que duraran tot l'any?"
        },
        "prompt": {
          "es": "Explica qué condiciones hay que comprobar; evita garantizar una durabilidad no contrastada.",
          "ca": "Explica quines condicions s'han de comprovar; evita garantir una durada no contrastada."
        }
      }
    ]
  },
  {
    "id": "a03-recollida-cafeteria",
    "channel": "phone",
    "client": "joan",
    "order": "A-4109",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 1,
    "tags": [
      "entregas",
      "horarios",
      "verificación"
    ],
    "title": {
      "es": "Recogida de cartas terminadas",
      "ca": "Recollida de cartes acabades"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días, llamo de Forn Estel. Encargamos 250 cartas plastificadas y tengo que pasar a recogerlas. ¿Están listas?",
          "ca": "Bon dia, telefon de Forn Estel. Vàrem encarregar 250 cartes plastificades i les he de passar a recollir. Ja estan enllestides?"
        },
        "prompt": {
          "es": "Consulta el pedido y concreta las condiciones de recogida que constan en la ficha.",
          "ca": "Consulta la comanda i concreta les condicions de recollida que consten a la fitxa."
        }
      },
      {
        "incoming": {
          "es": "Estupendo. Llegaré a las once y media porque después tengo que abrir el local. ¿Podemos hacerlo así?",
          "ca": "Perfecte. Arribaré a les onze i mitja perquè després he d'obrir el local. Ho podem fer així?"
        },
        "prompt": {
          "es": "Comprueba el horario realmente disponible sin prometer una entrega anterior.",
          "ca": "Comprova l'horari realment disponible sense prometre un lliurament anterior."
        }
      }
    ]
  },
  {
    "id": "a04-xarxes-papers",
    "channel": "social",
    "client": "nora",
    "order": "A-4104",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA2",
    "difficulty": 1,
    "tags": [
      "redes",
      "asesoramiento",
      "tono"
    ],
    "title": {
      "es": "Pregunta pública sobre papeles",
      "ca": "Pregunta pública sobre papers"
    },
    "post": "post-tipografia.svg",
    "steps": [
      {
        "incoming": {
          "es": "¡Qué bonitas vuestras tarjetas! ¿Hacéis también marcapáginas? ¿Qué papel queda más rígido y agradable al tacto para una librería?",
          "ca": "Quines targetes més guapes! Feis també punts de llibre? Quin paper queda més rígid i agradable al tacte per a una llibreria?"
        },
        "prompt": {
          "es": "Responde públicamente con orientación general y ofrece concretar especificaciones por privado si fuera necesario.",
          "ca": "Respon públicament amb orientació general i ofereix concretar les especificacions en privat si fa falta."
        }
      }
    ]
  },
  {
    "id": "a05-pressupost-llibreria",
    "channel": "email",
    "client": "nora",
    "order": "A-4104",
    "arrival": 0,
    "kind": "email",
    "ra": "RA2",
    "difficulty": 1,
    "tags": [
      "presupuestos",
      "requisitos",
      "plazos"
    ],
    "title": {
      "es": "Solicitud de presupuesto incompleta",
      "ca": "Sol·licitud de pressupost incompleta"
    },
    "subject": {
      "es": "Presupuesto para tarjetas y marcapáginas",
      "ca": "Pressupost per a targetes i punts de llibre"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenas tardes. Necesitaría tarjetas de visita para la librería y quizá unos marcapáginas a juego. ¿Podéis enviarme presupuesto cuanto antes?",
          "ca": "Bon horabaixa. Necessitaria targetes de visita per a la llibreria i potser uns punts de llibre a joc. Em podeu enviar pressupost com més aviat millor?"
        },
        "prompt": {
          "es": "Solicita los datos imprescindibles para preparar un presupuesto realista, sin inventar un importe.",
          "ca": "Demana les dades imprescindibles per preparar un pressupost realista, sense inventar cap import."
        }
      },
      {
        "incoming": {
          "es": "No tengo aún el diseño definitivo. ¿Puedo reservar igualmente un día de impresión para esta semana?",
          "ca": "Encara no tenc el disseny definitiu. Puc reservar igualment un dia d'impressió per a aquesta setmana?"
        },
        "prompt": {
          "es": "Explica qué pasos previos faltan y evita garantizar un hueco de producción no confirmado.",
          "ca": "Explica quines passes prèvies falten i evita garantir un espai de producció no confirmat."
        }
      }
    ]
  },
  {
    "id": "a06-comparacio-tiratges",
    "channel": "messages",
    "client": "mar",
    "order": "A-4103",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "presupuestos",
      "preimpresión",
      "cantidades"
    ],
    "title": {
      "es": "Comparación de dos tiradas",
      "ca": "Comparació de dos tiratges"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Mar de Ona Oberta. El encargo actual es de 1.200 folletos, pero antes de decidirnos del todo querríamos comparar el coste con solo 600. ¿Bastaría con dividir el presupuesto por dos?",
          "ca": "Hola, som na Mar d'Ona Oberta. L'encàrrec actual és de 1.200 fullets, però abans de decidir-nos voldríem comparar el cost amb només 600. Bastaria dividir el pressupost per dos?"
        },
        "prompt": {
          "es": "Explica de manera sencilla por qué el precio unitario no siempre es proporcional; no inventes cifras.",
          "ca": "Explica de manera senzilla per què el preu unitari no sempre és proporcional; no inventis xifres."
        }
      },
      {
        "incoming": {
          "es": "Entendido. Si reducimos a 600, ¿podemos mandar a imprimir ya el archivo que tenéis?",
          "ca": "Entesos. Si reduïm a 600, podem enviar a imprimir ara mateix l'arxiu que teniu?"
        },
        "prompt": {
          "es": "Consulta el estado de preimpresión y explica qué impide confirmar la impresión.",
          "ca": "Consulta l'estat de preimpressió i explica què impedeix confirmar la impressió."
        }
      }
    ]
  },
  {
    "id": "a07-urgencia-cartells",
    "channel": "phone",
    "client": "lia",
    "order": "A-4101",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "plazos",
      "urgencia",
      "comunicación"
    ],
    "title": {
      "es": "Encargo para mañana",
      "ca": "Encàrrec per a demà"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Soy Lia del Far Blau. Acabamos de enterarnos de que necesitamos los 250 carteles para mañana por la tarde. ¿Podéis asegurar que estarán?",
          "ca": "Hola! Som na Lia del Far Blau. Acabam de saber que necessitam els 250 cartells per demà horabaixa. Ens podeu assegurar que hi seran?"
        },
        "prompt": {
          "es": "Verifica el estado del pedido y comunica los límites de la información disponible.",
          "ca": "Verifica l'estat de la comanda i comunica els límits de la informació disponible."
        }
      },
      {
        "incoming": {
          "es": "Nos urge mucho. ¿Podemos anunciar ya a todo el equipo que los recogeremos mañana?",
          "ca": "Ens corre molta pressa. Podem anunciar ja a tot l'equip que els recollirem demà?"
        },
        "prompt": {
          "es": "Ofrece un siguiente paso concreto sin comprometer un plazo todavía no autorizado.",
          "ca": "Ofereix una passa següent concreta sense comprometre un termini encara no autoritzat."
        }
      }
    ]
  },
  {
    "id": "a08-afirmacions-ambientals",
    "channel": "social",
    "client": "aina",
    "order": "A-4106",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA4",
    "difficulty": 2,
    "tags": [
      "redes",
      "privacidad",
      "afirmaciones",
      "verificación"
    ],
    "title": {
      "es": "¿Etiquetas totalmente ecológicas?",
      "ca": "Etiquetes completament ecològiques?"
    },
    "post": "post-eco.svg",
    "steps": [
      {
        "incoming": {
          "es": "Hola, hemos visto que imprimís etiquetas para productos artesanos. ¿Podemos poner en las nuestras «100 % ecológico» y anunciarlo ya en Instagram?",
          "ca": "Hola, hem vist que imprimiu etiquetes per a productes artesans. Podem posar a les nostres «100 % ecològic» i anunciar-ho ara mateix a Instagram?"
        },
        "prompt": {
          "es": "Responde públicamente sin avalar una afirmación ambiental que no está acreditada; propone una revisión responsable.",
          "ca": "Respon públicament sense avalar una afirmació ambiental que no està acreditada; proposa una revisió responsable."
        }
      }
    ]
  },
  {
    "id": "a09-sagnat-triptic",
    "channel": "email",
    "client": "ot",
    "order": "A-4107",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "preimpresión",
      "archivos",
      "sangrado"
    ],
    "title": {
      "es": "PDF del tríptico sin sangrado",
      "ca": "PDF del tríptic sense sagnat"
    },
    "subject": {
      "es": "Revisión del PDF v2 de los trípticos",
      "ca": "Revisió del PDF v2 dels tríptics"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Hemos enviado la versión 2 del tríptico del Museu del Vent. ¿Podéis confirmarnos que ya está listo para imprimir? La inauguración se acerca.",
          "ca": "Bon dia. Hem enviat la versió 2 del tríptic del Museu del Vent. Ens podeu confirmar que ja és a punt per imprimir? La inauguració s'acosta."
        },
        "prompt": {
          "es": "Consulta el archivo recibido y explica el problema de preimpresión con claridad.",
          "ca": "Consulta l'arxiu rebut i explica el problema de preimpressió amb claredat."
        }
      },
      {
        "incoming": {
          "es": "Si os damos permiso para recortarlo un poco, ¿garantizáis que no se perderá ningún texto del tríptico?",
          "ca": "Si us donam permís per retallar-lo una mica, garantiu que no es perdrà cap text del tríptic?"
        },
        "prompt": {
          "es": "Aclara qué comprobaciones o nuevas pruebas serían necesarias antes de garantizar el resultado.",
          "ca": "Aclareix quines comprovacions o proves noves caldrien abans de garantir el resultat."
        }
      }
    ]
  },
  {
    "id": "a10-resolucio-fotografia",
    "channel": "messages",
    "client": "mar",
    "order": "A-4103",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "preimpresión",
      "archivos",
      "resolución"
    ],
    "title": {
      "es": "Imagen de portada sin resolución",
      "ca": "Imatge de portada sense resolució"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Os mandé el PDF de los folletos para Ona Oberta. En mi pantalla se ve perfecto. ¿Por qué me decís que la foto de portada no sirve para imprimir?",
          "ca": "Hola! Us vaig enviar el PDF dels fullets d'Ona Oberta. A la pantalla es veu perfecte. Per què em deis que la fotografia de portada no serveix per imprimir?"
        },
        "prompt": {
          "es": "Consulta el documento recibido y explica la diferencia entre pantalla e impresión sin tecnicismos innecesarios.",
          "ca": "Consulta el document rebut i explica la diferència entre pantalla i impressió sense tecnicismes innecessaris."
        }
      },
      {
        "incoming": {
          "es": "La foto es la única que tenemos. ¿Podríais imprimir sin avisarnos y confiar en que quedará bien?",
          "ca": "La fotografia és l'única que tenim. Podríeu imprimir sense avisar-nos i confiar que quedarà bé?"
        },
        "prompt": {
          "es": "Explica opciones y necesidad de validación explícita, sin prometer una calidad no comprobada.",
          "ca": "Explica opcions i necessitat de validació explícita, sense prometre una qualitat no comprovada."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-a-asesoramiento',version:1,cases});
})();
