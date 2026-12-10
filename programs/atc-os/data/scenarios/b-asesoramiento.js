/* AtC/OS · Colección B · Paquete 1/3: asesoramiento creativo y relaciones profesionales. */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "b01-quadern-enquadernacio",
    "channel": "email",
    "client": "neus",
    "order": "B-4201",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "encuadernación",
      "paginación",
      "preimpresión"
    ],
    "objective": {
      "es": "Relacionar sistema de encuadernación, paginación y prueba editorial antes de fabricar.",
      "ca": "Relacionar sistema d'enquadernació, paginació i prova editorial abans de fabricar."
    },
    "evidence": [
      "consultOrder",
      "consultFile"
    ],
    "title": {
      "es": "Encuadernación de un cuaderno de 96 páginas",
      "ca": "Enquadernació d'un quadern de 96 pàgines"
    },
    "subject": {
      "es": "Encuadernación de un cuaderno de 96 páginas",
      "ca": "Enquadernació d'un quadern de 96 pàgines"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Estamos preparando 120 cuadernos A5 para Edicions Cala Nova. Queríamos que se abrieran bien para leer, pero no sabemos si sirve graparlos como un folleto. El archivo que enviamos tiene 94 páginas y el proyecto aprobado inicialmente hablaba de 96. ¿Por dónde empezamos?",
          "ca": "Bon dia. Preparam 120 quaderns A5 per a Edicions Cala Nova. Voldríem que s'obrissin bé per llegir, però no sabem si convé grapar-los com un fullet. L'arxiu que enviàrem té 94 pàgines i el projecte inicial en preveia 96. Per on començam?"
        },
        "prompt": {
          "es": "Revisa el expediente: explica la encuadernación prevista y por qué antes debe cerrarse la paginación.",
          "ca": "Revisa l'expedient: explica l'enquadernació prevista i per què abans s'ha de tancar la paginació."
        }
      },
      {
        "incoming": {
          "es": "Tenemos dos páginas más, pero una es de agradecimientos y otra irá en blanco. ¿Podemos ponerlas en cualquier sitio y dar por buena la maqueta?",
          "ca": "Tenim dues pàgines més, però una és d'agraïments i l'altra anirà en blanc. Les podem posar a qualsevol lloc i donar per bona la maqueta?"
        },
        "prompt": {
          "es": "Explica la necesidad de revisar el orden, la imposición y la prueba final sin fingir que los archivos ya se han corregido.",
          "ca": "Explica la necessitat de revisar l'ordre, la imposició i la prova final sense fingir que els arxius ja s'han corregit."
        }
      }
    ]
  },
  {
    "id": "b02-qr-llegibilitat",
    "channel": "messages",
    "client": "berta",
    "order": "B-4202",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "QR",
      "legibilidad",
      "pruebas"
    ],
    "objective": {
      "es": "Priorizar legibilidad del código sobre la estética aislada y planificar prueba real.",
      "ca": "Prioritzar la llegibilitat del codi sobre l'estètica aïllada i planificar una prova real."
    },
    "evidence": [
      "consultFile",
      "catalog"
    ],
    "title": {
      "es": "Un QR atractivo que quizá no se puede leer",
      "ca": "Un QR vistós que potser no es pot llegir"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Tenemos 240 etiquetas para unas piezas de cerámica. El QR pequeñito sobre fondo oscuro queda precioso, pero una compañera no consiguió leerlo con su móvil. ¿Podemos imprimirlo así igualmente?",
          "ca": "Hola! Tenim 240 etiquetes per a unes peces de ceràmica. El QR petit damunt fons fosc queda preciós, però una companya no el va poder llegir amb el mòbil. El podem imprimir així igualment?"
        },
        "prompt": {
          "es": "Consulta la muestra y explica qué se debe probar antes de validar tamaño, contraste y lectura del código.",
          "ca": "Consulta la mostra i explica què s'ha de provar abans de validar mida, contrast i lectura del codi."
        }
      },
      {
        "incoming": {
          "es": "Si hacemos el QR más grande, tendremos que mover el nombre de la colección. ¿Podéis proponernos una prueba sin cambiar a ciegas todo el diseño?",
          "ca": "Si feim el QR més gros, haurem de moure el nom de la col·lecció. Ens podeu proposar una prova sense canviar a cegues tot el disseny?"
        },
        "prompt": {
          "es": "Propón una revisión concreta de la composición y un método de comprobación sobre la muestra impresa.",
          "ca": "Proposa una revisió concreta de la composició i un mètode de comprovació damunt la mostra impresa."
        }
      }
    ]
  },
  {
    "id": "b03-tintes-metalitzades",
    "channel": "phone",
    "client": "guillem",
    "order": "B-4203",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "tintas directas",
      "asesoramiento",
      "producción"
    ],
    "objective": {
      "es": "Diferenciar efecto visual y proceso técnico, y explicar el alcance real de un presupuesto.",
      "ca": "Diferenciar efecte visual i procés tècnic i explicar l'abast real d'un pressupost."
    },
    "evidence": [
      "consultOrder",
      "catalog"
    ],
    "title": {
      "es": "¿Es lo mismo dorado que tinta metálica?",
      "ca": "És el mateix daurat que tinta metàl·lica?"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Guillem de Taller Estampa. Para los 300 carteles A2 queríamos dos tintas planas, azul y magenta. El artista ahora pregunta si el título podría tener un oro metalizado de verdad. ¿Lo conseguiríamos mezclando esas dos tintas?",
          "ca": "Hola, som en Guillem de Taller Estampa. Per als 300 cartells A2 volíem dues tintes planes, blau i magenta. Ara l'artista demana si el títol podria tenir un daurat metal·litzat de veres. Ho aconseguiríem mesclant aquestes dues tintes?"
        },
        "prompt": {
          "es": "Distingue tinta metalizada real de la apariencia de un color impreso y consulta las tintas pactadas.",
          "ca": "Distingeix tinta metal·litzada real de l'aparença d'un color imprès i consulta les tintes pactades."
        }
      },
      {
        "incoming": {
          "es": "Si la opción metálica necesita un proceso extra, ¿qué información deberíamos decidir antes de que nos prepareis una propuesta revisada?",
          "ca": "Si l'opció metàl·lica necessita un procés extra, quina informació hauríem de decidir abans que ens prepareu una proposta revisada?"
        },
        "prompt": {
          "es": "Indica qué detalles deben confirmarse, evitando atribuir al taller una técnica o precio no aprobados.",
          "ca": "Indica quins detalls s'han de confirmar, sense atribuir al taller una tècnica ni un preu no aprovats."
        }
      }
    ]
  },
  {
    "id": "b04-mapes-llegibles",
    "channel": "social",
    "client": "rosa",
    "order": "B-4204",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "difficulty": 1,
    "tags": [
      "accesibilidad",
      "redes",
      "asesoramiento"
    ],
    "objective": {
      "es": "Comunicar beneficios de accesibilidad con lenguaje sencillo y positivo.",
      "ca": "Comunicar beneficis de l'accessibilitat amb llenguatge senzill i positiu."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "Diseño que puedan leer más visitantes",
      "ca": "Disseny que puguin llegir més visitants"
    },
    "post": "post-acces.svg",
    "steps": [
      {
        "incoming": {
          "es": "Nos gusta vuestro trabajo con guías de museos. Estamos pensando en ampliar la letra de nuestros planos para que la información pueda leerse con más comodidad. ¿Es buena idea aunque el plano tenga que ocupar más espacio?",
          "ca": "Ens agrada la vostra feina amb guies de museus. Pensam a ampliar la lletra dels nostres plànols perquè la informació es pugui llegir més còmodament. És bona idea encara que el plànol hagi d'ocupar més espai?"
        },
        "prompt": {
          "es": "Responde en el espacio público con cercanía y consejos generales sobre legibilidad, sin revelar detalles del encargo.",
          "ca": "Respon a l'espai públic amb proximitat i consells generals sobre llegibilitat, sense revelar detalls de la comanda."
        }
      }
    ]
  },
  {
    "id": "b05-carto-clivellat",
    "channel": "email",
    "client": "biel",
    "order": "B-4205",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 3,
    "tags": [
      "acabados",
      "materiales",
      "plegado"
    ],
    "objective": {
      "es": "Investigar defectos de plegado con datos del prototipo y proponer pruebas de solución.",
      "ca": "Investigar defectes de plegatge amb dades del prototip i proposar proves de solució."
    },
    "evidence": [
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "Carpetas que se agrietan al plegar",
      "ca": "Carpetes que es clivellen en plegar"
    },
    "subject": {
      "es": "Carpetas que se agrietan al plegar",
      "ca": "Carpetes que es clivellen en plegar"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenas tardes. La maqueta de nuestras carpetas de presentación se abre por el pliegue y se ve una línea blanca en el cartón kraft. ¿Es un defecto de impresión o estamos doblándolas mal? Necesitamos 180 y nos importa que el acabado quede limpio.",
          "ca": "Bon horabaixa. La maqueta de les nostres carpetes de presentació s'obre pel plec i es veu una línia blanca al cartó kraft. És un defecte d'impressió o les doblegam malament? En necessitam 180 i volem que l'acabat quedi net."
        },
        "prompt": {
          "es": "Consulta el ensayo de plegado y distingue posibles causas de materiales/hendido de una conclusión precipitada.",
          "ca": "Consulta l'assaig de plegatge i distingeix possibles causes de materials/fes d'una conclusió precipitada."
        }
      },
      {
        "incoming": {
          "es": "Si bajamos de 350 a 250 gramos de cartón, ¿podemos saltarnos la nueva maqueta y fabricar directamente?",
          "ca": "Si passam de cartó de 350 a 250 grams, ens podem botar la maqueta nova i fabricar directament?"
        },
        "prompt": {
          "es": "Explica qué debe revisarse sobre resistencia y plegado antes de aceptar un cambio de soporte.",
          "ca": "Explica què s'ha de revisar sobre resistència i plegatge abans d'acceptar un canvi de suport."
        }
      }
    ]
  },
  {
    "id": "b06-errada-ortografica",
    "channel": "messages",
    "client": "salma",
    "order": "B-4206",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "redacción",
      "calidad",
      "prueba"
    ],
    "objective": {
      "es": "Comunicar una corrección lingüística de forma profesional y requerir prueba revisada.",
      "ca": "Comunicar una correcció lingüística professionalment i requerir una prova revisada."
    },
    "evidence": [
      "consultFile"
    ],
    "title": {
      "es": "Una errata en las felicitaciones",
      "ca": "Una errada a les felicitacions"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Acabo de mirar la prueba de las 300 postales y el saludo en catalán pone «Bons festes». Creo que no es correcto. ¿Podéis comprobarlo? Son para nuestros clientes y queremos que el mensaje esté cuidado.",
          "ca": "Hola! Acab de mirar la prova de les 300 postals i la salutació en català diu «Bons festes». Crec que no és correcte. Ho podeu comprovar? Són per als nostres clients i volem que el missatge estigui cuidat."
        },
        "prompt": {
          "es": "Comprueba el texto documentado y responde proponiendo una corrección y validación de la nueva prueba.",
          "ca": "Comprova el text documentat i respon proposant una correcció i validació de la prova nova."
        }
      },
      {
        "incoming": {
          "es": "Gracias por detectarlo. Tenemos además otras dos frases. ¿Es suficiente con cambiar una letra en el archivo y dar por terminada toda la revisión?",
          "ca": "Gràcies per detectar-ho. Tenim també altres dues frases. Basta canviar una lletra a l'arxiu i donar per acabada tota la revisió?"
        },
        "prompt": {
          "es": "Explica cómo revisar las tres variantes antes de autorizar su impresión.",
          "ca": "Explica com revisar les tres variants abans d'autoritzar-ne la impressió."
        }
      }
    ]
  },
  {
    "id": "b07-condicions-vals",
    "channel": "phone",
    "client": "xisca",
    "order": "B-4207",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "redacción",
      "presupuestos",
      "promociones"
    ],
    "objective": {
      "es": "Recoger correctamente los términos de una pieza promocional sin redactar condiciones comerciales no autorizadas.",
      "ca": "Recollir correctament les condicions d'una peça promocional sense redactar-ne de no autoritzades."
    },
    "evidence": [
      "consultOrder"
    ],
    "title": {
      "es": "Vales sin fecha de caducidad",
      "ca": "Vals sense data de caducitat"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Xisca, del Mercat de la Plaça. Estamos preparando 700 vales con numeración de tres cifras. Vi la muestra y me he dado cuenta de que no aparece hasta cuándo se pueden utilizar. ¿Lo añadís vosotros normalmente?",
          "ca": "Hola, som na Xisca, del Mercat de la Plaça. Preparam 700 vals amb numeració de tres xifres. He vist la mostra i m'he adonat que no diu fins quan es poden fer servir. Ho afegiu vosaltres normalment?"
        },
        "prompt": {
          "es": "Consulta el pedido y explica qué condiciones debe decidir el cliente antes de incorporarlas al diseño.",
          "ca": "Consulta la comanda i explica quines condicions ha de decidir el client abans d'incorporar-les al disseny."
        }
      },
      {
        "incoming": {
          "es": "Queremos poner un descuento distinto algunos días. ¿Bastaría con imprimir una frase genérica y decidir las condiciones después?",
          "ca": "Volem posar un descompte diferent alguns dies. Bastaria imprimir una frase genèrica i decidir les condicions més endavant?"
        },
        "prompt": {
          "es": "Ayuda a definir requisitos y evita sugerir condiciones confusas o inexistentes en una promoción impresa.",
          "ca": "Ajuda a definir requisits i evita suggerir condicions confuses o inexistents en una promoció impresa."
        }
      }
    ]
  },
  {
    "id": "b08-informacio-bilingue",
    "channel": "social",
    "client": "nil",
    "order": "B-4208",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "difficulty": 1,
    "tags": [
      "bilingüismo",
      "redes",
      "accesibilidad"
    ],
    "objective": {
      "es": "Explicar una buena práctica de comunicación bilingüe de manera inclusiva.",
      "ca": "Explicar una bona pràctica de comunicació bilingüe de manera inclusiva."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "Por qué imprimir información en dos idiomas",
      "ca": "Per què imprimir informació en dues llengües"
    },
    "post": "post-acces.svg",
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Queremos contar a nuestros seguidores que estamos preparando folletos en catalán y castellano. ¿Tenéis algún consejo para que ambas versiones se vean igual de cuidadas y nadie se pierda información?",
          "ca": "Hola! Volem contar als seguidors que preparam fullets en català i castellà. Teniu cap consell perquè les dues versions es vegin igual de ben cuidades i ningú no perdi informació?"
        },
        "prompt": {
          "es": "Redacta una respuesta pública constructiva sobre revisión de ambas lenguas, equilibrio visual y claridad.",
          "ca": "Redacta una resposta pública constructiva sobre revisió de les dues llengües, equilibri visual i claredat."
        }
      }
    ]
  },
  {
    "id": "b09-proteccio-envios",
    "channel": "email",
    "client": "gemma",
    "order": "B-4209",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 3,
    "tags": [
      "embalaje",
      "logística",
      "calidad"
    ],
    "objective": {
      "es": "Diferenciar función estética y protección de producto, y diseñar una prueba de validación.",
      "ca": "Diferenciar funció estètica i protecció del producte i dissenyar una prova de validació."
    },
    "evidence": [
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "Una funda bonita no basta para transportar vidrio",
      "ca": "Una funda guapa no basta per transportar vidre"
    },
    "subject": {
      "es": "Una funda bonita no basta para transportar vidrio",
      "ca": "Una funda guapa no basta per transportar vidre"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, somos Comerç Terral. La funda gráfica del tarro queda estupenda, pero en la prueba de transporte el recipiente se movió dentro de la caja. ¿No se suponía que la funda también serviría de protección?",
          "ca": "Hola, som Comerç Terral. La funda gràfica del pot queda molt bé, però a la prova de transport el recipient es va moure dins la capsa. No se suposava que la funda també serviria de protecció?"
        },
        "prompt": {
          "es": "Consulta el resultado del ensayo y distingue embalaje decorativo de protección para envío.",
          "ca": "Consulta el resultat de l'assaig i distingeix embalatge decoratiu de protecció per a l'enviament."
        }
      },
      {
        "incoming": {
          "es": "Ahora queremos enviar algunos paquetes por mensajería. ¿Cómo podemos comprobar una solución nueva sin tener que fabricar las 500 fundas para probarla?",
          "ca": "Ara volem enviar alguns paquets per missatgeria. Com podem comprovar una solució nova sense haver de fabricar les 500 fundes per provar-la?"
        },
        "prompt": {
          "es": "Propón una nueva muestra y prueba de transporte con criterios concretos, sin prometer resistencia no comprobada.",
          "ca": "Proposa una mostra nova i una prova de transport amb criteris concrets, sense prometre resistència no comprovada."
        }
      }
    ]
  },
  {
    "id": "b10-registre-riso",
    "channel": "messages",
    "client": "adil",
    "order": "B-4210",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "risografía",
      "registro",
      "diseño"
    ],
    "objective": {
      "es": "Explicar la variación de registro y proponer una mejora de diseño sin destruir el carácter visual.",
      "ca": "Explicar la variació de registre i proposar una millora de disseny sense destruir el caràcter visual."
    },
    "evidence": [
      "consultFile",
      "catalog"
    ],
    "title": {
      "es": "Dos tintas y un registro imperfecto",
      "ca": "Dues tintes i un registre imperfecte"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Estamos encantados con la prueba risográfica de Fira Cromàtica, pero las líneas cian y magenta se separan un poquito. En el informe pone un desplazamiento de unos 2 mm. ¿Eso es normal o está mal hecho?",
          "ca": "Hola! Estam encantats amb la prova risogràfica de Fira Cromàtica, però les línies cian i magenta se separen una mica. A l'informe diu un desplaçament d'uns 2 mm. És normal o està mal fet?"
        },
        "prompt": {
          "es": "Explica las características del registro risográfico y cómo afecta a una composición, sin descalificar la muestra.",
          "ca": "Explica les característiques del registre risogràfic i com afecta una composició, sense desqualificar la mostra."
        }
      },
      {
        "incoming": {
          "es": "Queremos mantener el efecto artesanal, pero tenemos una línea de texto muy fina. ¿Qué cambio de diseño nos ayudaría a conservarla legible?",
          "ca": "Volem mantenir l'efecte artesanal, però tenim una línia de text molt fina. Quin canvi de disseny ens ajudaria a mantenir-la llegible?"
        },
        "prompt": {
          "es": "Sugiere soluciones de composición y una nueva prueba para los detalles que requieren encaje preciso.",
          "ca": "Suggereix solucions de composició i una prova nova per als detalls que necessiten encaix precís."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-b-asesoramiento',version:1,cases});
})();
