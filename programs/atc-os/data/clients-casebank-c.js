/* AtC/OS · Contacts for the final C collection. */
(()=>{
 'use strict';
 const clients={
  "claraC": {
    "name": "Clara Morant",
    "company": "Biblioteca del Pont",
    "email": "clara@bibliotecadelpont.example",
    "phone": "971 000 600",
    "emoji": "📖",
    "color": "#557d97",
    "handle": "@bibliotecadelpont"
  },
  "felipC": {
    "name": "Felip Roca",
    "company": "Taller Nou Nord",
    "email": "felip@tallernounord.example",
    "phone": "971 000 601",
    "emoji": "🎨",
    "color": "#7b8fa6",
    "handle": "@tallernounord"
  },
  "aminC": {
    "name": "Amin Sastre",
    "company": "Cooperativa Baladre",
    "email": "amin@cooperativabaladre.example",
    "phone": "971 000 602",
    "emoji": "🌿",
    "color": "#a5885c",
    "handle": "@coopbaladre"
  },
  "juliaC": {
    "name": "Júlia Rossell",
    "company": "Associació Ona Viva",
    "email": "julia@ona-viva.example",
    "phone": "971 000 603",
    "emoji": "🌊",
    "color": "#7ca9a2",
    "handle": "@onaviva"
  },
  "mariaC": {
    "name": "Maria Fuster",
    "company": "Editorial Camins",
    "email": "maria@editorialcamins.example",
    "phone": "971 000 604",
    "emoji": "📘",
    "color": "#8e719b",
    "handle": "@editorialcamins"
  },
  "tereC": {
    "name": "Teresa Pons",
    "company": "Fira de la Terra",
    "email": "tere@firadelaterra.example",
    "phone": "971 000 605",
    "emoji": "🎪",
    "color": "#b78050",
    "handle": "@firaterra"
  },
  "silviaC": {
    "name": "Sílvia Vidal",
    "company": "Hostal Puig Blau",
    "email": "silvia@hostalpuigblau.example",
    "phone": "971 000 606",
    "emoji": "🏨",
    "color": "#6f9ca6",
    "handle": "@hostalpuigblau"
  },
  "raulC": {
    "name": "Raül Suau",
    "company": "Estudi Línia",
    "email": "raul@estudilinia.example",
    "phone": "971 000 607",
    "emoji": "📐",
    "color": "#c0798b",
    "handle": "@estudilinia"
  },
  "mireiaC": {
    "name": "Mireia Bosch",
    "company": "Galeria Claror",
    "email": "mireia@galeriaclaror.example",
    "phone": "971 000 608",
    "emoji": "🖼️",
    "color": "#928675",
    "handle": "@galeriaclaror"
  },
  "pauC": {
    "name": "Pau Mestre",
    "company": "Associació Barri Viu",
    "email": "pau@barriviu.example",
    "phone": "971 000 609",
    "emoji": "🏘️",
    "color": "#7c9164",
    "handle": "@barriviu"
  },
  "fatimaC": {
    "name": "Fàtima Llompart",
    "company": "Forn Sa Lluna",
    "email": "fatima@fornsalluna.example",
    "phone": "971 000 610",
    "emoji": "🥖",
    "color": "#bb8566",
    "handle": "@fornsalluna"
  },
  "marcelC": {
    "name": "Marcel Llabrés",
    "company": "Equip Esportiu Nord",
    "email": "marcel@esportiunord.example",
    "phone": "971 000 611",
    "emoji": "🏅",
    "color": "#5b7fb6",
    "handle": "@esportiunord"
  },
  "sofiaC": {
    "name": "Sofia Campos",
    "company": "Centre Jardí Obert",
    "email": "sofia@jardiobert.example",
    "phone": "971 000 612",
    "emoji": "🌱",
    "color": "#6eaa7a",
    "handle": "@jardiobert"
  },
  "emmaC": {
    "name": "Emma Duran",
    "company": "Cercle de Teatre",
    "email": "emma@cercledeteatre.example",
    "phone": "971 000 613",
    "emoji": "🎭",
    "color": "#b36c8f",
    "handle": "@cercledeteatre"
  },
  "rogerC": {
    "name": "Roger Serra",
    "company": "Museu de la Llum",
    "email": "roger@museudelallum.example",
    "phone": "971 000 614",
    "emoji": "🏛️",
    "color": "#8d80af",
    "handle": "@museudelallum"
  },
  "carmeC": {
    "name": "Carme Ferrer",
    "company": "Llibreria Estiu",
    "email": "carme@llibreriaestiu.example",
    "phone": "971 000 615",
    "emoji": "📚",
    "color": "#ba9a5d",
    "handle": "@llibreriaestiu"
  }
};
 for(const [id,client] of Object.entries(clients)){
  if(AtCOS.Data.clients[id])throw Error('Duplicate collection-C customer: '+id);
  AtCOS.Data.clients[id]=client;
 }
})();
