export default [
  {
    id: 'alc-01', category: 'alcool', difficulty: 'facile',
    question: "Quel est le taux d'alcoolémie maximal autorisé pour un conducteur titulaire du permis depuis plus de 3 ans ?",
    answers: ["0,2 g/L de sang", "0,5 g/L de sang", "0,8 g/L de sang"],
    correct: 1,
    explanation: "Le taux légal maximal est de 0,5 gramme d'alcool par litre de sang (soit 0,25 mg par litre d'air expiré) pour les conducteurs expérimentés."
  },
  {
    id: 'alc-02', category: 'alcool', difficulty: 'moyen',
    question: "Pour un conducteur en permis probatoire (moins de 3 ans de permis), le taux d'alcoolémie maximal autorisé est :",
    answers: ["0,5 g/L de sang, comme tout le monde", "0,2 g/L de sang", "0 g/L de sang strictement"],
    correct: 1,
    explanation: "Les conducteurs novices en période probatoire sont soumis à un taux plus strict de 0,2 g/L de sang, soit quasiment une tolérance zéro."
  },
  {
    id: 'alc-03', category: 'alcool', difficulty: 'facile',
    question: "Concernant la conduite après consommation de stupéfiants, la règle est :",
    answers: ["Tolérance jusqu'à un petit seuil, comme l'alcool", "Tolérance zéro : toute trace détectée est sanctionnée", "Autorisé si le conducteur se sent en état de conduire"],
    correct: 1,
    explanation: "La conduite après usage de stupéfiants est interdite en toutes circonstances : la loi applique une tolérance zéro, sans seuil minimal."
  },
  {
    id: 'alc-04', category: 'alcool', difficulty: 'moyen',
    question: "Refuser de se soumettre à un contrôle de dépistage d'alcool ou de stupéfiants est :",
    answers: ["Sans conséquence si on n'a rien à se reprocher", "Un délit, sanctionné comme la conduite en état d'ivresse", "Simplement déconseillé"],
    correct: 1,
    explanation: "Le refus de se soumettre aux vérifications est un délit passible de sanctions similaires à celles encourues pour conduite en état d'ivresse (amende, suspension de permis, voire emprisonnement)."
  },
  {
    id: 'alc-05', category: 'alcool', difficulty: 'difficile',
    question: "Un taux d'alcoolémie égal ou supérieur à 0,8 g/L de sang constitue :",
    answers: ["Une simple contravention", "Un délit pouvant entraîner amende, suspension voire annulation du permis", "Une infraction sans incidence sur le permis"],
    correct: 1,
    explanation: "Au-delà de 0,8 g/L de sang, la conduite en état d'ivresse est un délit : elle peut entraîner une amende importante, une suspension ou annulation du permis, et des poursuites pénales."
  },
  {
    id: 'alc-06', category: 'alcool', difficulty: 'moyen',
    question: "Un taux d'alcoolémie compris entre 0,5 et 0,8 g/L de sang entraîne notamment :",
    answers: ["Aucun retrait de points", "Un retrait de 6 points sur le permis", "Un retrait de 12 points systématique"],
    correct: 1,
    explanation: "Cette infraction, qualifiée de contravention de 4e classe, entraîne un retrait de 6 points, une amende et parfois une suspension du permis."
  },
  {
    id: 'alc-07', category: 'alcool', difficulty: 'facile',
    question: "L'alcool a pour effet sur la conduite de :",
    answers: ["Réduire le champ visuel et allonger le temps de réaction", "Améliorer la concentration", "N'avoir aucun effet à faible dose"],
    correct: 0,
    explanation: "Même à faible dose, l'alcool réduit le champ visuel, ralentit les réflexes et donne une fausse confiance en soi, augmentant fortement le risque d'accident."
  },
  {
    id: 'alc-08', category: 'alcool', difficulty: 'moyen',
    question: "Après une soirée arrosée, la meilleure solution pour rentrer en sécurité est :",
    answers: ["Boire un café fort pour dessoûler rapidement", "Désigner un conducteur sobre (« capitaine de soirée ») ou attendre l'élimination complète de l'alcool", "Rouler doucement pour compenser"],
    correct: 1,
    explanation: "Ni le café, ni une douche froide n'accélèrent l'élimination de l'alcool par l'organisme. Seul le temps permet d'éliminer l'alcool ; désigner un conducteur sobre à l'avance reste la solution la plus sûre."
  },
  {
    id: 'alc-09', category: 'alcool', difficulty: 'difficile',
    question: "L'association alcool et fatigue au volant a pour effet :",
    answers: ["D'annuler les effets négatifs de l'alcool", "D'amplifier les risques, les effets se cumulant", "De n'avoir aucun impact supplémentaire"],
    correct: 1,
    explanation: "La fatigue amplifie les effets négatifs de l'alcool (temps de réaction, vigilance), rendant la conduite encore plus dangereuse."
  },
  {
    id: 'alc-10', category: 'alcool', difficulty: 'moyen',
    question: "Un éthylotest anti-démarrage peut être imposé à un conducteur :",
    answers: ["Jamais, cela n'existe pas en France", "Notamment après certaines infractions liées à l'alcool, comme alternative ou complément à une sanction", "Uniquement pour les véhicules de société"],
    correct: 1,
    explanation: "L'éthylotest anti-démarrage (EAD) peut être imposé, notamment dans le cadre d'aménagements de peine, empêchant le démarrage du véhicule si le taux d'alcool dépasse le seuil autorisé."
  }
];
