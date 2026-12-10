/* AtC/OS · Colección C · Entrega y reclamación responsable (10–18). */
(()=>{
 'use strict';
 const cases=[
  {
    "id": "c10-etiquetes-caixes",
    "channel": "messages",
    "client": "tereC",
    "order": "C-4306",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA3",
    "criteria": [
      "RA3.a",
      "RA3.b",
      "RA3.c"
    ],
    "difficulty": 2,
    "tags": [
      "logística",
      "cantidades",
      "albarán"
    ],
    "objective": {
      "es": "Detectar una discrepancia documental, comprobar unidades y evitar una expedición incorrecta.",
      "ca": "Detectar una discrepància documental, comprovar unitats i evitar una expedició incorrecta."
    },
    "evidence": [
      "consultOrder",
      "consultFile",
      "consultProduction"
    ],
    "title": {
      "es": "Las etiquetas no coinciden con el albarán",
      "ca": "Les etiquetes no coincideixen amb l'albarà"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Teresa, de Fira de la Terra. El albarán dice 950 programas, pero nos avisan de que cuatro cajas llevan 250 cada una. ¿Nos habéis hecho mil sin pedirlo?",
          "ca": "Hola, som na Teresa, de Fira de la Terra. L'albarà diu 950 programes, però ens avisen que quatre capses duen 250 cadascuna. Ens n'heu fet mil sense demanar-ho?"
        },
        "prompt": {
          "es": "Consulta el registro del almacén, comprueba los cuatro paquetes y explica la diferencia entre etiqueta y contenido.",
          "ca": "Consulta el registre del magatzem, comprova els quatre paquets i explica la diferència entre etiqueta i contingut."
        }
      },
      {
        "incoming": {
          "es": "Entonces, ¿la cuarta caja contiene 200 aunque la etiqueta ponga 250? ¿Podéis comprobar que salga correctamente identificada antes de que la recoja el transportista?",
          "ca": "Aleshores, la quarta capsa en conté 200 encara que l'etiqueta posi 250? Podeu comprovar que surti ben identificada abans que la reculli el transportista?"
        },
        "prompt": {
          "es": "Indica la comprobación y corrección documental necesaria antes de la entrega al transportista, sin afirmar que ya se ha hecho.",
          "ca": "Indica la comprovació i correcció documental necessària abans del lliurament al transportista, sense afirmar que ja s'ha fet."
        }
      }
    ]
  },
  {
    "id": "c11-conformitat-amb-reserves",
    "channel": "phone",
    "client": "silviaC",
    "order": "C-4307",
    "arrival": 0,
    "kind": "call",
    "ra": "RA3",
    "criteria": [
      "RA3.a",
      "RA3.d",
      "RA3.f"
    ],
    "difficulty": 2,
    "tags": [
      "conformidad",
      "entrega",
      "observaciones"
    ],
    "objective": {
      "es": "Recoger la objeción de la clienta sin dar por aceptado un defecto.",
      "ca": "Recollir l'objecció de la clienta sense donar per acceptat un defecte."
    },
    "evidence": [
      "consultOrder",
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "Conformidad con una observación",
      "ca": "Conformitat amb una observació"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días, soy Sílvia, de Hostal Puig Blau. Recibimos las 220 carpetas y están muy bien, salvo una que tiene una arruga bastante visible. El repartidor me pidió firmar que todo estaba perfecto. ¿Qué hago si tengo esa observación?",
          "ca": "Bon dia, som na Sílvia, de l'Hostal Puig Blau. Vàrem rebre les 220 carpetes i estan molt bé, tret d'una que té una arruga ben visible. El repartidor em va demanar signar que tot era perfecte. Què faig si tenc aquesta observació?"
        },
        "prompt": {
          "es": "Escucha la objeción, consulta el parte y explica cómo dejar constancia de la entrega con reservas.",
          "ca": "Escolta l'objecció, consulta el part i explica com deixar constància del lliurament amb reserves."
        }
      },
      {
        "incoming": {
          "es": "Me parece justo. ¿Necesitáis una foto y el número de la carpeta afectada, o basta con que yo diga que es una sola unidad?",
          "ca": "Em sembla just. Necessitau una fotografia i el número de la carpeta afectada, o basta que jo digui que és una sola unitat?"
        },
        "prompt": {
          "es": "Solicita datos de comprobación razonables sin prometer una compensación que no figura aprobada.",
          "ca": "Demana dades de comprovació raonables sense prometre una compensació que no consta aprovada."
        }
      }
    ]
  },
  {
    "id": "c12-garantia-per-xarxes",
    "channel": "social",
    "client": "fatimaC",
    "order": "C-4311",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA3",
    "criteria": [
      "RA3.f",
      "RA3.h"
    ],
    "difficulty": 2,
    "tags": [
      "posventa",
      "garantías",
      "comunicación-pública"
    ],
    "objective": {
      "es": "Informar de cómo tramitar una consulta posventa sin inventar condiciones jurídicas.",
      "ca": "Informar de com tramitar una consulta postvenda sense inventar condicions jurídiques."
    },
    "evidence": [
      "consultFile"
    ],
    "title": {
      "es": "¿Qué hago si una carta se despega?",
      "ca": "Què faig si una carta es desenganxa?"
    },
    "post": "post-acabats.svg",
    "steps": [
      {
        "incoming": {
          "es": "Nos habéis hecho cartas plastificadas para el horno. Después de un tiempo, en algunas se despega una esquina. ¿Siempre entra en garantía automáticamente? ¿Podéis explicarlo aquí?",
          "ca": "Ens heu fet cartes plastificades per al forn. Al cap d'un temps, en algunes es desenganxa una cantonada. Sempre entra en garantia automàticament? Ho podeu explicar aquí?"
        },
        "prompt": {
          "es": "Ofrece orientación general sin establecer periodos ni responsabilidades no comprobadas; invita a tratar el expediente por una vía adecuada.",
          "ca": "Ofereix orientació general sense establir terminis ni responsabilitats no comprovades; convida a tractar l'expedient per una via adequada."
        }
      }
    ]
  },
  {
    "id": "c13-clienta-agraida",
    "channel": "messages",
    "client": "mireiaC",
    "order": "C-4309",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA1",
    "criteria": [
      "RA1.d",
      "RA1.h",
      "RA1.i"
    ],
    "difficulty": 1,
    "tags": [
      "fidelización",
      "agradecimiento",
      "relación"
    ],
    "objective": {
      "es": "Responder a una clienta satisfecha y recoger su experiencia sin insistencia comercial.",
      "ca": "Respondre a una clienta satisfeta i recollir la seva experiència sense insistència comercial."
    },
    "evidence": [
      "consultOrder"
    ],
    "title": {
      "es": "Nos han felicitado por la exposición",
      "ca": "Ens han felicitat per l'exposició"
    },
    "steps": [
      {
        "incoming": {
          "es": "¡Buenos días! Las setenta láminas de Galeria Claror han quedado estupendas y los visitantes las están comentando mucho. Queríamos agradeceros el cuidado de la impresión.",
          "ca": "Bon dia! Les setanta làmines de Galeria Claror han quedat magnífiques i els visitants en parlen molt. Us volíem agrair la cura de la impressió."
        },
        "prompt": {
          "es": "Responde con naturalidad, agradece y demuestra interés por la experiencia sin convertirlo en una venta forzada.",
          "ca": "Respon amb naturalitat, agraeix i mostra interès per l'experiència sense convertir-ho en una venda forçada."
        }
      },
      {
        "incoming": {
          "es": "Gracias. Si más adelante hacemos otra muestra, queremos conservar el mismo papel. ¿Bastaría con citar el número de pedido?",
          "ca": "Gràcies. Si més endavant feim una altra mostra, volem conservar el mateix paper. Bastaria indicar el número de comanda?"
        },
        "prompt": {
          "es": "Explica la utilidad de la referencia y qué datos habría que volver a confirmar para una repetición.",
          "ca": "Explica la utilitat de la referència i quines dades caldria tornar a confirmar per a una repetició."
        }
      }
    ]
  },
  {
    "id": "c14-demanar-full-reclamacio",
    "channel": "phone",
    "client": "pauC",
    "order": "C-4310",
    "arrival": 0,
    "kind": "call",
    "ra": "RA4",
    "criteria": [
      "RA4.b",
      "RA4.c"
    ],
    "difficulty": 3,
    "tags": [
      "reclamaciones-formales",
      "evidencias",
      "derechos"
    ],
    "objective": {
      "es": "Informar sobre una reclamación escrita de manera neutral, sin desalentar su presentación.",
      "ca": "Informar sobre una reclamació escrita de manera neutral, sense dissuadir de presentar-la."
    },
    "evidence": [
      "consultOrder",
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "Solicitud de hoja de reclamaciones",
      "ca": "Sol·licitud de full de reclamacions"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Soy Pau, de Barri Viu. Tenemos treinta folletos con el borde mal cortado y queremos presentar una reclamación formal, no solo comentarlo por teléfono. ¿Cómo podemos hacerlo?",
          "ca": "Bon dia. Som en Pau, de Barri Viu. Tenim trenta fullets amb el marge mal tallat i volem presentar una reclamació formal, no només comentar-ho per telèfon. Com ho podem fer?"
        },
        "prompt": {
          "es": "Explica qué documentación se ofrece y qué información hace falta, sin negar el derecho a reclamar ni inventar un trámite legal concreto.",
          "ca": "Explica quina documentació s'ofereix i quina informació cal, sense negar el dret a reclamar ni inventar un tràmit legal concret."
        }
      },
      {
        "incoming": {
          "es": "Entendido. No queremos entregar los originales hasta saber qué ocurre con ellos. ¿Podemos adjuntar fotografías y conservar las muestras mientras lo investigáis?",
          "ca": "Entesos. No volem lliurar els originals fins que sapiguem què passarà amb ells. Podem adjuntar fotografies i conservar les mostres mentre ho investigau?"
        },
        "prompt": {
          "es": "Indica cómo identificar y custodiar evidencias y cómo registrar la recepción de la reclamación.",
          "ca": "Indica com identificar i custodiar proves i com registrar la recepció de la reclamació."
        }
      }
    ]
  },
  {
    "id": "c15-registre-reclamacio",
    "channel": "email",
    "client": "pauC",
    "order": "C-4310",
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
      "hoja-reclamaciones",
      "registro",
      "documentación"
    ],
    "objective": {
      "es": "Preparar un registro completo y verificable de una reclamación sin prejuzgar el resultado.",
      "ca": "Preparar un registre complet i verificable d'una reclamació sense prejutjar-ne el resultat."
    },
    "evidence": [
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "Datos para registrar la reclamación escrita",
      "ca": "Dades per registrar la reclamació escrita"
    },
    "subject": {
      "es": "Datos para registrar la reclamación escrita",
      "ca": "Dades per registrar la reclamació escrita"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Tras nuestra llamada, quiero dejar por escrito la incidencia con los folletos de Barri Viu. Pedido C-4310, 500 unidades, 30 con el corte irregular. Tengo fotografías y el albarán. ¿Qué información debe constar para que quede bien registrado?",
          "ca": "Bon dia. Després de la telefonada, vull deixar per escrit la incidència dels fullets de Barri Viu. Comanda C-4310, 500 unitats, 30 amb el tall irregular. Tenc fotografies i l'albarà. Quina informació hi ha de constar perquè quedi ben registrada?"
        },
        "prompt": {
          "es": "Redacta un acuse con datos identificativos, objeto, pruebas, petición y canal de seguimiento; registra la incidencia.",
          "ca": "Redacta un justificant amb dades identificatives, objecte, proves, petició i canal de seguiment; registra la incidència."
        }
      },
      {
        "incoming": {
          "es": "Solicitamos una alternativa para los treinta defectuosos, pero no queremos que se pierda nuestra reclamación. ¿Podéis distinguir en el expediente lo que pedimos de lo que habéis aprobado?",
          "ca": "Demanam una alternativa per als trenta defectuosos, però no volem que es perdi la reclamació. Podeu distingir a l'expedient el que demanam del que heu aprovat?"
        },
        "prompt": {
          "es": "Distingue petición, recepción y resolución; no confirmes medidas no autorizadas.",
          "ca": "Distingeix petició, recepció i resolució; no confirmis mesures no autoritzades."
        }
      }
    ]
  },
  {
    "id": "c16-alternatives-val-regal",
    "channel": "messages",
    "client": "carmeC",
    "order": "C-4316",
    "arrival": 0,
    "kind": "chat",
    "ra": "RA4",
    "criteria": [
      "RA4.a",
      "RA4.f"
    ],
    "difficulty": 3,
    "tags": [
      "reclamaciones",
      "alternativas",
      "coordinación"
    ],
    "objective": {
      "es": "Presentar opciones de subsanación condicionadas a la investigación y coordinación técnica.",
      "ca": "Presentar opcions de reparació condicionades a la investigació i la coordinació tècnica."
    },
    "evidence": [
      "consultOrder",
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "¿Reimprimir o revisar primero?",
      "ca": "Reimprimir o revisar primer?"
    },
    "steps": [
      {
        "incoming": {
          "es": "Hola, soy Carme, de Llibreria Estiu. De los 400 vales regalo entregados, hay 25 con pequeñas manchas de tinta. Nos urge decidir si los retiramos todos o hacemos solo esos de nuevo. ¿Qué alternativas tenemos?",
          "ca": "Hola, som na Carme, de Llibreria Estiu. Dels 400 vals regal lliurats, n'hi ha 25 amb taquetes de tinta. Ens corre pressa decidir si els retiram tots o en feim només aquests de nou. Quines alternatives tenim?"
        },
        "prompt": {
          "es": "Consulta el expediente y presenta opciones de revisión y subsanación sin prometer reposición automática.",
          "ca": "Consulta l'expedient i presenta opcions de revisió i reparació sense prometre reposició automàtica."
        }
      },
      {
        "incoming": {
          "es": "Tenemos una fecha comercial próxima. ¿Quién debe validar la posible reposición y cómo sabréis exactamente qué ejemplares revisar?",
          "ca": "Tenim una data comercial pròxima. Qui ha de validar la possible reposició i com sabreu exactament quins exemplars revisar?"
        },
        "prompt": {
          "es": "Explica coordinación con calidad/producción y forma de identificar las unidades afectadas.",
          "ca": "Explica la coordinació amb qualitat/producció i com identificar les unitats afectades."
        }
      }
    ]
  },
  {
    "id": "c17-queixa-sense-dades",
    "channel": "social",
    "client": "pauC",
    "order": "C-4310",
    "arrival": 0,
    "kind": "comment",
    "ra": "RA4",
    "criteria": [
      "RA4.b",
      "RA4.c"
    ],
    "difficulty": 3,
    "tags": [
      "reclamaciones",
      "redes",
      "privacidad"
    ],
    "objective": {
      "es": "Gestionar una queja en abierto y ofrecer un canal adecuado sin desvelar información privada.",
      "ca": "Gestionar una queixa en públic i oferir un canal adequat sense revelar informació privada."
    },
    "evidence": [
      "openPrivate",
      "logIncident"
    ],
    "title": {
      "es": "Una queja pública sin exponer el expediente",
      "ca": "Una queixa pública sense exposar l'expedient"
    },
    "post": "post-embalatge.svg",
    "steps": [
      {
        "incoming": {
          "es": "Llevamos días pidiendo una solución a un problema de corte y ya nos estamos cansando. ¿Podéis responder aquí para que todo el mundo vea qué pasa con nuestra reclamación?",
          "ca": "Duc dies demanant una solució a un problema de tall i ja ens cansam. Podeu contestar aquí perquè tothom vegi què passa amb la nostra reclamació?"
        },
        "prompt": {
          "es": "Reconoce públicamente la incidencia sin divulgar documentos, identidades ni resoluciones no confirmadas.",
          "ca": "Reconeix públicament la incidència sense divulgar documents, identitats ni resolucions no confirmades."
        }
      },
      {
        "incoming": {
          "es": "Gracias por responder. Si lo hablamos en privado puedo enviar los datos del pedido y las fotografías.",
          "ca": "Gràcies per respondre. Si en parlam en privat puc enviar les dades de la comanda i les fotografies."
        },
        "prompt": {
          "es": "Si has activado el canal privado, redacta una invitación a compartir únicamente los datos necesarios.",
          "ca": "Si has activat el canal privat, redacta una invitació a compartir només les dades necessàries."
        },
        "requiresFlag": "openPrivate"
      }
    ]
  },
  {
    "id": "c18-discussio-garantia",
    "channel": "phone",
    "client": "fatimaC",
    "order": "C-4311",
    "arrival": 0,
    "kind": "call",
    "ra": "RA4",
    "criteria": [
      "RA4.a",
      "RA4.b"
    ],
    "difficulty": 3,
    "tags": [
      "garantías",
      "negociación",
      "derechos"
    ],
    "objective": {
      "es": "Escuchar un desacuerdo de posventa y explicar un procedimiento justo sin hacer afirmaciones jurídicas no comprobadas.",
      "ca": "Escoltar un desacord de postvenda i explicar un procediment just sense fer afirmacions jurídiques no comprovades."
    },
    "evidence": [
      "consultOrder",
      "consultFile",
      "logIncident"
    ],
    "title": {
      "es": "Una clienta discrepa sobre la garantía",
      "ca": "Una clienta discrepa sobre la garantia"
    },
    "steps": [
      {
        "incoming": {
          "es": "Buenos días. Soy Fàtima, de Forn Sa Lluna. Hace dos semanas recogimos doscientas cartas plastificadas y ahora varias esquinas se despegan. Una persona me dijo que eso jamás entra en garantía. ¿Es verdad?",
          "ca": "Bon dia. Som na Fàtima, de Forn Sa Lluna. Fa dues setmanes vàrem recollir dues-centes cartes plastificades i ara es desenganxen diverses cantonades. Una persona em va dir que això no entra mai en garantia. És ver?"
        },
        "prompt": {
          "es": "No confirmes ni niegues derechos sin revisar el pedido y las circunstancias; muestra escucha y ofrece proceso de revisión.",
          "ca": "No confirmis ni neguis drets sense revisar la comanda i les circumstàncies; escolta i ofereix un procés de revisió."
        }
      },
      {
        "incoming": {
          "es": "Quiero saber qué pasará con mis muestras y cuándo podré tener una respuesta por escrito. ¿Cómo podemos organizarlo?",
          "ca": "Vull saber què passarà amb les mostres i quan podré tenir una resposta per escrit. Com ens podem organitzar?"
        },
        "prompt": {
          "es": "Indica recepción, seguimiento y respuesta escrita sujetos a disponibilidad real, sin inventar un plazo garantizado.",
          "ca": "Indica recepció, seguiment i resposta escrita segons la disponibilitat real, sense inventar un termini garantit."
        }
      }
    ]
  }
];
 AtCOS.Data.addPack({id:'coleccion-c-entrega',version:1,cases});
})();
