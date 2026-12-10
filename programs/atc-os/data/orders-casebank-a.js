/* AtC/OS · Consistent fictional orders for the first case-bank collection. */
(()=>{
 'use strict';
 const orders={
  "A-4101": {
    "client": "lia",
    "title": {
      "es": "250 carteles para el centro cultural",
      "ca": "250 cartells per al centre cultural"
    },
    "spec": {
      "es": "A3 · 170 g/m² · mate o brillo por decidir · interior",
      "ca": "A3 · 170 g/m² · mat o brillant per decidir · interior"
    },
    "status": {
      "es": "Presupuesto abierto; soporte pendiente de confirmar.",
      "ca": "Pressupost obert; suport pendent de confirmar."
    },
    "due": {
      "es": "Sin fecha de producción confirmada.",
      "ca": "Sense data de producció confirmada."
    },
    "file": "brief_cartells_far.pdf",
    "fileInfo": {
      "es": "Brief recibido. No hay arte final aprobado ni elección definitiva de papel.",
      "ca": "Brífing rebut. No hi ha art final aprovat ni elecció definitiva del paper."
    },
    "production": {
      "es": "No se ha programado producción. El pedido necesita especificaciones y aceptación del presupuesto.",
      "ca": "No s'ha programat producció. Calen especificacions i acceptació del pressupost."
    }
  },
  "A-4102": {
    "client": "andreu",
    "title": {
      "es": "80 adhesivos para escaparate",
      "ca": "80 adhesius per a aparador"
    },
    "spec": {
      "es": "75 × 40 cm · elección de adhesivo pendiente · posible exterior",
      "ca": "75 × 40 cm · adhesiu per triar · possible exterior"
    },
    "status": {
      "es": "Consulta técnica previa a presupuesto; dirección de entrega sin confirmar.",
      "ca": "Consulta tècnica prèvia al pressupost; adreça de lliurament sense confirmar."
    },
    "due": {
      "es": "Pendiente de especificaciones y presupuesto.",
      "ca": "Pendent d'especificacions i pressupost."
    },
    "file": "consulta_aparador_bruc.pdf",
    "fileInfo": {
      "es": "Ficha de consulta recibida. No autoriza cambios de dirección ni fabricación.",
      "ca": "Fitxa de consulta rebuda. No autoritza canvis d'adreça ni fabricació."
    },
    "production": {
      "es": "No se ha iniciado. Es necesario aclarar exposición, soporte y duración prevista.",
      "ca": "No s'ha iniciat. Cal aclarir exposició, suport i durada prevista."
    }
  },
  "A-4103": {
    "client": "mar",
    "title": {
      "es": "1.200 folletos de la fundación",
      "ca": "1.200 fullets de la fundació"
    },
    "spec": {
      "es": "A5 · cuatricromía · 135 g/m² · sin acabado especial aprobado",
      "ca": "A5 · quadricromia · 135 g/m² · sense acabat especial aprovat"
    },
    "status": {
      "es": "PDF recibido; imagen principal con resolución insuficiente.",
      "ca": "PDF rebut; imatge principal amb resolució insuficient."
    },
    "due": {
      "es": "No confirmada hasta validación técnica.",
      "ca": "No confirmada fins a validació tècnica."
    },
    "file": "fullets_ona_v1.pdf",
    "fileInfo": {
      "es": "PDF registrado; la imagen de portada no alcanza resolución suficiente. No está aprobado para imprimir.",
      "ca": "PDF registrat; la imatge de portada no té resolució suficient. No està aprovat per imprimir."
    },
    "production": {
      "es": "Preimpresión bloqueada hasta recibir o validar una alternativa de imagen.",
      "ca": "Preimpressió bloquejada fins a rebre o validar una alternativa d'imatge."
    }
  },
  "A-4104": {
    "client": "nora",
    "title": {
      "es": "Tarjetas y marcapáginas para librería",
      "ca": "Targetes i punts de llibre per a llibreria"
    },
    "spec": {
      "es": "Tarjetas 85 × 55 mm · tirada por definir · papel y acabado pendientes",
      "ca": "Targetes 85 × 55 mm · tiratge per definir · paper i acabat pendents"
    },
    "status": {
      "es": "Solo solicitud inicial; faltan cantidades y artes finales.",
      "ca": "Només sol·licitud inicial; falten quantitats i arts finals."
    },
    "due": {
      "es": "Sin compromiso de fecha.",
      "ca": "Sense compromís de data."
    },
    "file": "sollicitud_llibreria.pdf",
    "fileInfo": {
      "es": "Solicitud comercial recibida, sin archivos de diseño ni prueba aceptada.",
      "ca": "Sol·licitud comercial rebuda, sense arxius de disseny ni prova acceptada."
    },
    "production": {
      "es": "No puede iniciarse: falta cerrar especificaciones y presupuesto.",
      "ca": "No es pot iniciar: falten especificacions i pressupost."
    }
  },
  "A-4105": {
    "client": "eric",
    "title": {
      "es": "600 dorsales numerados para evento",
      "ca": "600 dorsals numerats per a esdeveniment"
    },
    "spec": {
      "es": "A5 · papel resistente · numeración variable 001–600",
      "ca": "A5 · paper resistent · numeració variable 001–600"
    },
    "status": {
      "es": "Preimpresión: listado de números recibido, por validar.",
      "ca": "Preimpressió: llistat de números rebut, pendent de validar."
    },
    "due": {
      "es": "Pendiente de validación de numeración y producción.",
      "ca": "Pendent de validació de numeració i producció."
    },
    "file": "dorsals_numeracio_v1.pdf",
    "fileInfo": {
      "es": "Listado de dorsales recibido. No garantiza por sí solo que la secuencia sea correcta.",
      "ca": "Llistat de dorsals rebut. No garanteix per si mateix que la seqüència sigui correcta."
    },
    "production": {
      "es": "La numeración y el soporte deben validarse antes de imprimir. No hay fecha confirmada.",
      "ca": "Cal validar la numeració i el suport abans d'imprimir. No hi ha data confirmada."
    }
  },
  "A-4106": {
    "client": "aina",
    "title": {
      "es": "300 etiquetas para tarros de cooperativa",
      "ca": "300 etiquetes per a pots de cooperativa"
    },
    "spec": {
      "es": "Etiqueta adhesiva · color · leyenda ambiental pendiente de verificar",
      "ca": "Etiqueta adhesiva · color · reclam ambiental pendent de verificar"
    },
    "status": {
      "es": "Prueba inicial pendiente de revisión; alegaciones ambientales sin justificar.",
      "ca": "Prova inicial pendent de revisió; afirmacions ambientals sense justificar."
    },
    "due": {
      "es": "Por confirmar tras la revisión de contenido.",
      "ca": "Per confirmar després de la revisió del contingut."
    },
    "file": "etiquetes_serral_prova.pdf",
    "fileInfo": {
      "es": "Prueba recibida con la frase «100 % ecológico»; falta evidencia que sustente la afirmación.",
      "ca": "Prova rebuda amb la frase «100 % ecològic»; manca evidència que ho acrediti."
    },
    "production": {
      "es": "No se permite pasar a producción hasta aprobar el contenido y las especificaciones.",
      "ca": "No es pot passar a producció fins a aprovar el contingut i les especificacions."
    }
  },
  "A-4107": {
    "client": "ot",
    "title": {
      "es": "2.000 trípticos para el museo",
      "ca": "2.000 tríptics per al museu"
    },
    "spec": {
      "es": "A4 plegado en tres · 150 g/m² · color a dos caras",
      "ca": "A4 plegat en tres · 150 g/m² · color a dues cares"
    },
    "status": {
      "es": "Archivo recibido: faltan sangrados en los bordes exteriores.",
      "ca": "Arxiu rebut: manquen sagnats als marges exteriors."
    },
    "due": {
      "es": "Pendiente de PDF corregido y validado.",
      "ca": "Pendent de PDF corregit i validat."
    },
    "file": "triptic_museu_v2.pdf",
    "fileInfo": {
      "es": "PDF recibido sin sangrado suficiente; no se ha aprobado la prueba.",
      "ca": "PDF rebut sense sagnat suficient; la prova no està aprovada."
    },
    "production": {
      "es": "Impresión parada en preimpresión hasta que se corrija el PDF o se acuerde alternativa.",
      "ca": "Impressió aturada a preimpressió fins que es corregeixi el PDF o es pacti una alternativa."
    }
  },
  "A-4108": {
    "client": "vera",
    "title": {
      "es": "500 cajas plegables para cosmética",
      "ca": "500 caixes plegables per a cosmètica"
    },
    "spec": {
      "es": "Cartoncillo 300 g/m² · troquel y plegado en estudio · acabado pendiente",
      "ca": "Cartonet 300 g/m² · encuny i plegatge en estudi · acabat pendent"
    },
    "status": {
      "es": "Prototipo sin aprobar; troquel y acabado aún revisables.",
      "ca": "Prototip sense aprovar; encuny i acabat encara revisables."
    },
    "due": {
      "es": "Por determinar después del prototipo.",
      "ca": "Per determinar després del prototip."
    },
    "file": "caixa_saboblau_troquel_v1.pdf",
    "fileInfo": {
      "es": "Esquema de troquel recibido como prueba inicial. No es un arte final aprobado.",
      "ca": "Esquema d'encuny rebut com a prova inicial. No és un art final aprovat."
    },
    "production": {
      "es": "Hay que validar troquel, prueba de plegado y acabado antes de producir.",
      "ca": "Cal validar encuny, prova de plegatge i acabat abans de produir."
    }
  },
  "A-4109": {
    "client": "joan",
    "title": {
      "es": "250 cartas para cafetería",
      "ca": "250 cartes per a cafeteria"
    },
    "spec": {
      "es": "A4 plegado · 250 g/m² · plastificado mate · empaquetado",
      "ca": "A4 plegat · 250 g/m² · plastificat mat · embalat"
    },
    "status": {
      "es": "Terminado, empaquetado y disponible para recogida.",
      "ca": "Acabat, embalat i disponible per recollir."
    },
    "due": {
      "es": "Recogida disponible a partir de las 12:00.",
      "ca": "Recollida disponible a partir de les 12.00."
    },
    "file": "cartes_fornestel_aprovades.pdf",
    "fileInfo": {
      "es": "Ficha de entrega aprobada. Solo entregar a la persona titular o autorizada.",
      "ca": "Fitxa de lliurament aprovada. Només lliurar a la persona titular o autoritzada."
    },
    "production": {
      "es": "La producción terminó y control de calidad confirmó el acabado. Preparado en recepción.",
      "ca": "Producció acabada i acabat verificat per control de qualitat. Preparat a recepció."
    }
  },
  "A-4110": {
    "client": "iris",
    "title": {
      "es": "350 dípticos de un estudio creativo",
      "ca": "350 díptics d'un estudi creatiu"
    },
    "spec": {
      "es": "A4 plegado · 135 g/m² · acabado estándar",
      "ca": "A4 plegat · 135 g/m² · acabat estàndard"
    },
    "status": {
      "es": "Incidencia de calidad: 330 unidades correctas y 20 dañadas.",
      "ca": "Incidència de qualitat: 330 unitats correctes i 20 de malmeses."
    },
    "due": {
      "es": "Seguimiento pendiente; reposición no aprobada.",
      "ca": "Seguiment pendent; reposició no aprovada."
    },
    "file": "control_qualitat_tramunt.pdf",
    "fileInfo": {
      "es": "Parte de control: 330 unidades conformes y 20 con defectos en borde de plegado.",
      "ca": "Part de control: 330 unitats conformes i 20 amb defectes al cantell del plegatge."
    },
    "production": {
      "es": "Control de calidad ha separado 20 unidades; no hay autorización de reposición ni compensación.",
      "ca": "Control de qualitat ha separat 20 unitats; no hi ha autorització de reposició ni compensació."
    }
  },
  "A-4111": {
    "client": "pau",
    "title": {
      "es": "700 folletos del club deportivo",
      "ca": "700 fullets del club esportiu"
    },
    "spec": {
      "es": "A5 · 135 g/m² · entrega por mensajería en dos cajas",
      "ca": "A5 · 135 g/m² · lliurament per missatgeria en dues caixes"
    },
    "status": {
      "es": "Salida completa de almacén; el transportista confirma solo una caja entregada.",
      "ca": "Sortida completa de magatzem; el transportista confirma només una caixa lliurada."
    },
    "due": {
      "es": "Entrega restante en investigación; sin nueva fecha confirmada.",
      "ca": "Lliurament restant en investigació; sense nova data confirmada."
    },
    "file": "albara_clubsud.pdf",
    "fileInfo": {
      "es": "Albarán interno: dos cajas preparadas. Justificante del transportista: una caja entregada.",
      "ca": "Albarà intern: dues caixes preparades. Justificant de transportista: una caixa lliurada."
    },
    "production": {
      "es": "Pedido impreso y embalado. La incidencia corresponde al transporte: investigar antes de prometer solución.",
      "ca": "Comanda impresa i embalada. La incidència correspon al transport: cal investigar abans de prometre una solució."
    }
  },
  "A-4112": {
    "client": "mai",
    "title": {
      "es": "1.100 programas para el Festival Relleu",
      "ca": "1.100 programes per al Festival Relleu"
    },
    "spec": {
      "es": "A5 · dos caras · papel 120 g/m² · versión v2 aprobada",
      "ca": "A5 · dues cares · paper 120 g/m² · versió v2 aprovada"
    },
    "status": {
      "es": "Prueba v2 aprobada; producción programada, aún no iniciada.",
      "ca": "Prova v2 aprovada; producció programada, encara no iniciada."
    },
    "due": {
      "es": "Entrega orientativa a cinco días; no confirmada para cambios.",
      "ca": "Lliurament orientatiu d'aquí a cinc dies; no confirmat si hi ha canvis."
    },
    "file": "festival_rellev_v2_aprovada.pdf",
    "fileInfo": {
      "es": "Versión v2 aprobada para 1.100 unidades. No contempla la ampliación solicitada después.",
      "ca": "Versió v2 aprovada per a 1.100 unitats. No inclou l'ampliació sol·licitada posteriorment."
    },
    "production": {
      "es": "Producción prevista, no comenzada. Cualquier cambio de cantidad y fecha necesita nueva aceptación.",
      "ca": "Producció prevista, no començada. Qualsevol canvi de quantitat i data requereix una nova acceptació."
    }
  }
};
 for(const [id,order] of Object.entries(orders)){
  if(AtCOS.Data.orders[id])throw Error('Duplicate case-bank order: '+id);
  if(!AtCOS.Data.clients[order.client])throw Error('Missing customer for '+id);
  AtCOS.Data.orders[id]=order;
 }
})();
