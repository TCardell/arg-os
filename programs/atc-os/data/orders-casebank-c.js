/* AtC/OS · Consistent new orders for collection C. */
(()=>{
 'use strict';
 const orders={
  "C-4301": {
    "client": "claraC",
    "title": {
      "es": "300 guías de biblioteca",
      "ca": "300 guies de biblioteca"
    },
    "spec": {
      "es": "Tríptico A4 · 300 ud. · papel 135 g/m² · lectura en interior",
      "ca": "Tríptic A4 · 300 u. · paper 135 g/m² · lectura a l'interior"
    },
    "status": {
      "es": "Consulta inicial: aún faltan tirada confirmada por escrito y prueba final",
      "ca": "Consulta inicial: encara falta confirmar el tiratge per escrit i la prova final"
    },
    "due": {
      "es": "Sin plazo firme hasta recibir aprobación",
      "ca": "Sense termini ferm fins a rebre l'aprovació"
    },
    "file": "consulta_guies_pont.pdf",
    "fileInfo": {
      "es": "El correo inicial propone 300 unidades, pero solicita comparar tamaños de letra",
      "ca": "El correu inicial proposa 300 unitats, però demana comparar mides de lletra"
    },
    "production": {
      "es": "Pendiente de elección de formato de lectura, presupuesto y aprobación",
      "ca": "Pendent d'escollir el format de lectura, pressupost i aprovació"
    }
  },
  "C-4302": {
    "client": "felipC",
    "title": {
      "es": "200 muestras para estudio y colaborador",
      "ca": "200 mostres per a estudi i col·laborador"
    },
    "spec": {
      "es": "Muestrario de papeles · 200 ud. · gramajes por seleccionar",
      "ca": "Mostrari de papers · 200 u. · gramatges per seleccionar"
    },
    "status": {
      "es": "El contacto es un estudio gráfico que solicita colaboración y condiciones de suministro",
      "ca": "El contacte és un estudi gràfic que demana col·laboració i condicions de subministrament"
    },
    "due": {
      "es": "Sin presupuesto aprobado",
      "ca": "Sense pressupost aprovat"
    },
    "file": "mostrari_nounord_consulta.pdf",
    "fileInfo": {
      "es": "Taller Nou Nord pregunta por el muestrario y por los datos técnicos de trabajos ajenos",
      "ca": "Taller Nou Nord demana pel mostrari i per les dades tècniques de feines d'altres clients"
    },
    "production": {
      "es": "Hay que distinguir solicitud comercial propia de autorización para compartir expedientes",
      "ca": "Cal distingir la sol·licitud comercial pròpia de l'autorització per compartir expedients"
    }
  },
  "C-4303": {
    "client": "aminC",
    "title": {
      "es": "1.200 etiquetas para productos de cooperativa",
      "ca": "1.200 etiquetes per a productes de cooperativa"
    },
    "spec": {
      "es": "Rollo adhesivo · 1.200 ud. · dos soportes en estudio · contenido sujeto a validación",
      "ca": "Rotlle adhesiu · 1.200 u. · dos suports en estudi · contingut pendent de validació"
    },
    "status": {
      "es": "Presupuesto orientativo pendiente de elegir soporte y validar el texto comercial",
      "ca": "Pressupost orientatiu pendent de triar suport i validar el text comercial"
    },
    "due": {
      "es": "No acordado",
      "ca": "No acordat"
    },
    "file": "etiquetes_baladre_opcions.pdf",
    "fileInfo": {
      "es": "Comparativa disponible de papel reciclado y soporte plástico; ninguno acreditado como residuo cero",
      "ca": "Comparativa disponible de paper reciclat i suport plàstic; cap d'ells acreditat com a residu zero"
    },
    "production": {
      "es": "No se ha iniciado impresión ni se han autorizado afirmaciones ambientales",
      "ca": "No s'ha iniciat la impressió ni s'han autoritzat afirmacions ambientals"
    }
  },
  "C-4304": {
    "client": "juliaC",
    "title": {
      "es": "650 invitaciones para encuentro solidario",
      "ca": "650 invitacions per a trobada solidària"
    },
    "spec": {
      "es": "Invitaciones A6 · 650 ud. · opción mate o estucada · reparto de lotes pendiente",
      "ca": "Invitacions A6 · 650 u. · opció mat o estucada · repartiment de lots pendent"
    },
    "status": {
      "es": "Solicitud abierta; hay dos opciones de papel, sin aprobación ni fecha de producción",
      "ca": "Sol·licitud oberta; hi ha dues opcions de paper, sense aprovació ni data de producció"
    },
    "due": {
      "es": "Sin fecha comprometida",
      "ca": "Sense data compromesa"
    },
    "file": "invitacions_ona_opcions.pdf",
    "fileInfo": {
      "es": "Se han solicitado muestras de papel y presupuesto; no consta elección definitiva",
      "ca": "S'han sol·licitat mostres de paper i pressupost; no consta cap elecció definitiva"
    },
    "production": {
      "es": "Todavía no existen prueba aprobada, pedido modificado ni salida de almacén",
      "ca": "Encara no hi ha cap prova aprovada, comanda modificada ni sortida de magatzem"
    }
  },
  "C-4305": {
    "client": "mariaC",
    "title": {
      "es": "200 manuales encuadernados",
      "ca": "200 manuals enquadernats"
    },
    "spec": {
      "es": "Manual A5 · 200 ud. · encuadernación fresada · portada mate",
      "ca": "Manual A5 · 200 u. · enquadernació fresada · portada mat"
    },
    "status": {
      "es": "Control de calidad conforme; cuatro paquetes de 50 listos para entregar",
      "ca": "Control de qualitat conforme; quatre paquets de 50 preparats per lliurar"
    },
    "due": {
      "es": "Recogida disponible a partir de las 13:00, pendiente de conformidad",
      "ca": "Recollida disponible a partir de les 13.00, pendent de conformitat"
    },
    "file": "albara_manuals_camins.pdf",
    "fileInfo": {
      "es": "Albarán interno: 4 paquetes × 50 manuales = 200. No consta firma de recepción",
      "ca": "Albarà intern: 4 paquets × 50 manuals = 200. No consta firma de recepció"
    },
    "production": {
      "es": "Trabajo terminado y empaquetado; entrega sin cerrar hasta acuse y observaciones",
      "ca": "Feina acabada i embalada; el lliurament no es tanca fins al justificant i les observacions"
    }
  },
  "C-4306": {
    "client": "tereC",
    "title": {
      "es": "950 programas para feria",
      "ca": "950 programes per a fira"
    },
    "spec": {
      "es": "A5 · 950 ud. · cuatro cajas etiquetadas 250/250/250/200",
      "ca": "A5 · 950 u. · quatre capses etiquetades 250/250/250/200"
    },
    "status": {
      "es": "Producción completa; expedición preparada, pero una etiqueta indica 250 en la caja de 200",
      "ca": "Producció completa; expedició preparada, però una etiqueta indica 250 a la capsa de 200"
    },
    "due": {
      "es": "Entrega a transportista aún no realizada",
      "ca": "Lliurament a transportista encara no fet"
    },
    "file": "expedicio_terra_etiquetes.pdf",
    "fileInfo": {
      "es": "Comprobación de contenido real: cajas 1–3 de 250 y caja 4 de 200; suma correcta 950",
      "ca": "Comprovació del contingut real: capses 1–3 de 250 i capsa 4 de 200; suma correcta 950"
    },
    "production": {
      "es": "Corregir la etiqueta de la caja 4 antes de firmar el albarán del transportista",
      "ca": "Corregir l'etiqueta de la capsa 4 abans de signar l'albarà del transportista"
    }
  },
  "C-4307": {
    "client": "silviaC",
    "title": {
      "es": "220 carpetas de bienvenida para hostal",
      "ca": "220 carpetes de benvinguda per a hostal"
    },
    "spec": {
      "es": "A4 plegada · 220 ud. · cartulina 300 g/m² · barniz parcial",
      "ca": "A4 plegada · 220 u. · cartolina 300 g/m² · vernís parcial"
    },
    "status": {
      "es": "Entrega efectuada; una carpeta presenta una arruga y hay observación pendiente",
      "ca": "Lliurament efectuat; una carpeta presenta una arruga i hi ha una observació pendent"
    },
    "due": {
      "es": "La entrega se realizó; revisión de la observación por acordar",
      "ca": "El lliurament s'ha fet; cal acordar la revisió de l'observació"
    },
    "file": "recepcio_hostal_observacions.pdf",
    "fileInfo": {
      "es": "Parte de entrega: 220 ud. recibidas; una unidad apartada por arruga, sin solución autorizada",
      "ca": "Part de lliurament: 220 u. rebudes; una unitat apartada per una arruga, sense solució autoritzada"
    },
    "production": {
      "es": "La clienta no ha firmado conformidad sin reservas; es necesario registrar su objeción",
      "ca": "La clienta no ha signat conformitat sense reserves; cal registrar l'objecció"
    }
  },
  "C-4308": {
    "client": "raulC",
    "title": {
      "es": "400 tarjetas de contacto corporativas",
      "ca": "400 targetes de contacte corporatives"
    },
    "spec": {
      "es": "85 × 55 mm · 400 ud. · dos alternativas: sin estucar o laminado mate",
      "ca": "85 × 55 mm · 400 u. · dues alternatives: sense estucar o plastificat mat"
    },
    "status": {
      "es": "Presupuestos alternativos pendientes de elección; una muestra por alternativa disponible",
      "ca": "Pressuposts alternatius pendents d'elecció; una mostra per alternativa disponible"
    },
    "due": {
      "es": "Entrega por definir tras elección",
      "ca": "Lliurament per determinar després de triar"
    },
    "file": "comparativa_targetes_linia.pdf",
    "fileInfo": {
      "es": "Las opciones tienen distinto tacto y posibilidad de anotar con bolígrafo; no hay precio final pactado",
      "ca": "Les opcions tenen tacte diferent i possibilitat distinta d'escriure amb bolígraf; no hi ha preu final pactat"
    },
    "production": {
      "es": "No iniciar producción sin opción seleccionada y arte final aprobado",
      "ca": "No iniciar la producció sense l'opció seleccionada i l'art final aprovat"
    }
  },
  "C-4309": {
    "client": "mireiaC",
    "title": {
      "es": "70 láminas de exposición",
      "ca": "70 làmines d'exposició"
    },
    "spec": {
      "es": "A2 · 70 ud. · papel artístico · prueba de color aprobada",
      "ca": "A2 · 70 u. · paper artístic · prova de color aprovada"
    },
    "status": {
      "es": "Entrega completa y conforme; ahora consulta sobre cambios de iluminación en sala",
      "ca": "Lliurament complet i conforme; ara hi ha consulta per canvis de llum a la sala"
    },
    "due": {
      "es": "Entrega realizada; sin incidencias abiertas",
      "ca": "Lliurament fet; sense incidències obertes"
    },
    "file": "lamines_claror_qualitat.pdf",
    "fileInfo": {
      "es": "Prueba validada con luz blanca neutra; el montaje final usa focos cálidos, lo que cambia la percepción",
      "ca": "Prova validada amb llum blanca neutra; el muntatge final usa focus càlids, cosa que canvia la percepció"
    },
    "production": {
      "es": "La calidad de impresión está conforme. No consta nueva tirada ni autorización de retoque de color",
      "ca": "La qualitat d'impressió és conforme. No consta cap nou tiratge ni autorització de retoc de color"
    }
  },
  "C-4310": {
    "client": "pauC",
    "title": {
      "es": "500 folletos para campaña vecinal",
      "ca": "500 fullets per a campanya veïnal"
    },
    "spec": {
      "es": "A5 · 500 ud. · color dos caras · corte final 148 × 210 mm",
      "ca": "A5 · 500 u. · color dues cares · tall final 148 × 210 mm"
    },
    "status": {
      "es": "Entregados; 30 unidades con un borde cortado irregular según fotografías",
      "ca": "Lliurats; 30 unitats amb el marge tallat irregular segons fotografies"
    },
    "due": {
      "es": "Reclamación recibida, todavía sin resolución ni reposición aprobada",
      "ca": "Reclamació rebuda, encara sense resolució ni reposició aprovada"
    },
    "file": "reclamacio_barri_imatges.pdf",
    "fileInfo": {
      "es": "Fotos recibidas de 30 folletos; falta cotejar muestra con partida de corte y albarán",
      "ca": "Fotografies rebudes de 30 fullets; manca contrastar mostra amb partida de tall i albarà"
    },
    "production": {
      "es": "Incidencia abierta a investigación de acabados; compartir datos mínimos con el equipo técnico",
      "ca": "Incidència oberta a investigació d'acabats; compartir les dades mínimes amb l'equip tècnic"
    }
  },
  "C-4311": {
    "client": "fatimaC",
    "title": {
      "es": "200 cartas plastificadas para horno",
      "ca": "200 cartes plastificades per a forn"
    },
    "spec": {
      "es": "A4 · 200 ud. · plastificado mate · bordes redondeados",
      "ca": "A4 · 200 u. · plastificat mat · cantonades arrodonides"
    },
    "status": {
      "es": "Entregadas hace dos semanas; la clienta informa que se despega una esquina en varios ejemplares",
      "ca": "Lliurades fa dues setmanes; la clienta informa que es desenganxa una cantonada en diversos exemplars"
    },
    "due": {
      "es": "Revisión de producto pendiente, sin respuesta de garantía confirmada",
      "ca": "Revisió de producte pendent, sense resposta de garantia confirmada"
    },
    "file": "garantia_cartes_salluna.pdf",
    "fileInfo": {
      "es": "Nota de incidencias: la clienta conserva cartas afectadas; no se ha verificado uso, defecto o fecha exacta",
      "ca": "Nota d'incidències: la clienta conserva cartes afectades; no s'han verificat ús, defecte ni data exacta"
    },
    "production": {
      "es": "Control técnico pendiente de examinar las muestras y las condiciones de entrega",
      "ca": "Control tècnic pendent d'examinar les mostres i les condicions de lliurament"
    }
  },
  "C-4312": {
    "client": "marcelC",
    "title": {
      "es": "600 entradas para torneo",
      "ca": "600 entrades per a torneig"
    },
    "spec": {
      "es": "Entradas numeradas 001–600 · 600 ud. · dos puntos de venta",
      "ca": "Entrades numerades 001–600 · 600 u. · dos punts de venda"
    },
    "status": {
      "es": "Archivo aprobado; la entidad aún debe repartir tiradas entre los dos puntos",
      "ca": "Arxiu aprovat; l'entitat encara ha de repartir els tiratges entre els dos punts"
    },
    "due": {
      "es": "Preparación sujeta a reparto confirmado",
      "ca": "Preparació condicionada a repartiment confirmat"
    },
    "file": "entrades_esport_nord_rangs.pdf",
    "fileInfo": {
      "es": "Propuesta: 350 entradas para taquilla principal y 250 para taquilla secundaria; total 600",
      "ca": "Proposta: 350 entrades per a taquilla principal i 250 per a taquilla secundària; total 600"
    },
    "production": {
      "es": "No distribuir códigos duplicados entre puntos; confirmar rangos antes de imprimir",
      "ca": "No repartir codis duplicats entre punts; confirmar rangs abans d'imprimir"
    }
  },
  "C-4313": {
    "client": "sofiaC",
    "title": {
      "es": "180 rótulos temporales para vivero",
      "ca": "180 rètols temporals per a viver"
    },
    "spec": {
      "es": "A5 rígido · 180 ud. · exposición exterior a lluvia y sol",
      "ca": "A5 rígid · 180 u. · exposició exterior a pluja i sol"
    },
    "status": {
      "es": "Comparativa de dos soportes; el cliente no ha confirmado vida útil prevista",
      "ca": "Comparativa de dos suports; el client no ha confirmat la vida útil prevista"
    },
    "due": {
      "es": "Presupuesto pendiente de soporte y condiciones de exposición",
      "ca": "Pressupost pendent de suport i condicions d'exposició"
    },
    "file": "retols_jardi_opcions.pdf",
    "fileInfo": {
      "es": "Ficha: cartón plastificado para interior vs soporte plástico exterior; duración exacta no acreditada",
      "ca": "Fitxa: cartó plastificat per a interior o suport plàstic per a exterior; durada exacta no acreditada"
    },
    "production": {
      "es": "Se requiere elección de material y aprobación de muestra antes de fabricar",
      "ca": "Cal triar material i aprovar mostra abans de fabricar"
    }
  },
  "C-4314": {
    "client": "emmaC",
    "title": {
      "es": "600 programas bilingües de teatro",
      "ca": "600 programes bilingües de teatre"
    },
    "spec": {
      "es": "A5 · 600 ud. · 300 ES y 300 CA por propuesta · papel 120 g/m²",
      "ca": "A5 · 600 u. · 300 ES i 300 CA proposats · paper 120 g/m²"
    },
    "status": {
      "es": "Prueba ES/CA pendiente de validar por la compañía; no hay conformidad definitiva",
      "ca": "Prova ES/CA pendent de validar per la companyia; no hi ha conformitat definitiva"
    },
    "due": {
      "es": "Por acordar tras revisión lingüística",
      "ca": "Per acordar després de revisió lingüística"
    },
    "file": "programes_teatre_revisio.pdf",
    "fileInfo": {
      "es": "La versión catalana omite un nombre de patrocinador; revisar aprobación de ambas versiones",
      "ca": "La versió catalana omet un nom de patrocinador; cal revisar l'aprovació d'ambdues versions"
    },
    "production": {
      "es": "La compañía debe revisar texto, reparto y prueba antes de impresión",
      "ca": "La companyia ha de revisar text, repartiment i prova abans d'imprimir"
    }
  },
  "C-4315": {
    "client": "rogerC",
    "title": {
      "es": "400 planos de visita accesibles",
      "ca": "400 plànols de visita accessibles"
    },
    "spec": {
      "es": "A3 doblado · 400 ud. · contraste elevado · versión tacto/lectura clara en estudio",
      "ca": "A3 plegat · 400 u. · contrast elevat · versió de tacte/lectura clara en estudi"
    },
    "status": {
      "es": "La entidad estudia varios formatos; se han recibido comentarios de usuarios",
      "ca": "L'entitat estudia diversos formats; s'han rebut comentaris d'usuaris"
    },
    "due": {
      "es": "Sin fecha aprobada de impresión",
      "ca": "Sense data aprovada d'impressió"
    },
    "file": "plano_museu_llums_observacions.pdf",
    "fileInfo": {
      "es": "Informe recibido: la leyenda es legible, pero el orden de las zonas confunde a algunas personas",
      "ca": "Informe rebut: la llegenda es llegeix bé, però l'ordre de les zones confon algunes persones"
    },
    "production": {
      "es": "No hay nuevo arte final; se necesita acordar estructura y probar recorrido",
      "ca": "No hi ha art final nou; cal acordar estructura i provar recorregut"
    }
  },
  "C-4316": {
    "client": "carmeC",
    "title": {
      "es": "400 vales regalo para librería",
      "ca": "400 vals regal per a llibreria"
    },
    "spec": {
      "es": "85 × 55 mm · 400 vales · papel natural · cantos rectos",
      "ca": "85 × 55 mm · 400 vals · paper natural · cantons rectes"
    },
    "status": {
      "es": "Entregados; 25 vales presentan manchas de tinta según muestra aportada",
      "ca": "Lliurats; 25 vals presenten taques de tinta segons la mostra aportada"
    },
    "due": {
      "es": "Reclamación en revisión; respuesta escrita todavía no emitida",
      "ca": "Reclamació en revisió; resposta escrita encara no enviada"
    },
    "file": "incidencia_vales_estiu.pdf",
    "fileInfo": {
      "es": "La clienta ha entregado fotografías y conserva 25 ejemplares; no consta examen técnico",
      "ca": "La clienta ha lliurat fotografies i conserva 25 exemplars; no consta examen tècnic"
    },
    "production": {
      "es": "No atribuir culpa sin revisión; registrar hechos y confirmar plazo de respuesta con el responsable",
      "ca": "No atribuir culpa sense revisió; registrar fets i confirmar termini de resposta amb el responsable"
    }
  }
};
 for(const [id,order] of Object.entries(orders)){
  if(AtCOS.Data.orders[id])throw Error('Duplicate collection-C order: '+id);
  if(!AtCOS.Data.clients[order.client])throw Error('Missing customer for '+id);
  AtCOS.Data.orders[id]=order;
 }
})();
