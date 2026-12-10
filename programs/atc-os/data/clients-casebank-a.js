/* AtC/OS · Fictional clients for the first 30-case collection. No real personal data. */
(()=>{
 'use strict';
 const clients={
  "lia": {
    "name": "Lia Cifre",
    "company": "Centre Cultural Far Blau",
    "email": "lia@farblau.example",
    "phone": "971 000 411",
    "emoji": "👩🏻",
    "color": "#417bb6",
    "handle": "@farblau"
  },
  "andreu": {
    "name": "Andreu Roca",
    "company": "Botiga Bruc",
    "email": "andreu@bruc.example",
    "phone": "971 000 412",
    "emoji": "👨🏽",
    "color": "#bc8352",
    "handle": "@botigabruc"
  },
  "mar": {
    "name": "Mar Vidal",
    "company": "Fundació Ona Oberta",
    "email": "mar@onaoberta.example",
    "phone": "971 000 413",
    "emoji": "👩🏽",
    "color": "#6395a8",
    "handle": "@onaoberta"
  },
  "nora": {
    "name": "Nora Pujol",
    "company": "Llibreria Bosc de Tinta",
    "email": "nora@boscdetinta.example",
    "phone": "971 000 414",
    "emoji": "👩🏼",
    "color": "#748b62",
    "handle": "@boscdetinta"
  },
  "eric": {
    "name": "Èric Soler",
    "company": "Roda Urbana",
    "email": "eric@rodaurbana.example",
    "phone": "971 000 415",
    "emoji": "👨🏻",
    "color": "#ae736e",
    "handle": "@rodaurbana"
  },
  "aina": {
    "name": "Aina Pons",
    "company": "Cooperativa Serral",
    "email": "aina@serral.example",
    "phone": "971 000 416",
    "emoji": "👩🏽",
    "color": "#6b9b70",
    "handle": "@coopserral"
  },
  "ot": {
    "name": "Ot Ferrer",
    "company": "Museu del Vent",
    "email": "ot@museudelvent.example",
    "phone": "971 000 417",
    "emoji": "👨🏼",
    "color": "#7d89bf",
    "handle": "@museudelvent"
  },
  "vera": {
    "name": "Vera Mir",
    "company": "Sabó Blau",
    "email": "vera@saboblau.example",
    "phone": "971 000 418",
    "emoji": "👩🏻",
    "color": "#ba8ca5",
    "handle": "@saboblau"
  },
  "joan": {
    "name": "Joan Aguiló",
    "company": "Forn Estel",
    "email": "joan@fornestel.example",
    "phone": "971 000 419",
    "emoji": "👨🏾",
    "color": "#a68264",
    "handle": "@fornestel"
  },
  "iris": {
    "name": "Iris Munt",
    "company": "Taller Tramunt",
    "email": "iris@tallertramunt.example",
    "phone": "971 000 420",
    "emoji": "👩🏼",
    "color": "#788cac",
    "handle": "@tallertramunt"
  },
  "pau": {
    "name": "Pau Mas",
    "company": "Club Esportiu Sud",
    "email": "pau@clubsud.example",
    "phone": "971 000 421",
    "emoji": "👨🏻",
    "color": "#a7796b",
    "handle": "@clubsud"
  },
  "mai": {
    "name": "Mai Ribas",
    "company": "Festival Relleu",
    "email": "mai@festivalrelleu.example",
    "phone": "971 000 422",
    "emoji": "👩🏽",
    "color": "#aa77ad",
    "handle": "@festivalrelleu"
  }
};
 for(const [id,client] of Object.entries(clients)){
  if(AtCOS.Data.clients[id])throw Error('Duplicate case-bank client: '+id);
  AtCOS.Data.clients[id]=client;
 }
})();
