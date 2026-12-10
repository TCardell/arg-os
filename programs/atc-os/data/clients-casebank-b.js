/* AtC/OS · Fictional clients in collection B. */
(()=>{
 'use strict';
 const clients={
  "neus": {
    "name": "Neus Bosch",
    "company": "Edicions Cala Nova",
    "email": "neus@edicionscalanova.example",
    "phone": "971 000 511",
    "emoji": "📚",
    "color": "#5b7d9c",
    "handle": "@edicionscalanova"
  },
  "berta": {
    "name": "Berta Cerdà",
    "company": "Ceràmica S'Aljub",
    "email": "berta@ceramicasaljub.example",
    "phone": "971 000 512",
    "emoji": "🏺",
    "color": "#b77a68",
    "handle": "@ceramicasaljub"
  },
  "guillem": {
    "name": "Guillem Perelló",
    "company": "Taller Estampa",
    "email": "guillem@tallerestampa.example",
    "phone": "971 000 513",
    "emoji": "🎨",
    "color": "#9a69b0",
    "handle": "@tallerestampa"
  },
  "rosa": {
    "name": "Rosa Gual",
    "company": "Espai Museu de Ponent",
    "email": "rosa@museuponent.example",
    "phone": "971 000 514",
    "emoji": "🏛️",
    "color": "#588b7a",
    "handle": "@museuponent"
  },
  "biel": {
    "name": "Biel Rosselló",
    "company": "Estudi Plegat",
    "email": "biel@estudiplegat.example",
    "phone": "971 000 515",
    "emoji": "📐",
    "color": "#a37657",
    "handle": "@estudiplegat"
  },
  "salma": {
    "name": "Salma Ferragut",
    "company": "Floristeria Alzina",
    "email": "salma@floristeriaalzina.example",
    "phone": "971 000 516",
    "emoji": "🌺",
    "color": "#c17291",
    "handle": "@floristeriaalzina"
  },
  "xisca": {
    "name": "Xisca Lliteres",
    "company": "Mercat de la Plaça",
    "email": "xisca@mercatplaca.example",
    "phone": "971 000 517",
    "emoji": "🧺",
    "color": "#85a760",
    "handle": "@mercatplaca"
  },
  "nil": {
    "name": "Nil Cardona",
    "company": "Aula Oberta",
    "email": "nil@aulaoberta.example",
    "phone": "971 000 518",
    "emoji": "🗣️",
    "color": "#6188be",
    "handle": "@aulaoberta"
  },
  "gemma": {
    "name": "Gemma Oliver",
    "company": "Comerç Terral",
    "email": "gemma@comercterral.example",
    "phone": "971 000 519",
    "emoji": "📦",
    "color": "#b68a62",
    "handle": "@comercterral"
  },
  "adil": {
    "name": "Adil Ferrer",
    "company": "Fira Cromàtica",
    "email": "adil@firacromatica.example",
    "phone": "971 000 520",
    "emoji": "🌀",
    "color": "#8a69bc",
    "handle": "@firacromatica"
  },
  "elia": {
    "name": "Èlia Rossinyol",
    "company": "Cafè Llevant",
    "email": "elia@cafellevant.example",
    "phone": "971 000 521",
    "emoji": "☕",
    "color": "#9e7a5a",
    "handle": "@cafellevant"
  },
  "bernatB": {
    "name": "Bernat Vives",
    "company": "Associació Lectura Clara",
    "email": "bernat@lecturaclara.example",
    "phone": "971 000 522",
    "emoji": "🧩",
    "color": "#629c9e",
    "handle": "@lecturaclara"
  }
};
 for(const [id,client] of Object.entries(clients)){
  if(AtCOS.Data.clients[id])throw Error('Duplicate case-bank B client: '+id);
  AtCOS.Data.clients[id]=client;
 }
})();
