/* AtC/OS · Colección B · Paquete 2/3: control de calidad, acompañamiento y comunicación positiva. */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "b11-agraiment-clienta",
    "channel": "phone",
    "client": "elia",
    "order": "B-4211",
    "arrival": 0,
    "kind": "call",
    "ra": "RA1",
    "difficulty": 1,
    "tags": [
      "fidelización",
      "agradecimiento",
      "seguimiento"
    ],
    "objective": {
      "es": "Responder a un reconocimiento positivo y explicar una repetición de pedido sin presión comercial.",
      "ca": "Respondre a un reconeixement positiu i explicar una repetició de comanda sense pressió comercial."
    },
    "evidence": [
      "consultOrder"
    ],
    "title": {
      "es": "Una clienta satisfecha llama para dar las gracias",
      "ca": "Una clienta satisfeta telefona per donar les gràcies"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Èlia de Cafè Llevant. Recogimos las 400 tarjetas de fidelización y quería deciros que nos encantan. Además, el sello se marca perfectamente sobre el papel. ¡Muchas gracias por el cuidado!",
          "ca": "Hola, som n'Èlia de Cafè Llevant. Vàrem recollir les 400 targetes de fidelització i us volia dir que ens encanten. A més, el segell marca perfectament damunt el paper. Moltes gràcies per la cura!"
        },
        "prompt": {
          "es": "Agradece el comentario con un tono natural y profesional; reconoce el trabajo de equipo sin convertir la llamada en una venta forzada.",
          "ca": "Agraeix el comentari amb un to natural i professional; reconeix la feina d'equip sense convertir la telefonada en una venda forçada."
        }
      },
      {
        "incoming": {
          "es": "Si más adelante nos quedamos sin tarjetas, ¿cómo os podemos pedir una repetición que mantenga el mismo papel y el mismo diseño?",
          "ca": "Si més endavant ens quedam sense targetes, com us podem demanar una repetició que mantingui el mateix paper i el mateix disseny?"
        },
        "prompt": {
          "es": "Explica qué referencia del pedido y qué cambios conviene confirmar para una futura reimpresión.",
          "ca": "Explica quina referència de la comanda i quins canvis convé confirmar per a una futura reimpressió."
        }
      }
    ]
  },
  {
    "id": "b12-lectura-facil-xarxes",
    "channel": "social",
    "client": "bernatB",
    "order": "B-4212",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "difficulty": 1,
    "tags": [
      "lectura fácil",
      "accesibilidad",
      "redes"
    ],
    "objective": {
      "es": "Difundir buenas prácticas de comunicación inclusiva con lenguaje respetuoso.",
      "ca": "Difondre bones pràctiques de comunicació inclusiva amb llenguatge respectuós."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "¿Para quién es útil la lectura fácil?",
      "ca": "Per a qui és útil la lectura fàcil?"
    },
    "post": "post-acces.svg",
    "steps": [
      {
        "incoming": {
          "es": "Vemos que cada vez se habla más de lectura fácil. Nos gustaría compartir por qué también interesa cuidar las letras, los espacios y la organización de un folleto. ¿Nos ayudaríais con una explicación para nuestros seguidores?",
          "ca": "Veim que cada vegada es parla més de lectura fàcil. Voldríem compartir per què també interessa cuidar les lletres, els espais i l'organització d'un fullet. Ens ajudaríeu amb una explicació per als seguidors?"
        },
        "prompt": {
          "es": "Explica en público un beneficio real de la lectura fácil evitando generalizaciones sobre personas con dificultades.",
          "ca": "Explica en públic un benefici real de la lectura fàcil sense generalitzacions sobre persones amb dificultats."
        }
      }
    ]
  },
  {
    "id": "b13-index-maquetacio",
    "channel": "email",
    "client": "neus",
    "order": "B-4201",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "paginación",
      "revisión",
      "preimpresión"
    ],
    "objective": {
      "es": "Planificar una verificación editorial de índice, foliación y versiones antes de imponer páginas.",
      "ca": "Planificar una verificació editorial d'índex, foliació i versions abans d'imposar pàgines."
    },
    "evidence": [
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "El índice no coincide con las páginas",
      "ca": "L'índex no coincideix amb les pàgines"
    },
    "subject": {
      "es": "El índice no coincide con las páginas",
      "ca": "L'índex no coincideix amb les pàgines"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Estamos revisando el cuaderno de Edicions Cala Nova y hemos visto que el índice señala la entrevista principal en la página 52, pero en el PDF recibido empieza en la 50. ¿Podéis comprobar si es un problema al exportar o si hay que ajustar la maqueta?",
          "ca": "Bon dia. Revisam el quadern d'Edicions Cala Nova i hem vist que l'índex situa l'entrevista principal a la pàgina 52, però al PDF rebut comença a la 50. Podeu comprovar si és un problema d'exportació o si cal ajustar la maqueta?"
        },
        "prompt": {
          "es": "Revisa el estado de paginación y explica cómo organizar una comprobación editorial antes de corregir nada a ciegas.",
          "ca": "Revisa l'estat de paginació i explica com organitzar una comprovació editorial abans de corregir res a cegues."
        }
      },
      {
        "incoming": {
          "es": "Preferimos no mover todos los números sin saber el motivo. ¿Nos podéis indicar qué versión y qué pruebas convendría cotejar para dar el visto bueno final?",
          "ca": "Preferim no moure tots els números sense saber-ne el motiu. Ens podeu indicar quina versió i quines proves convé contrastar per donar el vistiplau final?"
        },
        "prompt": {
          "es": "Propón control de versiones, índice y pruebas de paginación, sin afirmar que el error ya está corregido.",
          "ca": "Proposa control de versions, índex i proves de paginació, sense afirmar que l'errada ja està corregida."
        }
      }
    ]
  },
  {
    "id": "b14-destinacio-qr",
    "channel": "messages",
    "client": "berta",
    "order": "B-4202",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "QR",
      "URL",
      "verificación"
    ],
    "objective": {
      "es": "Diferenciar código físico y destino digital; diseñar un procedimiento de prueba completo.",
      "ca": "Diferenciar codi físic i destinació digital; dissenyar un procediment de prova complet."
    },
    "evidence": [
      "consultFile"
    ],
    "title": {
      "es": "¿Dónde llevará exactamente el QR?",
      "ca": "On durà exactament el QR?"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Hemos revisado el tamaño del QR de Ceràmica S'Aljub. Ahora tenemos otra duda: el enlace lleva a una página de la colección, pero aún estamos cambiando la dirección web. ¿Podemos imprimir las etiquetas y decidir el enlace cuando estén hechas?",
          "ca": "Hola! Hem revisat la mida del QR de Ceràmica S'Aljub. Ara tenim un altre dubte: l'enllaç va a una pàgina de la col·lecció, però encara canviam l'adreça web. Podem imprimir les etiquetes i decidir l'enllaç quan estiguin fetes?"
        },
        "prompt": {
          "es": "Explica la relación entre el contenido codificado y la URL de destino, sin prometer redirecciones técnicas que no constan.",
          "ca": "Explica la relació entre el contingut codificat i l'URL de destinació, sense prometre redireccions tècniques que no consten."
        }
      },
      {
        "incoming": {
          "es": "¿Qué deberíamos comprobar, además de escanearlo, antes de aprobar la muestra definitiva de las 240 etiquetas?",
          "ca": "Què hauríem de comprovar, a més d'escanejar-lo, abans d'aprovar la mostra definitiva de les 240 etiquetes?"
        },
        "prompt": {
          "es": "Propón una pequeña lista de verificación de destino correcto, legibilidad y prueba física del soporte.",
          "ca": "Proposa una llista breu de comprovació de destinació correcta, llegibilitat i prova física del suport."
        }
      }
    ]
  },
  {
    "id": "b15-fibra-i-hendidura",
    "channel": "phone",
    "client": "biel",
    "order": "B-4205",
    "arrival": 0,
    "kind": "call",
    "ra": "RA3",
    "difficulty": 3,
    "tags": [
      "materiales",
      "plegado",
      "cliente"
    ],
    "objective": {
      "es": "Ofrecer alternativas técnicas justificadas y transparentar cambios estéticos antes de producir.",
      "ca": "Oferir alternatives tècniques justificades i explicar canvis estètics abans de produir."
    },
    "evidence": [
      "consultProduction",
      "consultFile"
    ],
    "title": {
      "es": "Cambiar de cartón sin perder la identidad",
      "ca": "Canviar de cartó sense perdre la identitat"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenas tardes. Soy Biel de Estudi Plegat. Nuestro cliente insiste en que la carpeta tiene que seguir siendo kraft grueso, pero el prototipo se agrieta al doblarlo. ¿Qué opciones técnicas podemos estudiar sin cambiar todo el proyecto?",
          "ca": "Bon horabaixa. Som en Biel d'Estudi Plegat. El nostre client insisteix que la carpeta ha de continuar essent de kraft gruixat, però el prototip es clivella en doblegar-lo. Quines opcions tècniques podem estudiar sense canviar tot el projecte?"
        },
        "prompt": {
          "es": "Resume el defecto registrado y propone revisar la orientación de fibra, el hendido y una muestra, evitando diagnosticar a distancia como certeza.",
          "ca": "Resumeix el defecte registrat i proposa revisar l'orientació de fibra, el fes i una mostra, sense diagnosticar a distància com si fos una certesa."
        }
      },
      {
        "incoming": {
          "es": "Vale. Si encontramos un material alternativo, ¿cómo explicamos al cliente que la apariencia quizá cambie aunque el acabado sea más fiable?",
          "ca": "D'acord. Si trobam un material alternatiu, com explicam al client que l'aspecte potser canviarà encara que l'acabat sigui més fiable?"
        },
        "prompt": {
          "es": "Explica el compromiso entre identidad visual, comportamiento del soporte y validación del cliente.",
          "ca": "Explica el compromís entre identitat visual, comportament del suport i validació del client."
        }
      }
    ]
  },
  {
    "id": "b16-cultura-risografica",
    "channel": "social",
    "client": "adil",
    "order": "B-4210",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "difficulty": 1,
    "tags": [
      "risografía",
      "divulgación",
      "redes"
    ],
    "objective": {
      "es": "Divulgar una técnica gráfica con precisión y atractivo comunicativo.",
      "ca": "Divulgar una tècnica gràfica amb precisió i atractiu comunicatiu."
    },
    "evidence": [
      "catalog"
    ],
    "title": {
      "es": "La magia de la sobreimpresión",
      "ca": "La màgia de la sobreimpressió"
    },
    "post": "post-riso.svg",
    "steps": [
      {
        "incoming": {
          "es": "Nos encanta ver cómo dos tintas producen colores nuevos cuando se superponen. ¿Podríais contar a la comunidad qué tiene de especial la risografía y por qué algunas pequeñas variaciones forman parte del proceso?",
          "ca": "Ens encanta veure com dues tintes generen colors nous quan se superposen. Podríeu contar a la comunitat què té d'especial la risografia i per què algunes petites variacions formen part del procés?"
        },
        "prompt": {
          "es": "Escribe una explicación divulgativa y entusiasta sin convertir cualquier defecto en una virtud ni prometer coincidencia perfecta.",
          "ca": "Escriu una explicació divulgativa i entusiasta sense convertir qualsevol defecte en una virtut ni prometre un encaix perfecte."
        }
      }
    ]
  },
  {
    "id": "b17-prova-accessibilitat",
    "channel": "email",
    "client": "rosa",
    "order": "B-4204",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "accesibilidad",
      "tipografía",
      "calidad"
    ],
    "objective": {
      "es": "Proponer criterios prácticos y participación de usuarios para validar la legibilidad.",
      "ca": "Proposar criteris pràctics i participació d'usuaris per validar la llegibilitat."
    },
    "evidence": [
      "consultFile",
      "consultOrder"
    ],
    "title": {
      "es": "Una leyenda demasiado pequeña",
      "ca": "Una llegenda massa petita"
    },
    "subject": {
      "es": "Una leyenda demasiado pequeña",
      "ca": "Una llegenda massa petita"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola. Hemos impreso una muestra de nuestros planos del museo y varios visitantes no consiguen leer la leyenda: las letras son pequeñas y el gris se pierde sobre el fondo crema. ¿Qué podríamos revisar antes de encargar los 350 ejemplares?",
          "ca": "Hola. Hem imprès una mostra dels plànols del museu i diversos visitants no aconsegueixen llegir la llegenda: les lletres són petites i el gris es perd damunt el fons crema. Què podríem revisar abans d'encarregar els 350 exemplars?"
        },
        "prompt": {
          "es": "Consulta la ficha y recomienda comprobar tamaño de letra, contraste y distribución de información en una prueba.",
          "ca": "Consulta la fitxa i recomana comprovar mida de lletra, contrast i distribució d'informació en una prova."
        }
      },
      {
        "incoming": {
          "es": "Queremos hacer la revisión con personas que no trabajan en diseño. ¿Qué deberíamos pedirles que comprueben sin ponerles palabras en la boca?",
          "ca": "Volem fer la revisió amb persones que no fan feina en disseny. Què els hauríem de demanar que comprovin sense donar-los les respostes fetes?"
        },
        "prompt": {
          "es": "Propón una pequeña prueba de comprensión y legibilidad centrada en tareas concretas.",
          "ca": "Proposa una prova breu de comprensió i llegibilitat centrada en tasques concretes."
        }
      }
    ]
  },
  {
    "id": "b18-dues-versions",
    "channel": "messages",
    "client": "nil",
    "order": "B-4208",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA2",
    "difficulty": 2,
    "tags": [
      "bilingüismo",
      "maquetación",
      "control"
    ],
    "objective": {
      "es": "Organizar una revisión de paridad informativa entre dos versiones lingüísticas.",
      "ca": "Organitzar una revisió de paritat informativa entre dues versions lingüístiques."
    },
    "evidence": [
      "consultFile"
    ],
    "title": {
      "es": "Dos párrafos que faltan en catalán",
      "ca": "Dos paràgrafs que falten en català"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! En Aula Oberta estamos revisando los folletos bilingües. Al comparar las dos columnas parece que a la versión catalana le faltan los dos últimos párrafos. ¿Cómo nos recomendáis organizar la revisión para evitar que vuelva a ocurrir?",
          "ca": "Hola! A Aula Oberta revisam els fullets bilingües. En comparar les dues columnes sembla que a la versió catalana li manquen els dos darrers paràgrafs. Com ens recomanau organitzar la revisió perquè no torni a passar?"
        },
        "prompt": {
          "es": "Consulta la prueba recibida y sugiere un cotejo estructurado por bloques de contenido y versiones.",
          "ca": "Consulta la prova rebuda i suggereix comparar per blocs de contingut i versions."
        }
      },
      {
        "incoming": {
          "es": "Nos encargaremos de completar la traducción. ¿Qué os enviamos exactamente para que podáis preparar y comprobar otra prueba?",
          "ca": "Ens encarregarem de completar la traducció. Què us enviam exactament perquè pugueu preparar i revisar una altra prova?"
        },
        "prompt": {
          "es": "Pide una versión identificable y explica cómo confirmar que ambas lenguas contienen la misma información.",
          "ca": "Demana una versió identificable i explica com confirmar que les dues llengües contenen la mateixa informació."
        }
      }
    ]
  },
  {
    "id": "b19-coordinacio-transport",
    "channel": "phone",
    "client": "gemma",
    "order": "B-4209",
    "arrival": 0,
    "kind": "call",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "logística",
      "coordinación",
      "pruebas"
    ],
    "objective": {
      "es": "Facilitar coordinación interprofesional con evidencias y responsabilidades claras.",
      "ca": "Facilitar coordinació interprofessional amb evidències i responsabilitats clares."
    },
    "evidence": [
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "Coordinar el embalaje con transporte",
      "ca": "Coordinar l'embalatge amb transport"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Gemma de Comerç Terral. Tenemos la funda decorativa de los tarros, pero el transportista nos ha dicho que la protección de vidrio es otro tema. ¿Quién debería comprobar que todo funciona junto antes de hacer un envío grande?",
          "ca": "Hola, som na Gemma de Comerç Terral. Tenim la funda decorativa dels pots, però el transportista ens ha dit que la protecció del vidre és un altre tema. Qui hauria de comprovar que tot funciona plegat abans de fer un enviament gros?"
        },
        "prompt": {
          "es": "Identifica las responsabilidades que deben coordinarse y las evidencias del ensayo sin atribuir acuerdos inexistentes.",
          "ca": "Identifica les responsabilitats que s'han de coordinar i les evidències de l'assaig sense atribuir acords inexistents."
        }
      },
      {
        "incoming": {
          "es": "Podemos preparar un pequeño envío de prueba. ¿Qué información sería útil compartir entre imprenta, empresa y transportista cuando revisemos el resultado?",
          "ca": "Podem preparar un petit enviament de prova. Quina informació seria útil compartir entre impremta, empresa i transportista quan revisem el resultat?"
        },
        "prompt": {
          "es": "Sugiere registrar condiciones de prueba, incidencias y medidas correctoras con claridad.",
          "ca": "Suggereix registrar condicions de prova, incidències i mesures correctores amb claredat."
        }
      }
    ]
  },
  {
    "id": "b20-ressenya-positiva",
    "channel": "social",
    "client": "elia",
    "order": "B-4211",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA1",
    "difficulty": 1,
    "tags": [
      "fidelización",
      "redes",
      "agradecimiento"
    ],
    "objective": {
      "es": "Sostener una relación profesional y responder a una reseña positiva con autenticidad.",
      "ca": "Mantenir una relació professional i respondre a una ressenya positiva amb autenticitat."
    },
    "evidence": [],
    "title": {
      "es": "Una reseña positiva que merece una buena respuesta",
      "ca": "Una ressenya positiva que mereix una bona resposta"
    },
    "post": "post-tipografia.svg",
    "steps": [
      {
        "incoming": {
          "es": "Nos han quedado genial las tarjetas de fidelización para Cafè Llevant. El personal puede estamparlas sin problema y nuestros clientes ya las están usando. ¡Gracias al equipo por ayudarnos a elegir el papel!",
          "ca": "Ens han quedat molt bé les targetes de fidelització de Cafè Llevant. El personal les pot segellar sense problemes i els clients ja les fan servir. Gràcies a tot l'equip per ajudar-nos a triar el paper!"
        },
        "prompt": {
          "es": "Agradece públicamente la reseña, reconoce la experiencia de la clienta y refuerza la relación sin presión comercial.",
          "ca": "Agraeix públicament la ressenya, reconeix l'experiència de la clienta i reforça la relació sense pressió comercial."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-b-control',version:1,cases});
})();
