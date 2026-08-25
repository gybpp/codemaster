export default [
  {
    id: 'pie-01', category: 'pietons', difficulty: 'facile',
    question: "Un piéton s'engage sur un passage piéton sans feu de signalisation. Vous devez :",
    answers: ["Continuer, il doit vous laisser passer", "Vous arrêter pour le laisser traverser", "Klaxonner pour qu'il se dépêche"],
    correct: 1,
    explanation: "Le piéton engagé ou qui manifeste clairement l'intention de traverser sur un passage piéton est prioritaire : le conducteur doit s'arrêter pour le laisser passer."
  },
  {
    id: 'pie-02', category: 'pietons', difficulty: 'moyen',
    question: "Vous tournez à un carrefour et des piétons traversent la voie que vous vous apprêtez à emprunter. Vous devez :",
    answers: ["Leur céder le passage avant de terminer votre manœuvre", "Passer devant eux car vous avez la priorité au carrefour", "Accélérer pour passer avant qu'ils ne s'engagent complètement"],
    correct: 0,
    explanation: "Même en tournant avec la priorité au carrefour, un conducteur doit toujours céder le passage aux piétons régulièrement engagés sur la voie qu'il va emprunter."
  },
  {
    id: 'pie-03', category: 'pietons', difficulty: 'facile',
    question: "Dans une zone de rencontre, les piétons sont :",
    answers: ["Interdits de circulation", "Prioritaires sur tous les véhicules, sauf les tramways", "Prioritaires uniquement sur les passages cloutés"],
    correct: 1,
    explanation: "Dans une zone de rencontre, la vitesse est limitée à 20 km/h et les piétons peuvent circuler sur toute la largeur de la voie, prioritaires sur les véhicules (sauf tramway)."
  },
  {
    id: 'pie-04', category: 'pietons', difficulty: 'moyen',
    question: "À proximité d'une école, aux heures d'entrée et de sortie, vous devez :",
    answers: ["Adapter votre conduite avec une prudence renforcée et une vitesse réduite", "Conduire normalement, les enfants doivent faire attention", "Klaxonner pour signaler votre présence"],
    correct: 0,
    explanation: "Les abords d'école sont des zones à risque élevé : il faut impérativement redoubler de prudence et réduire sa vitesse, les enfants pouvant traverser de façon imprévisible."
  },
  {
    id: 'pie-05', category: 'pietons', difficulty: 'difficile',
    question: "Un piéton traverse en dehors d'un passage protégé, loin de tout passage piéton. Le conducteur doit :",
    answers: ["L'ignorer puisqu'il n'a pas la priorité légale", "Rester prudent et tout mettre en œuvre pour éviter tout accident", "Accélérer pour le dissuader de traverser"],
    correct: 1,
    explanation: "Même sans priorité légale à cet endroit, le conducteur doit toujours rester prudent et faire tout son possible pour éviter un accident impliquant un piéton."
  },
  {
    id: 'pie-06', category: 'pietons', difficulty: 'facile',
    question: "Circuler ou stationner sur un trottoir avec un véhicule motorisé est :",
    answers: ["Autorisé si le trottoir est large", "Interdit, le trottoir étant réservé aux piétons", "Autorisé la nuit"],
    correct: 1,
    explanation: "Le trottoir est un espace réservé aux piétons : y circuler ou s'y garer avec un véhicule motorisé est interdit, sauf autorisation spécifique (livraison réglementée, etc.)."
  },
  {
    id: 'pie-07', category: 'pietons', difficulty: 'moyen',
    question: "Face à un passage piéton où le feu est vert pour les véhicules et rouge pour les piétons, ces derniers :",
    answers: ["Ont quand même la priorité s'ils sont déjà engagés", "Ne doivent pas traverser, les véhicules sont prioritaires", "Peuvent traverser sans regarder"],
    correct: 1,
    explanation: "Quand le feu piéton est rouge, les piétons ne doivent pas s'engager : les véhicules ont la priorité, tout en restant vigilants."
  },
  {
    id: 'pie-08', category: 'pietons', difficulty: 'moyen',
    question: "En l'absence de trottoir, un piéton isolé doit circuler :",
    answers: ["Au milieu de la chaussée", "En bordure de chaussée, généralement à gauche par rapport au sens de circulation", "N'importe où sur la voie"],
    correct: 1,
    explanation: "En l'absence de trottoir, un piéton isolé doit se déplacer en bordure de chaussée, en règle générale du côté gauche pour mieux voir les véhicules arriver en face."
  },
  {
    id: 'pie-09', category: 'pietons', difficulty: 'facile',
    image: 'pedestrian-crossing',
    question: "Un piéton s'engage sur le passage clouté devant votre véhicule. Que faites-vous ?",
    answers: ["Vous vous arrêtez pour le laisser traverser", "Vous accélérez légèrement pour passer avant lui", "Vous klaxonnez puis avancez"],
    correct: 0,
    explanation: "Dès qu'un piéton s'engage ou manifeste l'intention de s'engager sur un passage piéton, le conducteur doit s'arrêter pour le laisser traverser en sécurité."
  }
];
