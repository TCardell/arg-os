/* AtC/OS · Fictional evidence, for display INSIDE the VFS only. Never physical downloads. */
(()=>{
 'use strict';
 const files=[
  {
    "id": "received-A-4101",
    "orderId": "A-4101",
    "clientId": "lia",
    "name": "brief_cartells_far.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "BRIEF RECIBIDO · CENTRE CULTURAL FAR BLAU\nPedido A-4101 · 250 carteles A3\nUso previsto: interior, espacios con iluminación variable.\nAcabado pendiente: mate o brillo. No hay prueba aprobada ni fecha comprometida.\nPara presupuesto definitivo hay que elegir papel/acabado, comprobar el arte final y definir fecha.\nFicha didáctica; no es el arte final original.",
      "ca": "BRIEF REBUT · CENTRE CULTURAL FAR BLAU\nComanda A-4101 · 250 cartells A3\nÚs previst: interior, espais amb il·luminació variada.\nAcabat pendent: mat o brillant. No consta prova aprovada ni data compromesa.\nPer preparar pressupost definitiu cal triar paper/acabat, comprovar l'art final i definir data.\nFitxa didàctica; no és l'art final original."
    }
  },
  {
    "id": "received-A-4102",
    "orderId": "A-4102",
    "clientId": "andreu",
    "name": "consulta_aparador_bruc.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "CONSULTA DE ADHESIVOS · BOTIGA BRUC\nPedido A-4102 · 80 piezas de 75 × 40 cm\nEl escaparate recibe sol directo a ciertas horas; no se ha confirmado si se aplicarán dentro o fuera del cristal.\nAdhesivo, duración y dirección de entrega pendientes. No existe autorización para modificar datos.\nFicha de consulta, no arte final.",
      "ca": "CONSULTA D'ADHESIUS · BOTIGA BRUC\nComanda A-4102 · 80 peces de 75 × 40 cm\nL'aparador rep sol directe a algunes hores; no hi ha confirmació de si s'aplicaran dins o fora del vidre.\nAdhesiu, durada i adreça de lliurament pendents. No existeix cap autorització per canviar dades.\nFitxa de consulta, no art final."
    }
  },
  {
    "id": "received-A-4103",
    "orderId": "A-4103",
    "clientId": "mar",
    "name": "fullets_ona_v1.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "ARCHIVO RECIBIDO · FUNDACIÓ ONA OBERTA\nPedido A-4103 · 1.200 folletos A5\nPDF v1 recibido. Preimpresión detecta que la imagen principal no tiene resolución suficiente para la calidad prevista.\nNo se ha autorizado imprimir. No existe versión corregida ni fecha confirmada.\nFicha didáctica de revisión, no un folleto real.",
      "ca": "ARXIU REBUT · FUNDACIÓ ONA OBERTA\nComanda A-4103 · 1.200 fullets A5\nPDF v1 rebut. Diagnòstic de preimpressió: la imatge principal no té prou resolució per a la qualitat esperada.\nEncara no està autoritzat a imprimir. No consta una versió corregida ni una data confirmada.\nFitxa didàctica de revisió, no un fullet real."
    }
  },
  {
    "id": "received-A-4104",
    "orderId": "A-4104",
    "clientId": "nora",
    "name": "sollicitud_llibreria.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "SOLICITUD COMERCIAL · LLIBRERIA BOSC DE TINTA\nPedido A-4104 · tarjetas 85 × 55 mm y posibles marcapáginas\nFalta cantidad definitiva, papel, acabado, fecha deseada y arte final.\nLa solicitud no implica aceptación de presupuesto ni autorización de producción.\nFicha didáctica.",
      "ca": "SOL·LICITUD COMERCIAL · LLIBRERIA BOSC DE TINTA\nComanda A-4104 · targetes 85 × 55 mm i possibles punts de llibre\nFalta quantitat definitiva, paper, acabat, data desitjada i art final.\nLa sol·licitud no constitueix acceptació de pressupost ni autorització de producció.\nFitxa didàctica."
    }
  },
  {
    "id": "received-A-4105",
    "orderId": "A-4105",
    "clientId": "eric",
    "name": "dorsals_numeracio_v1.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "LISTADO DE DORSALES · RODA URBANA\nPedido A-4105 · 600 dorsales A5 numerados del 001 al 600\nArchivo de numeración v1 recibido. Hay que comprobar secuencia, duplicados y correspondencia con la tirada.\nLa verificación no ha finalizado; no hay fecha de producción confirmada.\nFicha didáctica de comprobación, no arte final.",
      "ca": "LLISTAT DE DORSALS · RODA URBANA\nComanda A-4105 · 600 dorsals A5 numerats del 001 al 600\nFitxer de numeració v1 rebut. Cal revisar seqüència, duplicats i coincidència amb la tirada.\nLa verificació no ha acabat; no hi ha data de producció confirmada.\nFitxa didàctica de comprovació, no art final."
    }
  },
  {
    "id": "received-A-4106",
    "orderId": "A-4106",
    "clientId": "aina",
    "name": "etiquetes_serral_prova.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "PRUEBA DE ETIQUETAS · COOPERATIVA SERRAL\nPedido A-4106 · 300 etiquetas adhesivas para tarros\nLa propuesta incluye el texto «100 % ecológico». No se ha recibido acreditación que respalde la afirmación.\nLa prueba no está aprobada. Debe revisarse el contenido antes de imprimir.\nFicha didáctica, no etiqueta final.",
      "ca": "PROVA D'ETIQUETES · COOPERATIVA SERRAL\nComanda A-4106 · 300 etiquetes adhesives per a pots\nLa proposta inclou el text «100 % ecològic». No s'ha rebut cap acreditació que justifiqui aquesta afirmació.\nLa prova no està aprovada. Cal comprovar el contingut abans d'imprimir.\nFitxa didàctica, no etiqueta final."
    }
  },
  {
    "id": "received-A-4107",
    "orderId": "A-4107",
    "clientId": "ot",
    "name": "triptic_museu_v2.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "PREIMPRESIÓN · MUSEU DEL VENT\nPedido A-4107 · 2.000 trípticos A4 plegados en tres\nPDF v2 recibido sin sangrado suficiente en los bordes exteriores.\nLa producción está detenida hasta corrección o alternativa autorizada. No hay prueba final aprobada.\nFicha didáctica de revisión, no arte final.",
      "ca": "PREIMPRESSIÓ · MUSEU DEL VENT\nComanda A-4107 · 2.000 tríptics A4 plegats en tres\nPDF v2 rebut amb manca de sagnat als marges exteriors.\nLa producció està aturada fins a la correcció o alternativa autoritzada. No hi ha prova final aprovada.\nFitxa didàctica de revisió, no art final."
    }
  },
  {
    "id": "received-A-4108",
    "orderId": "A-4108",
    "clientId": "vera",
    "name": "caixa_saboblau_troquel_v1.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "PROTOTIPO DE ENVASE · SABÓ BLAU\nPedido A-4108 · 500 cajas plegables, cartoncillo 300 g/m²\nEsquema de troquel v1 recibido. Sin validación del prototipo de plegado.\nFalta escoger acabado y estudiar si es viable cambiar una línea de pliegue. No hay fecha comprometida.\nFicha didáctica de troquel, no diseño original.",
      "ca": "PROTOTIP D'ENVÀS · SABÓ BLAU\nComanda A-4108 · 500 caixes plegables, cartonet 300 g/m²\nEsquema d'encuny v1 rebut. Sense validació del prototip de plegatge.\nPendent triar acabat i revisar viabilitat d'un canvi de línia de plec. No hi ha data compromesa.\nFitxa didàctica d'encuny, no disseny original."
    }
  },
  {
    "id": "received-A-4109",
    "orderId": "A-4109",
    "clientId": "joan",
    "name": "cartes_fornestel_aprovades.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "FICHA DE ENTREGA · FORN ESTEL\nPedido A-4109 · 250 cartas A4 plegadas, 250 g/m², plastificado mate\nControl de calidad conforme. Embaladas y disponibles en recepción.\nRecogida disponible desde las 12:00.\nSi recoge otra persona, hay que comprobar la autorización antes de entregar.\nFicha didáctica.",
      "ca": "FITXA DE LLIURAMENT · FORN ESTEL\nComanda A-4109 · 250 cartes A4 plegades, 250 g/m², plastificat mat\nControl de qualitat conforme. Embalades i preparades a recepció.\nRecollida disponible a partir de les 12.00.\nSi recull una altra persona, cal validar l'autorització abans del lliurament.\nFitxa didàctica."
    }
  },
  {
    "id": "received-A-4110",
    "orderId": "A-4110",
    "clientId": "iris",
    "name": "control_qualitat_tramunt.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "PARTE DE CONTROL DE CALIDAD · TALLER TRAMUNT\nPedido A-4110 · 350 dípticos\n330 unidades conformes. 20 unidades con defectos en el borde del pliegue, separadas.\nLa incidencia está anotada; no hay reposición, descuento ni compensación aprobados.\nEs necesario investigar y confirmar alternativas antes de prometerlas.\nFicha didáctica.",
      "ca": "PART DE CONTROL DE QUALITAT · TALLER TRAMUNT\nComanda A-4110 · 350 díptics\n330 unitats conformes. 20 unitats amb defectes al cantell del plegatge, separades.\nLa incidència està anotada; no s'ha aprovat reposició, rebaixa ni compensació.\nCal completar la investigació i confirmar alternatives abans de prometre-les.\nFitxa didàctica."
    }
  },
  {
    "id": "received-A-4111",
    "orderId": "A-4111",
    "clientId": "pau",
    "name": "albara_clubsud.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "ALBARÁN Y TRANSPORTE · CLUB ESPORTIU SUD\nPedido A-4111 · 700 folletos A5, enviados en dos cajas\nRegistro de almacén: dos cajas preparadas y entregadas al transportista.\nJustificante del transportista: recepción confirmada de una sola caja.\nLa segunda caja está en investigación; no existe nueva fecha de entrega.\nFicha didáctica.",
      "ca": "ALBARÀ I TRANSPORT · CLUB ESPORTIU SUD\nComanda A-4111 · 700 fullets A5, enviats en dues caixes\nRegistre de magatzem: dues caixes preparades i lliurades al transportista.\nJustificant del transportista: recepció confirmada d'una sola caixa.\nLa segona caixa està en investigació; no consta data nova de lliurament.\nFitxa didàctica."
    }
  },
  {
    "id": "received-A-4112",
    "orderId": "A-4112",
    "clientId": "mai",
    "name": "festival_rellev_v2_aprovada.pdf",
    "mime": "application/pdf",
    "receivedAt": "Antes de la jornada / Abans de la jornada",
    "content": {
      "es": "PRUEBA APROBADA · FESTIVAL RELLEU\nPedido A-4112 · 1.100 programas A5 a dos caras, papel 120 g/m²\nVersión v2 aprobada para 1.100 ejemplares. Producción programada, aún sin iniciar.\nFecha orientativa dentro de cinco días, pendiente de confirmar si hay cambios.\nNo hay aceptación de ampliación a 1.500 ejemplares ni de nueva fecha.\nFicha didáctica, no arte final original.",
      "ca": "PROVA APROVADA · FESTIVAL RELLEU\nComanda A-4112 · 1.100 programes A5 a dues cares, paper 120 g/m²\nVersió v2 aprovada per a 1.100 exemplars. Producció programada, no iniciada.\nData orientativa d'aquí a cinc dies, pendent de confirmar si hi ha canvis.\nNo consta acceptació d'una ampliació a 1.500 exemplars ni d'una nova data.\nFitxa didàctica, no art final original."
    }
  }
];
 if(!Array.isArray(AtCOS.Data.receivedFiles))throw Error('Missing received files registry');
 const ids=new Set(AtCOS.Data.receivedFiles.map(item=>item.id));
 for(const file of files){
  if(ids.has(file.id))throw Error('Duplicate case-bank received-file ID: '+file.id);
  ids.add(file.id);
  AtCOS.Data.receivedFiles.push(file);
 }
})();
