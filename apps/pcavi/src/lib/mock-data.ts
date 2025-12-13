/**
 * Données mockées pour l'UI PCAVI
 * Ces données seront remplacées par des appels API
 */

import type { Depeche } from '@/components/depeches';

export const mockDepeches: Depeche[] = [
  {
    id: 1,
    titre: 'Communiqué sur la politique agricole nationale',
    statut: 'validee',
    entite: 'MINADER',
    signataire: 'Jean-Claude Mbede',
    date: '15 Jan 2025',
    categorie: 'Communiqué',
  },
  {
    id: 2,
    titre: 'Annonce réunion interministérielle secteur énergie',
    statut: 'a_valider',
    entite: 'MINEE',
    signataire: 'Marie Essomba',
    date: '14 Jan 2025',
    categorie: 'Annonce',
  },
  {
    id: 3,
    titre: 'Note de service n°245 - Organisation interne',
    statut: 'brouillon',
    entite: 'MINCOM',
    signataire: 'Pierre Atanga',
    date: '14 Jan 2025',
    categorie: 'Note de service',
  },
  {
    id: 4,
    titre: 'Rapport trimestriel Q4 2024 - Secteur santé',
    statut: 'soumise',
    entite: 'MINSANTE',
    signataire: 'Hélène Nkodo',
    date: '13 Jan 2025',
    categorie: 'Rapport',
  },
  {
    id: 5,
    titre: 'Directive sur la communication externe',
    statut: 'rejetee',
    entite: 'MINCOM',
    signataire: 'Paul Biya Jr',
    date: '12 Jan 2025',
    categorie: 'Directive',
  },
  {
    id: 6,
    titre: 'Circulaire budgétaire exercice 2025',
    statut: 'validee',
    entite: 'MINFI',
    signataire: 'Louis Kamga',
    date: '11 Jan 2025',
    categorie: 'Circulaire',
  },
  {
    id: 7,
    titre: 'Communiqué de presse - Visite officielle',
    statut: 'archivee',
    entite: 'MINREX',
    signataire: 'François Ondo',
    date: '10 Jan 2025',
    categorie: 'Communiqué',
  },
  {
    id: 8,
    titre: 'Décret portant nomination des directeurs',
    statut: 'a_valider',
    entite: 'SGG',
    signataire: 'Ferdinand Ngoh Ngoh',
    date: '09 Jan 2025',
    categorie: 'Décret',
  },
  {
    id: 9,
    titre: 'Arrêté fixant les modalités de recrutement',
    statut: 'soumise',
    entite: 'MINFOPRA',
    signataire: 'Joseph Dion Ngute',
    date: '08 Jan 2025',
    categorie: 'Arrêté',
  },
  {
    id: 10,
    titre: 'Note technique sur la digitalisation',
    statut: 'brouillon',
    entite: 'MINPOSTEL',
    signataire: 'Minette Libom',
    date: '07 Jan 2025',
    categorie: 'Note technique',
  },
];

export const getDepechesByStatus = (statut: Depeche['statut']) => {
  return mockDepeches.filter((d) => d.statut === statut);
};

