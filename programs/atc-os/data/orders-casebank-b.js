/* AtC/OS · Consistent fictitious orders for collection B. */
(()=>{
 'use strict';
 const orders={
  "B-4201": {
    "client": "neus",
    "title": {
      "es": "120 cuadernos A5 para una editorial",
      "ca": "120 quaderns A5 per a una editorial"
    },
    "spec": {
      "es": "A5 · 96 páginas previstas · 120 ejemplares · encuadernación fresada",
      "ca": "A5 · 96 pàgines previstes · 120 exemplars · enquadernació fresada"
    },
    "status": {
      "es": "Maqueta recibida con 94 páginas; faltan dos y aprobación de lomos.",
      "ca": "Maqueta rebuda amb 94 pàgines; en falten dues i falta aprovar els lloms."
    },
    "due": {
      "es": "Sin fecha firme hasta cerrar paginación y prueba.",
      "ca": "Sense data ferma fins a tancar paginació i prova."
    },
    "file": "quadern_cala_maqueta_v1.pdf",
    "fileInfo": {
      "es": "Vista previa: 94 páginas en lugar de las 96 acordadas; falta validar el lomo de la encuadernación fresada.",
      "ca": "Vista prèvia: 94 pàgines en lloc de les 96 acordades; manca validar el llom de l'enquadernació fresada."
    },
    "production": {
      "es": "En fase editorial y preimpresión. No hay pliegos impuestos ni encuadernación iniciada.",
      "ca": "En fase editorial i preimpressió. No hi ha plecs imposats ni enquadernació iniciada."
    }
  },
  "B-4202": {
    "client": "berta",
    "title": {
      "es": "240 etiquetas colgantes con código QR",
      "ca": "240 etiquetes penjants amb codi QR"
    },
    "spec": {
      "es": "60 × 90 mm · cartulina 250 g/m² · QR de 11 mm en fondo oscuro",
      "ca": "60 × 90 mm · cartolina 250 g/m² · QR d'11 mm damunt fons fosc"
    },
    "status": {
      "es": "Muestra del QR pendiente de validación de lectura sobre papel real.",
      "ca": "Mostra del QR pendent de validar-ne la lectura damunt paper real."
    },
    "due": {
      "es": "Entrega prevista tras prueba escaneada y aprobación; sin confirmación definitiva.",
      "ca": "Lliurament previst després de prova escanejada i aprovació; sense confirmació definitiva."
    },
    "file": "etiquetes_qr_saljub_v1.pdf",
    "fileInfo": {
      "es": "Código de 11 mm con contraste limitado en la muestra; no hay resultado de lectura aprobado.",
      "ca": "Codi d'11 mm amb contrast limitat a la mostra; no hi ha resultat de lectura aprovat."
    },
    "production": {
      "es": "La producción está bloqueada a la espera de una prueba de tamaño, contraste y lectura del QR.",
      "ca": "La producció està bloquejada fins a disposar d'una prova de mida, contrast i lectura del QR."
    }
  },
  "B-4203": {
    "client": "guillem",
    "title": {
      "es": "300 carteles A2 de tintas directas",
      "ca": "300 cartells A2 de tintes directes"
    },
    "spec": {
      "es": "A2 · dos tintas planas azul y magenta · posible dorado metalizado sin aprobar",
      "ca": "A2 · dues tintes planes blau i magenta · possible daurat metal·litzat sense aprovar"
    },
    "status": {
      "es": "Separaciones en revisión; propuesta de oro metalizado sin presupuesto ni prueba.",
      "ca": "Separacions en revisió; proposta de daurat metal·litzat sense pressupost ni prova."
    },
    "due": {
      "es": "Sin fecha hasta cerrar las tintas y autorizar la impresión.",
      "ca": "Sense data fins a tancar les tintes i autoritzar la impressió."
    },
    "file": "cartells_tintes_directes_v1.pdf",
    "fileInfo": {
      "es": "Propuesta de dos tintas directas con anotación opcional para tinta metálica; no presupuestada.",
      "ca": "Proposta de dues tintes directes amb anotació opcional de tinta metàl·lica; no pressupostada."
    },
    "production": {
      "es": "Preimpresión de separaciones abierta. No se ha aprobado una tercera tinta ni su coste.",
      "ca": "Preimpressió de separacions oberta. No s'ha aprovat una tercera tinta ni el cost."
    }
  },
  "B-4204": {
    "client": "rosa",
    "title": {
      "es": "350 planos de mano para un museo",
      "ca": "350 plànols de mà per a un museu"
    },
    "spec": {
      "es": "A4 plegado · papel 150 g/m² · leyenda con tipografía ampliada y buen contraste",
      "ca": "A4 plegat · paper 150 g/m² · llegenda amb tipografia ampliada i bon contrast"
    },
    "status": {
      "es": "Prueba inicial: leyenda a 8 pt y contraste escaso; revisión de accesibilidad abierta.",
      "ca": "Prova inicial: llegenda a 8 pt i contrast escàs; revisió d'accessibilitat oberta."
    },
    "due": {
      "es": "Pendiente de nueva prueba accesible antes de imprimir.",
      "ca": "Pendent de nova prova accessible abans d'imprimir."
    },
    "file": "plano_museu_accessibilitat_v1.pdf",
    "fileInfo": {
      "es": "En la muestra actual la leyenda utiliza 8 pt y gris claro; faltan revisión de legibilidad y aprobación.",
      "ca": "A la mostra actual la llegenda utilitza 8 pt i gris clar; falten revisió de llegibilitat i aprovació."
    },
    "production": {
      "es": "Bloqueado en prueba de diseño por problemas de lectura; no hay orden de impresión.",
      "ca": "Bloquejat a la prova de disseny per problemes de lectura; no hi ha ordre d'impressió."
    }
  },
  "B-4205": {
    "client": "biel",
    "title": {
      "es": "180 carpetas de presentación plegadas",
      "ca": "180 carpetes de presentació plegades"
    },
    "spec": {
      "es": "Cartón kraft 350 g/m² · 180 carpetas · hendido y bolsillo lateral",
      "ca": "Cartó kraft 350 g/m² · 180 carpetes · fes i butxaca lateral"
    },
    "status": {
      "es": "Prototipo inicial: se abre el pliegue al doblar; fibra y hendido pendientes de revisar.",
      "ca": "Prototip inicial: s'obre el plec en doblegar; fibra i fes pendents de revisar."
    },
    "due": {
      "es": "Pendiente de aprobación del prototipo y ajuste de producción.",
      "ca": "Pendent d'aprovació del prototip i ajust de producció."
    },
    "file": "carpeta_plegat_prototip_v1.pdf",
    "fileInfo": {
      "es": "Prototipo con agrietamiento en el pliegue exterior; comprobar sentido de fibra y hendido.",
      "ca": "Prototip amb clivellat al plec exterior; cal comprovar el sentit de fibra i el fes."
    },
    "production": {
      "es": "Prueba de plegado no conforme. No se puede iniciar tirada sin prototipo validado.",
      "ca": "Prova de plegatge no conforme. No es pot iniciar el tiratge sense prototip validat."
    }
  },
  "B-4206": {
    "client": "salma",
    "title": {
      "es": "300 postales A6 para floristería",
      "ca": "300 postals A6 per a floristeria"
    },
    "spec": {
      "es": "A6 · 300 unidades · tres mensajes distintos por determinar",
      "ca": "A6 · 300 unitats · tres missatges diferents per determinar"
    },
    "status": {
      "es": "Prueba con error «Bons festes»; cantidades por variante aún no decididas.",
      "ca": "Prova amb l'errada «Bons festes»; quantitats per variant encara no decidides."
    },
    "due": {
      "es": "Producción no autorizada hasta corrección y reparto por variantes.",
      "ca": "Producció no autoritzada fins a correcció i repartiment per variants."
    },
    "file": "postals_alzina_prova_v1.pdf",
    "fileInfo": {
      "es": "La prueba contiene «Bons festes», que debe corregirse a «Bones festes». Se esperan cantidades de cada mensaje.",
      "ca": "La prova conté «Bons festes», que s'ha de corregir a «Bones festes». S'esperen les quantitats de cada missatge."
    },
    "production": {
      "es": "Composición y tirada pendientes; los tres modelos y sus cantidades deben validarse.",
      "ca": "Composició i tiratge pendents; cal validar els tres models i les quantitats."
    }
  },
  "B-4207": {
    "client": "xisca",
    "title": {
      "es": "700 vales con numeración y condiciones",
      "ca": "700 vals amb numeració i condicions"
    },
    "spec": {
      "es": "700 vales 100 × 65 mm · códigos 001–700 · caducidad y condiciones por confirmar",
      "ca": "700 vals 100 × 65 mm · codis 001–700 · caducitat i condicions per confirmar"
    },
    "status": {
      "es": "Archivo de muestra sin fecha de caducidad; numeración pendiente de validación.",
      "ca": "Arxiu de mostra sense data de caducitat; numeració pendent de validació."
    },
    "due": {
      "es": "Pendiente de confirmar condiciones y revisar prueba numerada.",
      "ca": "Pendent de confirmar condicions i revisar la prova numerada."
    },
    "file": "vals_mercat_mostra_v1.pdf",
    "fileInfo": {
      "es": "El modelo muestra códigos de tres cifras pero no fija caducidad ni términos de uso.",
      "ca": "El model mostra codis de tres xifres però no fixa caducitat ni condicions d'ús."
    },
    "production": {
      "es": "No existe tirada autorizada: faltan las condiciones comerciales y el control de numeración.",
      "ca": "No hi ha tiratge autoritzat: manquen les condicions comercials i el control de numeració."
    }
  },
  "B-4208": {
    "client": "nil",
    "title": {
      "es": "400 folletos bilingües de Aula Oberta",
      "ca": "400 fullets bilingües d'Aula Oberta"
    },
    "spec": {
      "es": "A5 · 400 unidades · versiones ES y CA · diseño común",
      "ca": "A5 · 400 unitats · versions ES i CA · disseny comú"
    },
    "status": {
      "es": "Versión castellana revisada; traducción catalana v1 con dos párrafos pendientes.",
      "ca": "Versió castellana revisada; traducció catalana v1 amb dos paràgrafs pendents."
    },
    "due": {
      "es": "Sin fecha firme hasta cotejar ambas lenguas y aprobar nueva prueba.",
      "ca": "Sense data ferma fins a contrastar les dues llengües i aprovar la prova nova."
    },
    "file": "aulaoberta_bilingue_prova_v1.pdf",
    "fileInfo": {
      "es": "Prueba ES/CA: la versión catalana carece de los dos últimos párrafos del bloque informativo.",
      "ca": "Prova ES/CA: la versió catalana no inclou els dos darrers paràgrafs del bloc informatiu."
    },
    "production": {
      "es": "Preimpresión detenida hasta recibir traducción completa y validación de ambas versiones.",
      "ca": "Preimpressió aturada fins a rebre la traducció completa i validar ambdues versions."
    }
  },
  "B-4209": {
    "client": "gemma",
    "title": {
      "es": "500 fundas impresas para productos frágiles",
      "ca": "500 fundes impreses per a productes fràgils"
    },
    "spec": {
      "es": "Fundas de cartón impreso para tarros de vidrio · embalaje de transporte por definir",
      "ca": "Fundes de cartó imprès per a pots de vidre · embalatge de transport per determinar"
    },
    "status": {
      "es": "Diseño de funda disponible; prueba de resistencia al transporte no superada.",
      "ca": "Disseny de funda disponible; prova de resistència al transport no superada."
    },
    "due": {
      "es": "Pendiente de soluciones de protección, prueba y aprobación.",
      "ca": "Pendent de solucions de protecció, prova i aprovació."
    },
    "file": "funda_terral_prova_transport.pdf",
    "fileInfo": {
      "es": "Prueba de caída de maqueta: la funda decorativa no inmoviliza el tarro; requiere protección adicional.",
      "ca": "Prova de caiguda de maqueta: la funda decorativa no immobilitza el pot; requereix protecció addicional."
    },
    "production": {
      "es": "La funda gráfica no sustituye al embalaje de protección. Debe validarse la solución de transporte.",
      "ca": "La funda gràfica no substitueix l'embalatge de protecció. Cal validar la solució de transport."
    }
  },
  "B-4210": {
    "client": "adil",
    "title": {
      "es": "300 carteles risográficos bicolor",
      "ca": "300 cartells risogràfics bicolor"
    },
    "spec": {
      "es": "A3 · 300 ejemplares · cyan y magenta · sobreimpresión experimental",
      "ca": "A3 · 300 exemplars · cian i magenta · sobreimpressió experimental"
    },
    "status": {
      "es": "Prueba bicolor recibida con desplazamiento de registro aproximado de 2 mm.",
      "ca": "Prova bicolor rebuda amb desplaçament de registre aproximat de 2 mm."
    },
    "due": {
      "es": "La tirada espera aprobación de muestra y ajustes de registro.",
      "ca": "El tiratge espera aprovació de mostra i ajustos de registre."
    },
    "file": "cartell_riso_cromatica_prova.pdf",
    "fileInfo": {
      "es": "Prueba risográfica: dos tintas directas, zonas de sobreimpresión y variación de registro cercana a 2 mm.",
      "ca": "Prova risogràfica: dues tintes directes, zones de sobreimpressió i variació de registre propera a 2 mm."
    },
    "production": {
      "es": "Tirada pendiente de aprobación de muestra. Ajustar archivos o expectativas si las líneas requieren encaje preciso.",
      "ca": "Tiratge pendent d'aprovar la mostra. Cal ajustar fitxers o expectatives si les línies necessiten encaix precís."
    }
  },
  "B-4211": {
    "client": "elia",
    "title": {
      "es": "400 tarjetas de fidelización para cafetería",
      "ca": "400 targetes de fidelització per a cafeteria"
    },
    "spec": {
      "es": "85 × 55 mm · 400 tarjetas · soporte sin estucar para sello",
      "ca": "85 × 55 mm · 400 targetes · suport sense estucar per segellar"
    },
    "status": {
      "es": "Encargo terminado, controlado y recogido por la clienta; sin incidencias abiertas.",
      "ca": "Encàrrec acabat, verificat i recollit per la clienta; sense incidències obertes."
    },
    "due": {
      "es": "Entrega efectuada; seguimiento comercial opcional.",
      "ca": "Lliurament efectuat; seguiment comercial opcional."
    },
    "file": "targetes_llevant_qualitat.pdf",
    "fileInfo": {
      "es": "Control conforme: 400 tarjetas correctas, superficie apta para sello y recogida confirmada.",
      "ca": "Control conforme: 400 targetes correctes, superfície apta per segellar i recollida confirmada."
    },
    "production": {
      "es": "Producción finalizada y entrega cerrada. Es oportuno agradecer y preguntar por la experiencia.",
      "ca": "Producció acabada i lliurament tancat. És oportú agrair i demanar per l'experiència."
    }
  },
  "B-4212": {
    "client": "bernatB",
    "title": {
      "es": "200 guías impresas de lectura fácil",
      "ca": "200 guies impreses de lectura fàcil"
    },
    "spec": {
      "es": "A4 díptico · 200 unidades · texto de lectura fácil y tipografía ampliada",
      "ca": "A4 díptic · 200 unitats · text de lectura fàcil i tipografia ampliada"
    },
    "status": {
      "es": "Borrador v1 con letra de 9 pt y párrafos densos; revisión de lectura fácil sin aprobar.",
      "ca": "Esborrany v1 amb lletra de 9 pt i paràgrafs densos; revisió de lectura fàcil sense aprovar."
    },
    "due": {
      "es": "Pendiente de simplificación del texto y prueba de legibilidad.",
      "ca": "Pendent de simplificar el text i provar-ne la llegibilitat."
    },
    "file": "guia_lecturaclara_v1.pdf",
    "fileInfo": {
      "es": "Borrador con textos largos y cuerpo 9 pt. El equipo quiere una segunda versión con estructura más sencilla y cuerpo legible.",
      "ca": "Esborrany amb texts llargs i cos de 9 pt. L'equip vol una segona versió amb estructura més senzilla i cos llegible."
    },
    "production": {
      "es": "El diseño necesita revisión y prueba con lectores; todavía no está aprobado para impresión.",
      "ca": "El disseny necessita revisió i prova amb lectors; encara no està aprovat per imprimir."
    }
  }
};
 for(const [id,order] of Object.entries(orders)){
  if(AtCOS.Data.orders[id])throw Error('Duplicate case-bank B order: '+id);
  if(!AtCOS.Data.clients[order.client])throw Error('Missing customer for '+id);
  AtCOS.Data.orders[id]=order;
 }
})();
