/**
 * Informations BsdEpower.
 * Règle : toute donnée non confirmée vaut `null` → l'interface affiche « À renseigner ».
 */
const envUrl = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_SITE_URL : '';

export const COMPANY = {
  name: 'BsdEpower',
  url: (envUrl || 'https://bsdepower.com').replace(/\/$/, ''), // domaine À CONFIRMER
  baseline: 'Batteries hybrides : vente, réparation, remplacement',
  area: 'France métropolitaine',

  contact: {
    phone: '+33259509360',
    phoneLabel: '02 59 50 93 60',
    email: 'bsdepower@gmail.com',
    workshop: null, // { street, postalCode, city } – atelier de réparation
    hours: null,
  },

  // Conditions commerciales et opérationnelles – à définir par l'entreprise.
  terms: {
    shipping: null, // livraison des batteries (transport réglementé)
    repairLogistics: null, // comment la batterie du client rejoint l'atelier (dépôt, enlèvement…)
    installation: null, // zones et modalités de pose (atelier, mobile, partenaires)
    payment: null,
    coreReturn: null, // reprise / consigne de l'ancienne batterie
    repairLeadTime: null,
    warranty: "12 à 24 mois selon la batterie et l'intervention",
  },

  legal: {
    companyName: null,
    legalForm: null,
    capital: null,
    siren: null,
    rcs: null,
    vat: null,
    headOffice: null,
    director: null,
    host: null, // { name, address, phone }
    mediator: null,
  },
};

export const TBD = 'Précisé sur devis';
