/* AtC/OS · Colección B · Paquete 3/3: variación comercial, comunicación y saga inclusiva. */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "b21-control-vals",
    "channel": "email",
    "client": "xisca",
    "order": "B-4207",
    "arrival": 0,
    "kind": "email",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "numeración",
      "promociones",
      "gestión"
    ],
    "objective": {
      "es": "Diferenciar numeración de impresión y control operativo de canje, evitando datos innecesarios.",
      "ca": "Diferenciar numeració d'impressió i control operatiu de bescanvi i evitar dades innecessàries."
    },
    "evidence": [
      "consultOrder",
      "catalog"
    ],
    "title": {
      "es": "¿Cómo se controlarán los vales numerados?",
      "ca": "Com es controlaran els vals numerats?"
    },
    "subject": {
      "es": "¿Cómo se controlarán los vales numerados?",
      "ca": "Com es controlaran els vals numerats?"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Estamos preparando 700 vales con números del 001 al 700 para el Mercat de la Plaça. Nos gustaría que cada código se pudiera utilizar solo una vez, pero no sabemos si basta con imprimirlo y apuntarlo en la tienda. ¿Qué nos recomendáis?",
          "ca": "Bon dia. Preparam 700 vals amb números de l'001 al 700 per al Mercat de la Plaça. Voldríem que cada codi es pogués fer servir només una vegada, però no sabem si basta imprimir-lo i apuntar-lo a la botiga. Què ens recomanau?"
        },
        "prompt": {
          "es": "Distingue control de numeración impresa de seguimiento de canjes, sin afirmar que AtC/OS o el taller disponga de un sistema automático.",
          "ca": "Distingeix control de numeració impresa de seguiment de bescanvis, sense afirmar que AtC/OS o el taller disposi d'un sistema automàtic."
        }
      },
      {
        "incoming": {
          "es": "Además, ¿es necesario imprimir el nombre de quien comprará en cada vale, o podemos controlar los códigos sin poner datos personales?",
          "ca": "A més, cal imprimir el nom de qui comprarà a cada val, o podem controlar els codis sense posar dades personals?"
        },
        "prompt": {
          "es": "Propón una práctica razonable de minimización de datos y solicita la definición de condiciones del comercio.",
          "ca": "Proposa una pràctica raonable de minimització de dades i demana que el comerç defineixi les condicions."
        }
      }
    ]
  },
  {
    "id": "b22-repartiment-postals",
    "channel": "messages",
    "client": "salma",
    "order": "B-4206",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "cantidades",
      "variantes",
      "presupuesto"
    ],
    "objective": {
      "es": "Detectar una suma incompatible con el pedido y solicitar una distribución aprobada.",
      "ca": "Detectar una suma incompatible amb la comanda i demanar una distribució aprovada."
    },
    "evidence": [
      "consultOrder",
      "consultFile"
    ],
    "title": {
      "es": "Repartir 300 postales entre tres modelos",
      "ca": "Repartir 300 postals entre tres models"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Soy Salma de Floristeria Alzina. Queremos tres postales distintas: 150 de «Bones festes», 110 de «Moltes gràcies» y 70 de «Enhorabona». En total tenemos un presupuesto para 300. ¿Os encajan las cantidades?",
          "ca": "Hola! Som na Salma de Floristeria Alzina. Volem tres postals diferents: 150 de «Bones festes», 110 de «Moltes gràcies» i 70 d'«Enhorabona». En total tenim un pressupost per a 300. Us quadren les quantitats?"
        },
        "prompt": {
          "es": "Suma las cantidades y explica con tacto la diferencia con el total autorizado sin modificar unilateralmente el pedido.",
          "ca": "Suma les quantitats i explica amb tacte la diferència amb el total autoritzat sense modificar unilateralment la comanda."
        }
      },
      {
        "incoming": {
          "es": "¡Ah, es verdad! Nos hemos pasado. Quizá prefiramos reducir uno de los modelos. ¿Podéis indicarnos qué tenéis que saber para preparar la prueba definitiva?",
          "ca": "Ah, és ver! Ens hem passat. Potser preferim reduir un dels models. Ens podeu indicar què necessitau saber per preparar la prova definitiva?"
        },
        "prompt": {
          "es": "Pide reparto definitivo que sume 300 y confirmación de los tres textos corregidos.",
          "ca": "Demana un repartiment definitiu que sumi 300 i la confirmació dels tres texts corregits."
        }
      }
    ]
  },
  {
    "id": "b23-lectura-facil-telefon",
    "channel": "phone",
    "client": "bernatB",
    "order": "B-4212",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "lectura fácil",
      "accesibilidad",
      "empatía"
    ],
    "objective": {
      "es": "Asesorar de forma inclusiva y planificar prueba con lectores sin paternalismo.",
      "ca": "Assessorar de manera inclusiva i planificar una prova amb lectors sense paternalisme."
    },
    "evidence": [
      "consultFile"
    ],
    "title": {
      "es": "Explicar la lectura fácil sin simplificar a las personas",
      "ca": "Explicar la lectura fàcil sense simplificar les persones"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Bernat, de Associació Lectura Clara. Hacemos guías para personas con niveles de lectura distintos. Nuestro folleto actual tiene letra pequeña y muchas frases largas. ¿Cómo nos ayudaríais a hacerlo más claro sin tratar a nadie como si fuera un niño?",
          "ca": "Hola, som en Bernat, d'Associació Lectura Clara. Feim guies per a persones amb nivells de lectura diferents. El nostre fullet actual té la lletra petita i moltes frases llargues. Com ens ajudaríeu a fer-lo més clar sense tractar ningú com si fos un infant?"
        },
        "prompt": {
          "es": "Propón mejoras de tipografía, estructura y lenguaje desde el respeto, sin asumir que una solución sirve para todo el mundo.",
          "ca": "Proposa millores de tipografia, estructura i llenguatge des del respecte, sense suposar que una solució serveix per a tothom."
        }
      },
      {
        "incoming": {
          "es": "Nos gustaría enseñar una prueba a personas que usarán la guía. ¿En qué deberíamos fijarnos mientras la prueban?",
          "ca": "Ens agradaria mostrar una prova a persones que faran servir la guia. En què ens hauríem de fixar mentre la proven?"
        },
        "prompt": {
          "es": "Sugiere observar comprensión y facilidad de uso de forma respetuosa y con preguntas abiertas.",
          "ca": "Suggereix observar la comprensió i la facilitat d'ús de manera respectuosa i amb preguntes obertes."
        }
      }
    ]
  },
  {
    "id": "b24-creativitat-duotono",
    "channel": "social",
    "client": "guillem",
    "order": "B-4203",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "difficulty": 1,
    "tags": [
      "tintas directas",
      "creatividad",
      "redes"
    ],
    "objective": {
      "es": "Comunicar un consejo práctico y atractivo sobre una técnica gráfica real.",
      "ca": "Comunicar un consell pràctic i atractiu sobre una tècnica gràfica real."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "Qué se puede crear con dos tintas directas",
      "ca": "Què es pot crear amb dues tintes directes"
    },
    "post": "post-riso.svg",
    "steps": [
      {
        "incoming": {
          "es": "Estamos preparando carteles con solo dos tintas y nos sorprende la cantidad de resultados distintos que se pueden conseguir. ¿Qué consejo le daríais a alguien que empieza a diseñar con una paleta tan limitada?",
          "ca": "Preparam cartells amb només dues tintes i ens sorprèn la quantitat de resultats diferents que es poden aconseguir. Quin consell donaríeu a qualcú que comença a dissenyar amb una paleta tan limitada?"
        },
        "prompt": {
          "es": "Comparte en un comentario un consejo creativo útil sobre contraste, superposición y pruebas, sin prometer efectos de tinta metálica.",
          "ca": "Comparteix en un comentari un consell creatiu útil sobre contrast, superposició i proves, sense prometre efectes de tinta metàl·lica."
        }
      }
    ]
  },
  {
    "id": "b25-sobreimpressio-tipografia",
    "channel": "email",
    "client": "adil",
    "order": "B-4210",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 3,
    "tags": [
      "risografía",
      "tipografía",
      "preimpresión"
    ],
    "objective": {
      "es": "Proponer una revisión selectiva del diseño que preserve la intención artística y la legibilidad.",
      "ca": "Proposar una revisió selectiva del disseny que preservi la intenció artística i la llegibilitat."
    },
    "evidence": [
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "Sobreimpresión de colores y letras delicadas",
      "ca": "Sobreimpressió de colors i lletres delicades"
    },
    "subject": {
      "es": "Sobreimpresión de colores y letras delicadas",
      "ca": "Sobreimpressió de colors i lletres delicades"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola. Soy Adil, de Fira Cromàtica. En la muestra risográfica, las zonas donde se superponen cian y magenta quedan de otro tono, y unas letras finas se desajustan un poco. Me gusta el efecto, pero el título principal tiene que leerse sin dificultad. ¿Cómo lo resolveríais?",
          "ca": "Hola. Som n'Adil, de Fira Cromàtica. A la mostra risogràfica, les zones on se superposen cian i magenta queden d'un altre to, i unes lletres fines es desajusten una mica. M'agrada l'efecte, però el títol principal s'ha de llegir sense dificultat. Com ho resoldríeu?"
        },
        "prompt": {
          "es": "Consulta la muestra y explica opciones de composición para diferenciar sobreimpresión expresiva de información que requiere registro preciso.",
          "ca": "Consulta la mostra i explica opcions de composició per diferenciar sobreimpressió expressiva d'informació que necessita registre precís."
        }
      },
      {
        "incoming": {
          "es": "La artista quiere conservar esas zonas de mezcla, pero acepta cambiar solo el título. ¿Qué propuesta de prueba le podemos enviar para tomar una decisión?",
          "ca": "L'artista vol conservar aquelles zones de mescla, però accepta canviar només el títol. Quina proposta de prova li podem enviar per prendre una decisió?"
        },
        "prompt": {
          "es": "Propón una variante de diseño contrastable y evita afirmar que el nuevo resultado ya está validado.",
          "ca": "Proposa una variant de disseny contrastable i evita afirmar que el resultat nou ja està validat."
        }
      }
    ]
  },
  {
    "id": "b26-unboxing-proteccio",
    "channel": "messages",
    "client": "gemma",
    "order": "B-4209",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "embalaje",
      "experiencia",
      "pruebas"
    ],
    "objective": {
      "es": "Equilibrar diseño y seguridad mediante pruebas distintas para apertura y transporte.",
      "ca": "Equilibrar disseny i seguretat amb proves diferents per a obertura i transport."
    },
    "evidence": [
      "consultFile"
    ],
    "title": {
      "es": "Un embalaje seguro también debe ser agradable",
      "ca": "Un embalatge segur també ha de ser agradable"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Gemma. Nos preocupa que al añadir protección interior a nuestros tarros perdamos la presentación tan bonita de la funda impresa. ¿Podemos encontrar una solución que funcione al abrir la caja y también resista el transporte?",
          "ca": "Hola, som na Gemma. Ens preocupa que en afegir protecció interior als pots perdem la presentació tan guapa de la funda impresa. Podem trobar una solució que funcioni en obrir la capsa i també resisteixi el transport?"
        },
        "prompt": {
          "es": "Escucha los dos objetivos y sugiere opciones de prototipo que separen experiencia de apertura y seguridad física.",
          "ca": "Escolta els dos objectius i suggereix opcions de prototip que separin experiència d'obertura i seguretat física."
        }
      },
      {
        "incoming": {
          "es": "Nos gustaría revisar el resultado junto al equipo de tienda. ¿Podéis sugerir qué observar en una prueba de apertura y en otra de transporte?",
          "ca": "Ens agradaria revisar el resultat amb l'equip de botiga. Podeu suggerir què s'ha d'observar en una prova d'obertura i en una de transport?"
        },
        "prompt": {
          "es": "Ofrece una lista breve de pruebas observables sin confundir presentación con amortiguación.",
          "ca": "Ofereix una llista breu de proves observables sense confondre presentació amb amortiment."
        }
      }
    ]
  },
  {
    "id": "b27-control-versions",
    "channel": "phone",
    "client": "neus",
    "order": "B-4201",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "versiones",
      "preimpresión",
      "coordinación"
    ],
    "objective": {
      "es": "Prevenir errores de versión mediante trazabilidad documental y aprobación inequívoca.",
      "ca": "Prevenir errades de versió amb traçabilitat documental i aprovació inequívoca."
    },
    "evidence": [
      "consultOrder",
      "consultFile"
    ],
    "title": {
      "es": "Entregar un archivo final sin perder versiones",
      "ca": "Lliurar un arxiu final sense perdre versions"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Neus de Edicions Cala Nova. Tenemos varios archivos del cuaderno con nombres parecidos y el equipo no sabe cuál es el bueno. Todavía estamos ajustando las 96 páginas. ¿Cómo nos recomendáis organizar el envío para que no se imprima una versión equivocada?",
          "ca": "Hola, som na Neus d'Edicions Cala Nova. Tenim diversos arxius del quadern amb noms semblants i l'equip no sap quin és el bo. Encara ajustam les 96 pàgines. Com ens recomanau organitzar l'enviament perquè no s'imprimeixi una versió equivocada?"
        },
        "prompt": {
          "es": "Propón un procedimiento claro de nombres, fechas, validación y confirmación de archivo final.",
          "ca": "Proposa un procediment clar de noms, dates, validació i confirmació d'arxiu final."
        }
      },
      {
        "incoming": {
          "es": "Si enviamos un archivo nuevo, ¿qué hacéis con la versión anterior? Nos preocupa que alguien la utilice por error.",
          "ca": "Si enviam un arxiu nou, què feis amb la versió anterior? Ens preocupa que qualcú la faci servir per error."
        },
        "prompt": {
          "es": "Distingue conservación de histórico y autorización de una única versión válida para producción.",
          "ca": "Distingeix conservació d'històric i autorització d'una única versió vàlida per a producció."
        }
      }
    ]
  },
  {
    "id": "b28-saga-guia-accessible",
    "channel": "email",
    "client": "bernatB",
    "order": "B-4212",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "saga",
      "accesibilidad",
      "revisión"
    ],
    "objective": {
      "es": "Diseñar un ciclo verificable de mejora editorial sin fingir validación de un archivo futuro.",
      "ca": "Dissenyar un cicle verificable de millora editorial sense fingir validació d'un arxiu futur."
    },
    "evidence": [
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "Saga: rediseñar una guía de lectura fácil",
      "ca": "Saga: redissenyar una guia de lectura fàcil"
    },
    "subject": {
      "es": "Saga: rediseñar una guía de lectura fácil",
      "ca": "Saga: redissenyar una guia de lectura fàcil"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Soy Bernat, de Associació Lectura Clara. Nuestra guía actual tiene una letra de 9 puntos y párrafos que resultan demasiado densos. Nos gustaría preparar una segunda propuesta que pueda leerse con más comodidad, sin dar por hecho qué necesita cada persona. ¿Qué pasos nos recomendaríais?",
          "ca": "Bon dia. Som en Bernat, d'Associació Lectura Clara. La guia actual té una lletra de 9 punts i paràgrafs massa densos. Voldríem preparar una segona proposta que es pugui llegir amb més comoditat, sense suposar què necessita cada persona. Quines passes ens recomanaríeu?"
        },
        "prompt": {
          "es": "Consulta el documento actual y organiza una revisión con criterios comprobables de tipografía, texto y participación de lectores.",
          "ca": "Consulta el document actual i organitza una revisió amb criteris comprovables de tipografia, text i participació de lectors."
        }
      },
      {
        "incoming": {
          "es": "El equipo propone probar un cuerpo mayor, mejores títulos y frases más cortas. ¿Podemos considerar ya aprobada la nueva versión aunque todavía no hemos preparado el PDF?",
          "ca": "L'equip proposa provar un cos més gros, títols més clars i frases més curtes. Podem donar ja per aprovada la versió nova encara que encara no hem preparat el PDF?"
        },
        "prompt": {
          "es": "Explica la diferencia entre intención de mejora, prueba recibida y aprobación editorial.",
          "ca": "Explica la diferència entre intenció de millora, prova rebuda i aprovació editorial."
        }
      }
    ]
  },
  {
    "id": "b29-saga-prova-lectors",
    "channel": "phone",
    "client": "bernatB",
    "order": "B-4212",
    "arrival": "b28-saga-guia-accessible",
    "kind": "call",
    "ra": "RA3",
    "difficulty": 3,
    "tags": [
      "saga",
      "pruebas",
      "coordinación"
    ],
    "objective": {
      "es": "Convertir comentarios de usuarios en requisitos revisables sin generalizar resultados.",
      "ca": "Convertir comentaris d'usuaris en requisits revisables sense generalitzar resultats."
    },
    "evidence": [
      "consultFile"
    ],
    "title": {
      "es": "Saga: escuchar a lectores durante una prueba",
      "ca": "Saga: escoltar lectors durant una prova"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola de nuevo, soy Bernat de Lectura Clara. Os escribimos sobre la guía. Hemos comentado el borrador con varias personas y algunas no encontraban rápidamente las instrucciones. Todavía no hemos enviado un PDF corregido. ¿Cómo podemos traducir esas observaciones en cambios de diseño concretos?",
          "ca": "Hola una altra vegada, som en Bernat de Lectura Clara. Us vàrem escriure sobre la guia. Hem comentat l'esborrany amb diverses persones i algunes no trobaven ràpidament les instruccions. Encara no hem enviat un PDF corregit. Com podem traduir aquestes observacions en canvis de disseny concrets?"
        },
        "prompt": {
          "es": "Recupera el expediente anterior y propone prioridades de mejora a partir de las observaciones, sin declarar aprobada una prueba inexistente.",
          "ca": "Recupera l'expedient anterior i proposa prioritats de millora a partir de les observacions, sense declarar aprovada una prova inexistent."
        }
      },
      {
        "incoming": {
          "es": "Si recibís el texto actualizado esta semana, ¿cómo podemos organizar una segunda ronda de comprobación que sea breve pero útil?",
          "ca": "Si rebeu el text actualitzat aquesta setmana, com podem organitzar una segona ronda de comprovació que sigui breu però útil?"
        },
        "prompt": {
          "es": "Plantea una pequeña prueba con tareas y registro de resultados; no prometas que todos los lectores reaccionarán igual.",
          "ca": "Planteja una prova breu amb tasques i registre de resultats; no prometis que tots els lectors reaccionaran igual."
        }
      }
    ]
  },
  {
    "id": "b30-saga-comunicacio-publica",
    "channel": "social",
    "client": "bernatB",
    "order": "B-4212",
    "arrival": "b29-saga-prova-lectors",
    "kind": "comment",
    "ra": "RA4",
    "difficulty": 2,
    "tags": [
      "saga",
      "redes",
      "accesibilidad"
    ],
    "objective": {
      "es": "Comunicar progreso sin confundirlo con aprobación y ofrecer privacidad opcional.",
      "ca": "Comunicar progrés sense confondre'l amb aprovació i oferir privacitat opcional."
    },
    "evidence": [
      "openPrivate"
    ],
    "title": {
      "es": "Saga: compartir el proceso sin anunciar el resultado",
      "ca": "Saga: compartir el procés sense anunciar el resultat"
    },
    "post": "post-acces.svg",
    "steps": [
      {
        "incoming": {
          "es": "Estamos trabajando con una imprenta en una nueva versión de nuestra guía de lectura fácil. Aún no está terminada, pero queremos contar que escuchamos a las personas que la usarán. ¿Cómo lo explicaríais sin hacer creer que ya tenemos un producto validado?",
          "ca": "Treballam amb una impremta en una versió nova de la guia de lectura fàcil. Encara no està acabada, però volem contar que escoltam les persones que la faran servir. Com ho explicaríeu sense fer creure que ja tenim un producte validat?"
        },
        "prompt": {
          "es": "Responde públicamente destacando el proceso participativo y diferenciando claramente trabajo en curso de resultado aprobado.",
          "ca": "Respon públicament destacant el procés participatiu i diferenciant clarament feina en curs de resultat aprovat."
        }
      },
      {
        "incoming": {
          "es": "Una persona se ofrece a compartirnos una experiencia de lectura personal. ¿Podemos continuar esa conversación con cuidado fuera de los comentarios?",
          "ca": "Una persona s'ofereix a compartir-nos una experiència de lectura personal. Podem continuar aquesta conversa amb cura fora dels comentaris?"
        },
        "prompt": {
          "es": "Si has preparado el canal privado, redacta una invitación respetuosa y sin pedir información sensible innecesaria.",
          "ca": "Si has preparat el canal privat, redacta una invitació respectuosa i sense demanar informació sensible innecessària."
        },
        "requiresFlag": "openPrivate"
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-b-experiencias',version:1,cases});
})();
