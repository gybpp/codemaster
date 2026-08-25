import signalisation from './categories/signalisation.js';
import priorites from './categories/priorites.js';
import vitesses from './categories/vitesses.js';
import comportement from './categories/comportement.js';
import alcool from './categories/alcool.js';
import telephone from './categories/telephone.js';
import stationnement from './categories/stationnement.js';
import autoroute from './categories/autoroute.js';
import meteo from './categories/meteo.js';
import prioritaires from './categories/prioritaires.js';
import pietons from './categories/pietons.js';
import cyclistes from './categories/cyclistes.js';
import vehicule from './categories/vehicule.js';
import securite from './categories/securite.js';

// Pour ajouter de nouvelles questions : créez/éditez un fichier dans src/js/data/categories/
// puis ajoutez-le ici. Chaque question doit respecter la forme :
// { id, category, difficulty: 'facile'|'moyen'|'difficile', question, image?, answers: [a,b,c], correct: 0|1|2, explanation }

export const QUESTIONS_BY_CATEGORY = {
  signalisation, priorites, vitesses, comportement, alcool, telephone,
  stationnement, autoroute, meteo, prioritaires, pietons, cyclistes, vehicule, securite
};

export const ALL_QUESTIONS = Object.values(QUESTIONS_BY_CATEGORY).flat();

export function getQuestionsForCategory(categoryKey) {
  if (categoryKey === 'mixte') return ALL_QUESTIONS;
  return QUESTIONS_BY_CATEGORY[categoryKey] || [];
}
