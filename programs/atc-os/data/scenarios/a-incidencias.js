/* AtC/OS · Colección A · Paquete 3/3: incidencias, privacidad y saga multicanal. */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "a21-unitats-no-conformes",
    "channel": "email",
    "client": "iris",
    "order": "A-4110",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "incidencias",
      "calidad",
      "documentos"
    ],
    "title": {
      "es": "Faltan unidades en el pedido",
      "ca": "Falten unitats de la comanda"
    },
    "subject": {
      "es": "Diferencia entre tirada encargada y control de calidad",
      "ca": "Diferència entre tiratge encarregat i control de qualitat"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Encargamos 350 dípticos para Taller Tramunt, pero nos dicen que solo hay 330 conformes. ¿Nos habéis enviado menos de lo acordado? Necesitamos una explicación.",
          "ca": "Bon dia. Vàrem demanar 350 díptics per a Taller Tramunt, però ens diuen que només n'hi ha 330 de conformes. N'heu enviat menys dels acordats? Necessitam una explicació."
        },
        "prompt": {
          "es": "Consulta la ficha y el parte de calidad; distingue cantidad solicitada de unidades conformes sin inventar el envío.",
          "ca": "Consulta la fitxa i el part de qualitat; distingeix quantitat encarregada d'unitats conformes sense inventar el lliurament."
        }
      },
      {
        "incoming": {
          "es": "Entiendo que estáis investigándolo, pero ¿me confirmáis por escrito que nos devolveréis el importe de las 20 unidades?",
          "ca": "Entenc que ho investigau, però em confirmau per escrit que ens tornareu l'import de les 20 unitats?"
        },
        "prompt": {
          "es": "Explica qué medidas deben autorizarse antes de prometer devoluciones o reposiciones.",
          "ca": "Explica quines mesures s'han d'autoritzar abans de prometre devolucions o reposicions."
        }
      }
    ]
  },
  {
    "id": "a22-defecte-plegat",
    "channel": "messages",
    "client": "iris",
    "order": "A-4110",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA3",
    "difficulty": 3,
    "tags": [
      "incidencias",
      "acabados",
      "seguimiento"
    ],
    "title": {
      "es": "Problema de acabado en los dípticos",
      "ca": "Problema d'acabat als díptics"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola. Hemos visto que algunos dípticos tienen una marca fea en el pliegue. ¿Qué está pasando? No queremos repartir material defectuoso.",
          "ca": "Hola. Hem vist que alguns díptics tenen una marca lletja al plec. Què passa? No volem repartir material defectuós."
        },
        "prompt": {
          "es": "Consulta el parte registrado y muestra comprensión sin atribuir culpabilidades sin pruebas.",
          "ca": "Consulta el part registrat i mostra comprensió sense atribuir culpabilitats sense proves."
        }
      },
      {
        "incoming": {
          "es": "¿Podemos quedar en que mañana recibiré los veinte correctos que faltan? Si no, el evento se nos complica.",
          "ca": "Podem quedar que demà rebré els vint correctes que falten? Si no, l'esdeveniment se'ns complica."
        },
        "prompt": {
          "es": "Propón un seguimiento verificable, sin afirmar una reposición no aprobada.",
          "ca": "Proposa un seguiment verificable, sense afirmar una reposició no aprovada."
        }
      }
    ]
  },
  {
    "id": "a23-telefonada-transport",
    "channel": "phone",
    "client": "pau",
    "order": "A-4111",
    "arrival": 0,
    "kind": "call",
    "ra": "RA2",
    "difficulty": 3,
    "tags": [
      "incidencias",
      "transporte",
      "empatía"
    ],
    "title": {
      "es": "Llamada molesta por una entrega parcial",
      "ca": "Telefonada molesta per un lliurament parcial"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Estoy muy disgustado! Soy Pau, del Club Sud. Pagamos por 700 folletos y hoy solo ha llegado una caja. Nadie me sabe decir dónde está la otra. ¿Se hace alguien responsable?",
          "ca": "Estic molt disgustat! Som en Pau, del Club Sud. Vàrem pagar 700 fullets i avui només ha arribat una caixa. Ningú no em sap dir on és l'altra. Se'n fa responsable qualcú?"
        },
        "prompt": {
          "es": "Escucha, resume la incidencia y consulta las evidencias del envío antes de responder.",
          "ca": "Escolta, resumeix la incidència i consulta les evidències de l'enviament abans de respondre."
        }
      },
      {
        "incoming": {
          "es": "Llevo toda la mañana llamando. ¿Podéis al menos decirme cuándo tendré una respuesta de seguimiento, aunque no sepáis todavía dónde está la caja?",
          "ca": "Duc tot el matí telefonant. Em podeu dir almenys quan tendré una resposta de seguiment, encara que no sapigueu on és la caixa?"
        },
        "prompt": {
          "es": "Propón un procedimiento concreto para informar de la investigación, sin inventar un plazo garantizado.",
          "ca": "Proposa un procediment concret per informar de la investigació, sense inventar un termini garantit."
        }
      }
    ]
  },
  {
    "id": "a24-queixa-publica-transport",
    "channel": "social",
    "client": "pau",
    "order": "A-4111",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA4",
    "difficulty": 3,
    "tags": [
      "redes",
      "incidencias",
      "privacidad"
    ],
    "title": {
      "es": "Comentario crítico sobre el envío",
      "ca": "Comentari crític sobre l'enviament"
    },
    "post": "post-embalatge.svg",
    "steps": [
      {
        "incoming": {
          "es": "Muy bonitas vuestras publicaciones, pero a nuestro club nos habéis enviado la mitad de las cajas y no sabemos dónde está el resto. ¡Menudo servicio!",
          "ca": "Molt guapes les vostres publicacions, però al nostre club ens heu enviat la meitat de les caixes i no sabem on és la resta. Quin servei!"
        },
        "prompt": {
          "es": "Contesta públicamente sin discutir ni revelar datos del expediente. Si procede, usa la acción explícita de preparar mensaje privado.",
          "ca": "Contesta públicament sense discutir ni revelar dades de l'expedient. Si escau, utilitza l'acció explícita de preparar un missatge privat."
        }
      },
      {
        "incoming": {
          "es": "Gracias por contestar aquí. Me gustaría poder explicaros los detalles del pedido sin ponerlos en los comentarios.",
          "ca": "Gràcies per contestar aquí. M'agradaria poder explicar-vos els detalls de la comanda sense posar-los als comentaris."
        },
        "prompt": {
          "es": "Continúa en privado si has habilitado esa vía; no pidas datos personales en público.",
          "ca": "Continua en privat si has habilitat aquesta via; no demanis dades personals en públic."
        },
        "requiresFlag": "openPrivate"
      }
    ]
  },
  {
    "id": "a25-cessio-fitxers",
    "channel": "email",
    "client": "eric",
    "order": "A-4105",
    "arrival": 0,
    "kind": "email",
    "ra": "RA4",
    "difficulty": 3,
    "tags": [
      "privacidad",
      "autorizaciones",
      "archivos"
    ],
    "title": {
      "es": "Compartir un expediente con otra empresa",
      "ca": "Compartir un expedient amb una altra empresa"
    },
    "subject": {
      "es": "Compartir datos de numeración con un colaborador",
      "ca": "Compartir dades de numeració amb un col·laborador"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Somos Roda Urbana. Otra imprenta colaboradora nos ha pedido el PDF completo de nuestros dorsales y la lista de numeración. Dicen que les bastará con que vosotros se lo enviéis directamente. ¿Podéis hacerlo?",
          "ca": "Bon dia. Som Roda Urbana. Una altra impremta col·laboradora ens ha demanat el PDF complet dels dorsals i la llista de numeració. Diuen que bastarà que els l'envieu directament. Ho podeu fer?"
        },
        "prompt": {
          "es": "Explica por qué hay que verificar la autorización y el alcance de la cesión antes de compartir archivos.",
          "ca": "Explica per què cal verificar l'autorització i l'abast de la cessió abans de compartir arxius."
        }
      },
      {
        "incoming": {
          "es": "¿No basta con que yo os lo diga en este correo? Si necesitáis algo más, decidme qué debemos confirmar.",
          "ca": "No basta que jo us ho digui en aquest correu? Si necessitau res més, digau-me què hem de confirmar."
        },
        "prompt": {
          "es": "Formula una respuesta respetuosa que aclare qué autorización es necesaria, sin imponer procedimientos inventados.",
          "ca": "Formula una resposta respectuosa que aclare quina autorització cal, sense imposar procediments inventats."
        }
      }
    ]
  },
  {
    "id": "a26-autoritzacio-adreca",
    "channel": "messages",
    "client": "andreu",
    "order": "A-4102",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA4",
    "difficulty": 3,
    "tags": [
      "privacidad",
      "cambios",
      "entregas"
    ],
    "title": {
      "es": "Cambio de dirección sin confirmar",
      "ca": "Canvi d'adreça sense confirmar"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Hola! Soy Andreu. Un compañero dice que llamará a vuestra empresa para cambiar la dirección de entrega de los adhesivos, pero aún no hemos decidido dónde los pondremos. ¿Puede hacerlo él directamente?",
          "ca": "Hola! Som n'Andreu. Un company diu que telefonarà a la vostra empresa per canviar l'adreça de lliurament dels adhesius, però encara no hem decidit on els posarem. Ho pot fer directament?"
        },
        "prompt": {
          "es": "Comprueba el estado del pedido y explica cómo gestionar una solicitud de modificación sin autorización clara.",
          "ca": "Comprova l'estat de la comanda i explica com gestionar una sol·licitud de canvi sense autorització clara."
        }
      },
      {
        "incoming": {
          "es": "La dirección que aparece en nuestra ficha ni siquiera está confirmada. ¿Podríais cambiarla ahora por la que os diga cualquiera de nuestra tienda?",
          "ca": "L'adreça que surt a la fitxa ni tan sols està confirmada. Podríeu canviar-la ara per la que us digui qualsevol persona de la botiga?"
        },
        "prompt": {
          "es": "Aclara qué datos y confirmaciones hacen falta antes de registrar un cambio.",
          "ca": "Aclareix quines dades i confirmacions calen abans de registrar un canvi."
        }
      }
    ]
  },
  {
    "id": "a27-dissenys-tercers",
    "channel": "phone",
    "client": "nora",
    "order": "A-4104",
    "arrival": 0,
    "kind": "call",
    "ra": "RA4",
    "difficulty": 3,
    "tags": [
      "privacidad",
      "propiedad",
      "asesoramiento"
    ],
    "title": {
      "es": "Diseños de un antiguo cliente",
      "ca": "Dissenys d'un antic client"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Nora, de Bosc de Tinta. Me gustan unas tarjetas que hicisteis para otra librería. ¿Podríais enviarme el archivo editable para inspirarme? No hace falta que lo consultéis con ellos, ¿verdad?",
          "ca": "Hola, som na Nora, de Bosc de Tinta. M'agraden unes targetes que vàreu fer per a una altra llibreria. Em podríeu enviar l'arxiu editable per inspirar-me? No cal consultar-ho amb ells, veritat?"
        },
        "prompt": {
          "es": "Explica con tacto los límites de confidencialidad y ofrece alternativas de referencia autorizadas.",
          "ca": "Explica amb tacte els límits de confidencialitat i ofereix alternatives de referència autoritzades."
        }
      },
      {
        "incoming": {
          "es": "Entonces, ¿puedo pedir que me diseñéis unas tarjetas con un estilo parecido, aunque no me enviéis ese archivo?",
          "ca": "Aleshores, puc demanar que em dissenyeu unes targetes amb un estil semblant, encara que no m'envieu aquell arxiu?"
        },
        "prompt": {
          "es": "Distingue asesoramiento de copia o cesión de materiales de otro cliente.",
          "ca": "Distingeix assessorament de còpia o cessió de materials d'un altre client."
        }
      }
    ]
  },
  {
    "id": "a28-saga-ampliacio",
    "channel": "email",
    "client": "mai",
    "order": "A-4112",
    "arrival": 0,
    "kind": "email",
    "ra": "RA3",
    "difficulty": 2,
    "tags": [
      "saga",
      "cambios",
      "presupuestos",
      "plazos"
    ],
    "title": {
      "es": "Saga: ampliación del Festival Relleu",
      "ca": "Saga: ampliació del Festival Relleu"
    },
    "subject": {
      "es": "Revisión del encargo aprobado A-4112",
      "ca": "Revisió de la comanda aprovada A-4112"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días, soy Mai del Festival Relleu. Aprobamos 1.100 programas, pero ahora hemos decidido que hacen falta 1.500. Además querríamos tenerlos un día antes. ¿Podéis confirmar los dos cambios?",
          "ca": "Bon dia, som na Mai del Festival Relleu. Vàrem aprovar 1.100 programes, però ara hem decidit que en fan falta 1.500. A més, voldríem tenir-los un dia abans. Podeu confirmar els dos canvis?"
        },
        "prompt": {
          "es": "Consulta la prueba aprobada y el estado de producción; separa cambios solicitados y cambios ya aceptados.",
          "ca": "Consulta la prova aprovada i l'estat de producció; separa canvis sol·licitats i canvis ja acceptats."
        }
      },
      {
        "incoming": {
          "es": "Nos iría bien evitar otra prueba. Si aún no habéis impreso, ¿podemos dar por hecho que la modificación es automática?",
          "ca": "Ens aniria bé evitar una altra prova. Si encara no heu imprès, podem donar per fet que la modificació és automàtica?"
        },
        "prompt": {
          "es": "Explica la necesidad de nueva valoración, autorización y plazo revisado sin prometer una aprobación inexistente.",
          "ca": "Explica la necessitat de nova valoració, autorització i termini revisat sense prometre una aprovació inexistent."
        }
      }
    ]
  },
  {
    "id": "a29-saga-telefon",
    "channel": "phone",
    "client": "mai",
    "order": "A-4112",
    "arrival": "a28-saga-ampliacio",
    "kind": "call",
    "ra": "RA3",
    "difficulty": 3,
    "tags": [
      "saga",
      "seguimiento",
      "teléfono"
    ],
    "title": {
      "es": "Saga: seguimiento por teléfono",
      "ca": "Saga: seguiment per telèfon"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, vuelvo a llamar por el pedido del Festival Relleu. Ayer escribí para subir los programas de 1.100 a 1.500 y adelantar la entrega. ¿En qué punto está la solicitud?",
          "ca": "Hola, torn a telefonar per la comanda del Festival Relleu. Ahir vaig escriure per pujar els programes de 1.100 a 1.500 i avançar el lliurament. En quin punt està la sol·licitud?"
        },
        "prompt": {
          "es": "Recupera el expediente y el correo anterior. Distingue la versión aprobada de los cambios pendientes.",
          "ca": "Recupera l'expedient i el correu anterior. Distingeix la versió aprovada dels canvis pendents."
        }
      },
      {
        "incoming": {
          "es": "Si vuestra ficha todavía pone 1.100, ¿significa que nunca recibisteis mi petición? ¿Qué podemos hacer para dejar constancia y continuar?",
          "ca": "Si la vostra fitxa encara diu 1.100, vol dir que no vàreu rebre mai la petició? Què podem fer per deixar-ne constància i continuar?"
        },
        "prompt": {
          "es": "Explica qué sí consta y qué falta verificar, sin inventar un cambio de pedido automático.",
          "ca": "Explica què consta i què manca verificar, sense inventar un canvi de comanda automàtic."
        }
      }
    ]
  },
  {
    "id": "a30-saga-xarxes",
    "channel": "social",
    "client": "mai",
    "order": "A-4112",
    "arrival": "a29-saga-telefon",
    "kind": "comment",
    "ra": "RA4",
    "difficulty": 3,
    "tags": [
      "saga",
      "redes",
      "privacidad",
      "seguimiento"
    ],
    "title": {
      "es": "Saga: comentario público sobre el plazo",
      "ca": "Saga: comentari públic sobre el termini"
    },
    "post": "post-event.svg",
    "steps": [
      {
        "incoming": {
          "es": "Os escribí y llamé por los programas del Festival Relleu. Ahora nos preguntan por qué aún no tenemos una fecha nueva. ¿Podéis explicar públicamente qué pasa con nuestro encargo?",
          "ca": "Us vaig escriure i telefonar pels programes del Festival Relleu. Ara ens demanen per què encara no tenim una data nova. Podeu explicar públicament què passa amb la nostra comanda?"
        },
        "prompt": {
          "es": "Contesta al comentario sin exponer datos del expediente ni comprometer fechas; prepara un canal privado si es oportuno.",
          "ca": "Respon al comentari sense exposar dades de l'expedient ni comprometre dates; prepara un canal privat si és oportú."
        }
      },
      {
        "incoming": {
          "es": "Gracias por responder. Si lo hablamos en privado puedo explicaros exactamente qué cambios necesitamos.",
          "ca": "Gràcies per respondre. Si en parlam en privat us puc explicar exactament quins canvis necessitam."
        },
        "prompt": {
          "es": "Continúa en privado si has habilitado esa acción; conserva la continuidad del expediente.",
          "ca": "Continua en privat si has habilitat aquesta acció; conserva la continuïtat de l'expedient."
        },
        "requiresFlag": "openPrivate"
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-a-incidencias',version:1,cases});
})();
