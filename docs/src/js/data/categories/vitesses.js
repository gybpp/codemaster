export default [
  {
    id: 'vit-01', category: 'vitesses', difficulty: 'facile',
    question: "Quelle est la vitesse maximale autorisée en agglomération, sauf signalisation contraire ?",
    answers: ["50 km/h", "70 km/h", "90 km/h"],
    correct: 0,
    explanation: "Sauf signalisation particulière (zone 30, zone de rencontre...), la vitesse est limitée à 50 km/h en agglomération."
  },
  {
    id: 'vit-02', category: 'vitesses', difficulty: 'moyen',
    question: "Hors agglomération, sur une route bidirectionnelle sans séparateur central, la vitesse maximale générale est :",
    answers: ["90 km/h", "80 km/h", "70 km/h"],
    correct: 1,
    explanation: "Depuis 2018, la vitesse maximale par défaut sur les routes bidirectionnelles sans séparateur central est fixée à 80 km/h (certains départements peuvent relever cette limite à 90 km/h sur des axes spécifiques, signalés en conséquence)."
  },
  {
    id: 'vit-03', category: 'vitesses', difficulty: 'moyen',
    question: "Sur une route à chaussées séparées par un terre-plein (hors autoroute), la vitesse maximale est :",
    answers: ["100 km/h", "110 km/h", "130 km/h"],
    correct: 1,
    explanation: "Sur les routes à chaussées séparées par un terre-plein central, la vitesse est limitée à 110 km/h par temps sec."
  },
  {
    id: 'vit-04', category: 'vitesses', difficulty: 'facile',
    question: "Sur autoroute, par temps sec, la vitesse maximale autorisée est :",
    answers: ["110 km/h", "120 km/h", "130 km/h"],
    correct: 2,
    explanation: "Sur autoroute et par temps sec, la vitesse maximale autorisée est de 130 km/h."
  },
  {
    id: 'vit-05', category: 'vitesses', difficulty: 'moyen',
    question: "Sur autoroute, par temps de pluie, la vitesse maximale autorisée passe à :",
    answers: ["110 km/h", "100 km/h", "90 km/h"],
    correct: 0,
    explanation: "En cas de pluie, la vitesse maximale sur autoroute est réduite à 110 km/h en raison de l'allongement des distances de freinage."
  },
  {
    id: 'vit-06', category: 'vitesses', difficulty: 'difficile',
    question: "En cas de brouillard ou de visibilité réduite à moins de 50 mètres, la vitesse est limitée à :",
    answers: ["50 km/h", "70 km/h", "90 km/h"],
    correct: 0,
    explanation: "Dès que la visibilité descend sous 50 mètres, la vitesse est limitée à 50 km/h, quelle que soit la route empruntée."
  },
  {
    id: 'vit-07', category: 'vitesses', difficulty: 'facile',
    question: "Dans une « zone 30 », la vitesse maximale autorisée est :",
    answers: ["30 km/h", "50 km/h", "20 km/h"],
    correct: 0,
    explanation: "Une zone 30 limite la vitesse des véhicules à 30 km/h, afin de favoriser la cohabitation avec les piétons et cyclistes."
  },
  {
    id: 'vit-08', category: 'vitesses', difficulty: 'difficile',
    question: "Un conducteur en permis probatoire roule sur autoroute par temps sec. Sa vitesse maximale est :",
    answers: ["130 km/h comme tout le monde", "110 km/h", "90 km/h"],
    correct: 1,
    explanation: "Les conducteurs en période probatoire doivent respecter des vitesses réduites : 110 km/h sur autoroute par temps sec (au lieu de 130 km/h)."
  },
  {
    id: 'vit-09', category: 'vitesses', difficulty: 'moyen',
    question: "Sur autoroute, la voie de gauche est réservée :",
    answers: ["À la circulation normale à toute vitesse", "Au dépassement, avant de revenir sur la voie de droite", "Aux véhicules lents"],
    correct: 1,
    explanation: "La voie de gauche sur autoroute est une voie de dépassement : une fois la manœuvre effectuée, il faut se rabattre sur la voie de droite."
  },
  {
    id: 'vit-10', category: 'vitesses', difficulty: 'facile',
    question: "Dans une « zone de rencontre », la vitesse est limitée à :",
    answers: ["20 km/h, avec priorité aux piétons", "30 km/h", "50 km/h"],
    correct: 0,
    explanation: "Dans une zone de rencontre, la vitesse est limitée à 20 km/h et les piétons sont prioritaires sur tous les autres usagers, sauf sur les tramways."
  }
];
