/* AtC/OS · Colección C · Coordinación, opciones, posventa y relación con clientes (19–27). */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "c19-traspàs-incidencia",
    "channel": "email",
    "client": "silviaC",
    "order": "C-4307",
    "arrival": 0,
    "kind": "email",
    "ra": "RA4",
    "criteria": [
      "RA4.d",
      "RA4.f"
    ],
    "difficulty": 3,
    "tags": [
      "reclamaciones",
      "coordinación-interna",
      "trazabilidad"
    ],
    "objective": {
      "es": "Comunicar internamente hechos, objeciones y pruebas sin adjudicar culpas ni propagar datos innecesarios.",
      "ca": "Comunicar internament fets, objeccions i proves sense atribuir culpes ni difondre dades innecessàries."
    },
    "evidence": [
      "consultFile",
      "consultProduction",
      "logIncident"
    ],
    "title": {
      "es": "Trasladar la incidencia al equipo técnico",
      "ca": "Traslladar la incidència a l'equip tècnic"
    },
    "subject": {
      "es": "Trasladar la incidencia al equipo técnico",
      "ca": "Traslladar la incidència a l'equip tècnic"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Hablo por las 220 carpetas de Hostal Puig Blau. La que tiene una arruga está apartada y queríamos que el equipo de acabados pudiera revisarla. ¿Qué información se le trasladará para que sepa exactamente qué investigar?",
          "ca": "Bon dia. Telefon per les 220 carpetes de l'Hostal Puig Blau. La que té una arruga està separada i voldríem que l'equip d'acabats la pogués revisar. Quina informació li traslladareu perquè sàpiga exactament què ha d'investigar?"
        },
        "prompt": {
          "es": "Ordena datos verificables, la observación de la clienta y los pasos pendientes; registra la incidencia.",
          "ca": "Ordena les dades verificables, l'observació de la clienta i les passes pendents; registra la incidència."
        }
      },
      {
        "incoming": {
          "es": "Agradeceremos que nos informéis cuando tengáis una conclusión. ¿Cómo distinguimos lo que ya ha comprobado el equipo de lo que todavía hay que determinar?",
          "ca": "Us agrairem que ens informeu quan tengueu una conclusió. Com distingim allò que l'equip ja ha comprovat del que encara s'ha de determinar?"
        },
        "prompt": {
          "es": "Propón un seguimiento transparente, sin inventar una resolución o compensación.",
          "ca": "Proposa un seguiment transparent, sense inventar cap resolució ni compensació."
        }
      }
    ]
  },
  {
    "id": "c20-resum-escrit",
    "channel": "phone",
    "client": "rogerC",
    "order": "C-4315",
    "arrival": 0,
    "kind": "call",
    "ra": "RA1",
    "criteria": [
      "RA1.b",
      "RA1.d",
      "RA1.i"
    ],
    "difficulty": 2,
    "tags": [
      "accesibilidad-comunicativa",
      "escucha",
      "síntesis"
    ],
    "objective": {
      "es": "Adaptar el canal al cliente, comprobar comprensión y ofrecer un resumen claro y estructurado.",
      "ca": "Adaptar el canal al client, comprovar la comprensió i oferir un resum clar i estructurat."
    },
    "evidence": [
      "consultFile",
      "viewClient"
    ],
    "title": {
      "es": "Una llamada que necesita resumen por escrito",
      "ca": "Una telefonada que necessita un resum per escrit"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenas tardes. Soy Roger, del Museu de la Llum. Me cuesta entender todas las especificaciones por teléfono si vamos deprisa. ¿Podrías explicarme lo principal del plano y después resumírmelo por escrito para revisarlo con el equipo?",
          "ca": "Bon horabaixa. Som en Roger, del Museu de la Llum. Em costa entendre totes les especificacions per telèfon si anam de pressa. Em podries explicar el més important del plànol i després resumir-m'ho per escrit per revisar-ho amb l'equip?"
        },
        "prompt": {
          "es": "Habla con claridad, pregunta qué medio le resulta mejor y resume los pasos que realmente constan.",
          "ca": "Parla amb claredat, demana quin mitjà li va millor i resumeix les passes que realment consten."
        }
      },
      {
        "incoming": {
          "es": "Gracias. En nuestro informe hay dos asuntos: algunas personas se pierden con el orden del recorrido y todavía no tenemos arte final nuevo. ¿Cómo lo separarías para no confundirlos?",
          "ca": "Gràcies. Al nostre informe hi ha dos assumptes: algunes persones es perden amb l'ordre del recorregut i encara no tenim art final nou. Com ho separaries per no confondre'ls?"
        },
        "prompt": {
          "es": "Reformula las dos necesidades y explica las comprobaciones necesarias sin atribuirles un resultado aún no confirmado.",
          "ca": "Reformula les dues necessitats i explica les comprovacions necessàries sense atribuir-los un resultat encara no confirmat."
        }
      }
    ]
  },
  {
    "id": "c21-canvi-interlocutor",
    "channel": "messages",
    "client": "juliaC",
    "order": "C-4304",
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
      "continuidad",
      "coordinación",
      "escucha"
    ],
    "objective": {
      "es": "Recuperar los hechos documentados sin obligar al cliente a repetir su historia.",
      "ca": "Recuperar els fets documentats sense obligar el client a repetir la seva història."
    },
    "evidence": [
      "consultOrder",
      "viewClient"
    ],
    "title": {
      "es": "Retomar una conversación que llevaba un compañero",
      "ca": "Reprendre una conversa que duia un company"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Júlia, de Ona Viva. Ayer hablé con otra persona de vuestra oficina por las 650 invitaciones. Me dijo que había dos tipos de papel. ¿Tengo que volver a explicarlo todo ahora que me atiendes tú?",
          "ca": "Hola, som na Júlia, d'Ona Viva. Ahir vaig parlar amb una altra persona de la vostra oficina per les 650 invitacions. Em va dir que hi havia dos tipus de paper. Ho he de tornar a explicar tot ara que m'atens tu?"
        },
        "prompt": {
          "es": "Consulta el expediente, resume lo que sí consta y pide solo la información que falta.",
          "ca": "Consulta l'expedient, resumeix allò que consta i demana només la informació que manca."
        }
      },
      {
        "incoming": {
          "es": "Es justo lo que quería. Necesito consultarlo con la asociación antes de elegir. ¿Podéis dejar clara en el expediente la decisión que sigue pendiente?",
          "ca": "És just el que volia. Ho he de consultar amb l'associació abans de triar. Podeu deixar clar a l'expedient quina decisió encara està pendent?"
        },
        "prompt": {
          "es": "Confirma que no hay elección aprobada y redacta un siguiente paso concreto sin inventar un cambio de pedido.",
          "ca": "Confirma que no hi ha cap elecció aprovada i redacta una passa següent concreta sense inventar un canvi de comanda."
        }
      }
    ]
  },
  {
    "id": "c22-eleccio-material",
    "channel": "email",
    "client": "aminC",
    "order": "C-4303",
    "arrival": 0,
    "kind": "email",
    "ra": "RA2",
    "criteria": [
      "RA2.d",
      "RA2.f",
      "RA2.h"
    ],
    "difficulty": 2,
    "tags": [
      "venta",
      "materiales",
      "información-veraz"
    ],
    "objective": {
      "es": "Separar datos comprobados de marketing y solicitar una decisión verificable.",
      "ca": "Separar dades comprovades de màrqueting i demanar una decisió verificable."
    },
    "evidence": [
      "consultFile",
      "catalog"
    ],
    "title": {
      "es": "Elegir el material de una etiqueta responsable",
      "ca": "Escollir el material d'una etiqueta responsable"
    },
    "subject": {
      "es": "Elegir el material de una etiqueta responsable",
      "ca": "Escollir el material d'una etiqueta responsable"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Para las 1.200 etiquetas de Cooperativa Baladre nos habéis planteado papel reciclado y soporte plástico. Vendemos productos artesanos y querríamos presentar la opción más respetuosa con el entorno. ¿Podemos anunciar que las dos son biodegradables?",
          "ca": "Bon dia. Per a les 1.200 etiquetes de Cooperativa Baladre ens heu plantejat paper reciclat i suport plàstic. Venem productes artesans i voldríem presentar l'opció més respectuosa amb l'entorn. Podem anunciar que totes dues són biodegradables?"
        },
        "prompt": {
          "es": "Consulta la ficha y aclara qué afirmaciones no están justificadas; compara los usos de ambas opciones.",
          "ca": "Consulta la fitxa i aclareix quines afirmacions no estan justificades; compara els usos de totes dues opcions."
        }
      },
      {
        "incoming": {
          "es": "De acuerdo. Queremos elegir conscientemente, sin frases engañosas. ¿Qué debéis recibir de nosotros para cerrar el pedido?",
          "ca": "D'acord. Volem triar amb criteri, sense frases enganyoses. Què heu de rebre de nosaltres per tancar la comanda?"
        },
        "prompt": {
          "es": "Solicita elección expresa, condiciones de uso y aprobación del texto definitivo.",
          "ca": "Demana una elecció expressa, condicions d'ús i aprovació del text definitiu."
        }
      }
    ]
  },
  {
    "id": "c23-serveis-estudi",
    "channel": "social",
    "client": "felipC",
    "order": "C-4302",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "criteria": [
      "RA1.f",
      "RA1.i"
    ],
    "difficulty": 1,
    "tags": [
      "atención-inicial",
      "servicios",
      "redes"
    ],
    "objective": {
      "es": "Responder una consulta pública sencilla sin confundir servicios con publicidad invasiva.",
      "ca": "Respondre una consulta pública senzilla sense confondre serveis amb publicitat invasiva."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "¿Qué trabajos puede encargar un estudio?",
      "ca": "Quines feines pot encarregar un estudi?"
    },
    "post": "post-tipografia.svg",
    "steps": [
      {
        "incoming": {
          "es": "Somos un estudio de diseño pequeño y buscamos imprentas colaboradoras. ¿Qué tipo de trabajos imprimís o manipuláis normalmente? Lo preguntamos por aquí para que nos orientéis.",
          "ca": "Som un estudi de disseny petit i cercam impremtes col·laboradores. Quin tipus de feines imprimau o manipulau habitualment? Ho demanam per aquí perquè ens orienteu."
        },
        "prompt": {
          "es": "Responde de forma clara a la consulta, con ejemplos apropiados de servicios gráficos y posibilidad de ampliar datos por un canal adecuado.",
          "ca": "Respon clarament la consulta, amb exemples adequats de serveis gràfics i possibilitat d'ampliar dades per un canal adequat."
        }
      }
    ]
  },
  {
    "id": "c24-dues-llengues-un-programa",
    "channel": "social",
    "client": "emmaC",
    "order": "C-4314",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA2",
    "criteria": [
      "RA2.e",
      "RA2.f",
      "RA2.g"
    ],
    "difficulty": 2,
    "tags": [
      "bilingüismo",
      "asesoramiento",
      "legibilidad"
    ],
    "objective": {
      "es": "Aconsejar cómo presentar dos versiones lingüísticas y qué validar antes de imprimir.",
      "ca": "Aconsellar com presentar dues versions lingüístiques i què validar abans d'imprimir."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "Un programa de teatro en dos idiomas",
      "ca": "Un programa de teatre en dues llengües"
    },
    "post": "post-event.svg",
    "steps": [
      {
        "incoming": {
          "es": "Para una obra de teatro queremos programas en catalán y castellano. ¿Es mejor imprimir dos versiones o poner ambos idiomas en un único folleto? Tenemos bastante texto.",
          "ca": "Per a una obra de teatre volem programes en català i castellà. Val més imprimir dues versions o posar totes dues llengües en un sol fullet? Tenim bastant de text."
        },
        "prompt": {
          "es": "Ofrece dos alternativas razonables teniendo en cuenta legibilidad, tirada y revisión de contenido; no presupongas una elección ya aprobada.",
          "ca": "Ofereix dues alternatives raonables tenint en compte llegibilitat, tiratge i revisió del contingut; no pressuposis una elecció ja aprovada."
        }
      }
    ]
  },
  {
    "id": "c25-albara-abans-signar",
    "channel": "email",
    "client": "tereC",
    "order": "C-4306",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "criteria": [
      "RA3.a",
      "RA3.c",
      "RA3.d"
    ],
    "difficulty": 3,
    "tags": [
      "albarán",
      "entrega",
      "control"
    ],
    "objective": {
      "es": "Explicar documentos de entrega y verificación previa a una conformidad.",
      "ca": "Explicar documents de lliurament i verificació abans d'una conformitat."
    },
    "evidence": [
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "No firmar una entrega antes de comprobarla",
      "ca": "No signar un lliurament abans de comprovar-lo"
    },
    "subject": {
      "es": "No firmar una entrega antes de comprobarla",
      "ca": "No signar un lliurament abans de comprovar-lo"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. El transportista pasará a por nuestros 950 programas y nos han avisado de un error en la etiqueta de una caja. ¿Podéis explicar qué se debe revisar antes de entregar y firmar el albarán?",
          "ca": "Bon dia. El transportista passarà a cercar els nostres 950 programes i ens han avisat d'una errada a l'etiqueta d'una capsa. Podeu explicar què s'ha de revisar abans de lliurar i signar l'albarà?"
        },
        "prompt": {
          "es": "Verifica el total y los bultos; diferencia preparación, entrega al transportista y recepción por el destinatario.",
          "ca": "Verifica el total i els paquets; distingeix preparació, lliurament al transportista i recepció pel destinatari."
        }
      },
      {
        "incoming": {
          "es": "Si la cuarta caja lleva 200 ejemplares, ¿qué debería indicar el documento para no crear otra discrepancia durante el transporte?",
          "ca": "Si la quarta capsa du 200 exemplars, què hauria d'indicar el document per no crear una altra discrepància durant el transport?"
        },
        "prompt": {
          "es": "Concreta datos de bultos y unidades sin afirmar que la expedición ya se ha efectuado.",
          "ca": "Concreta dades de paquets i unitats sense afirmar que l'expedició ja s'ha fet."
        }
      }
    ]
  },
  {
    "id": "c26-llum-color-posvenda",
    "channel": "messages",
    "client": "mireiaC",
    "order": "C-4309",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA3",
    "criteria": [
      "RA3.f",
      "RA3.g"
    ],
    "difficulty": 2,
    "tags": [
      "posventa",
      "color",
      "fidelización"
    ],
    "objective": {
      "es": "Explicar una diferencia de percepción y mantener una buena relación posventa.",
      "ca": "Explicar una diferència de percepció i mantenir una bona relació postvenda."
    },
    "evidence": [
      "consultFile",
      "consultOrder"
    ],
    "title": {
      "es": "El color cambia bajo otra iluminación",
      "ca": "El color canvia amb una altra il·luminació"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola. Las láminas de Galeria Claror se ven muy distintas bajo los focos cálidos del montaje y en la prueba de impresión nos gustaban bajo luz blanca. ¿Puede ser un fallo de la impresión?",
          "ca": "Hola. Les làmines de Galeria Claror es veuen molt diferents sota els focus càlids del muntatge i a la prova d'impressió ens agradaven amb llum blanca. Pot ser una errada d'impressió?"
        },
        "prompt": {
          "es": "Consulta la prueba y explica de forma comprensible cómo afecta la iluminación a la percepción del color.",
          "ca": "Consulta la prova i explica de manera entenedora com afecta la il·luminació a la percepció del color."
        }
      },
      {
        "incoming": {
          "es": "Gracias por aclararlo. ¿Qué podemos comprobar en la sala antes de decidir si pedimos una nueva tirada?",
          "ca": "Gràcies per aclarir-ho. Què podem comprovar a la sala abans de decidir si demanam un tiratge nou?"
        },
        "prompt": {
          "es": "Propón observaciones concretas sin inventar un defecto, un descuento o una obligación de reimpresión.",
          "ca": "Proposa observacions concretes sense inventar cap defecte, descompte o obligació de reimpressió."
        }
      }
    ]
  },
  {
    "id": "c27-clienta-pressupost",
    "channel": "phone",
    "client": "sofiaC",
    "order": "C-4313",
    "arrival": 0,
    "kind": "call",
    "ra": "RA1",
    "criteria": [
      "RA1.a",
      "RA1.b",
      "RA1.c"
    ],
    "difficulty": 1,
    "tags": [
      "objeciones",
      "necesidades",
      "venta-responsable"
    ],
    "objective": {
      "es": "Escuchar la prioridad económica y explorar necesidades antes de recomendar opciones.",
      "ca": "Escoltar la prioritat econòmica i explorar necessitats abans de recomanar opcions."
    },
    "evidence": [
      "consultOrder",
      "catalog"
    ],
    "title": {
      "es": "«Quiero lo más barato»",
      "ca": "«Vull el més barat»"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Sofia de Centre Jardí Obert. Quiero lo más barato para rotular 180 plantas; no quiero que me intenten vender materiales caros. ¿Qué me podéis ofrecer?",
          "ca": "Hola, som na Sofia de Centre Jardí Obert. Vull el més barat per retolar 180 plantes; no vull que m'intenteu vendre materials cars. Què em podeu oferir?"
        },
        "prompt": {
          "es": "Respeta el presupuesto como necesidad, pregunta por condiciones de exposición y evita juzgar su prioridad.",
          "ca": "Respecta el pressupost com a necessitat, demana per les condicions d'exposició i evita jutjar la seva prioritat."
        }
      },
      {
        "incoming": {
          "es": "Los carteles estarán en el exterior durante parte del invierno, pero quizá luego los guarde. ¿Qué convendría comparar para no pagar dos veces?",
          "ca": "Els cartells estaran a l'exterior durant part de l'hivern, però potser després els guardaré. Què convé comparar per no pagar dues vegades?"
        },
        "prompt": {
          "es": "Explica la elección según uso y durabilidad con lenguaje comercial claro, sin inventar precios.",
          "ca": "Explica l'elecció segons ús i durada amb llenguatge comercial clar, sense inventar preus."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-c-seguimiento',version:1,cases});
})();
