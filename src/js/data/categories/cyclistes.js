export default [
  {
    id: 'cyc-01', category: 'cyclistes', difficulty: 'facile',
    question: "En agglomération, la distance latérale minimale à respecter pour dépasser un cycliste est de :",
    answers: ["0,5 mètre", "1 mètre", "2 mètres"],
    correct: 1,
    explanation: "En agglomération, tout véhicule doit laisser une distance latérale d'au moins 1 mètre lors du dépassement d'un cycliste."
  },
  {
    id: 'cyc-02', category: 'cyclistes', difficulty: 'moyen',
    question: "Hors agglomération, la distance latérale minimale pour dépasser un cycliste est de :",
    answers: ["1 mètre", "1,5 mètre", "3 mètres"],
    correct: 1,
    explanation: "Hors agglomération, où les vitesses sont plus élevées, la distance latérale minimale de dépassement d'un cycliste est portée à 1,5 mètre."
  },
  {
    id: 'cyc-03', category: 'cyclistes', difficulty: 'difficile',
    question: "Un panonceau « cédez le passage cycliste » sous un feu tricolore permet à un cycliste :",
    answers: ["De franchir le feu rouge dans la direction indiquée, en cédant le passage aux autres usagers", "De s'arrêter obligatoirement même au vert", "De rouler à contresens"],
    correct: 0,
    explanation: "Ce panonceau autorise les cyclistes à franchir le feu rouge dans la direction indiquée par la flèche, à condition de céder le passage aux autres usagers prioritaires (piétons compris)."
  },
  {
    id: 'cyc-04', category: 'cyclistes', difficulty: 'moyen',
    question: "Un « sas vélo » matérialisé au sol devant un feu tricolore est :",
    answers: ["Un espace réservé aux cyclistes, où les véhicules motorisés doivent s'arrêter derrière la ligne", "Un espace commun où tout le monde peut s'arrêter", "Réservé au stationnement des vélos"],
    correct: 0,
    explanation: "Le sas vélo permet aux cyclistes de se positionner en avant des autres véhicules au feu rouge, en toute sécurité. Les véhicules motorisés doivent impérativement s'arrêter derrière la ligne d'effet du sas."
  },
  {
    id: 'cyc-05', category: 'cyclistes', difficulty: 'facile',
    question: "Une piste cyclable est-elle accessible aux véhicules motorisés ?",
    answers: ["Oui, en cas de circulation dense", "Non, elle est réservée aux cyclistes (sauf exception signalée)", "Oui, mais uniquement aux deux-roues motorisés"],
    correct: 1,
    explanation: "Les pistes cyclables sont réservées aux cycles, sauf exception explicitement signalée : les véhicules motorisés ne doivent ni y circuler ni s'y arrêter."
  },
  {
    id: 'cyc-06', category: 'cyclistes', difficulty: 'moyen',
    question: "Deux cyclistes peuvent-ils circuler côte à côte (de front) sur la chaussée ?",
    answers: ["Non, c'est toujours interdit", "Oui, mais ils doivent se mettre en file simple si un véhicule veut dépasser ou si la circulation l'exige", "Oui, uniquement sur autoroute"],
    correct: 1,
    explanation: "Les cyclistes peuvent circuler à deux de front, mais doivent se replacer en file simple dès que les conditions de circulation l'imposent, notamment pour faciliter un dépassement en sécurité."
  },
  {
    id: 'cyc-07', category: 'cyclistes', difficulty: 'facile',
    question: "Un cycliste doit-il respecter les feux tricolores et panneaux STOP ?",
    answers: ["Non, ces règles ne concernent que les véhicules motorisés", "Oui, un cycliste est soumis aux mêmes règles de signalisation que les autres usagers", "Seulement en agglomération"],
    correct: 1,
    explanation: "Le cycliste est un usager de la route à part entière et doit respecter la signalisation (feux, stops, sens interdits...), sauf dérogation explicitement signalée."
  },
  {
    id: 'cyc-08', category: 'cyclistes', difficulty: 'moyen',
    question: "Avant de dépasser un cycliste alors qu'un véhicule arrive en face, un conducteur doit :",
    answers: ["Se rabattre légèrement vers le cycliste pour laisser de la place au véhicule d'en face", "Attendre que la voie soit dégagée pour dépasser en toute sécurité, en conservant la distance latérale requise", "Klaxonner et dépasser rapidement"],
    correct: 1,
    explanation: "Il ne faut jamais réduire la distance de sécurité avec un cycliste pour un croisement : mieux vaut patienter et dépasser uniquement lorsque la voie est totalement dégagée."
  }
];
