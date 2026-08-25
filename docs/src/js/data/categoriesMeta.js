// Métadonnées des catégories : icône, libellé, niveau de déblocage (0 = débloqué dès le départ)
export const CATEGORIES_META = {
  signalisation:  { icon: '🚦', label: 'Signalisation',            unlockLevel: 0 },
  priorites:      { icon: '🛑', label: 'Priorités',                unlockLevel: 0 },
  vitesses:       { icon: '⚡', label: 'Vitesses',                 unlockLevel: 0 },
  comportement:   { icon: '🚗', label: 'Comportement du conducteur', unlockLevel: 0 },
  alcool:         { icon: '🍺', label: 'Alcool / stupéfiants',     unlockLevel: 1 },
  telephone:      { icon: '📱', label: 'Téléphone',                unlockLevel: 1 },
  stationnement:  { icon: '🅿️', label: 'Stationnement',            unlockLevel: 1 },
  autoroute:      { icon: '🛣️', label: 'Autoroute',               unlockLevel: 2 },
  meteo:          { icon: '🌧️', label: 'Météo et visibilité',     unlockLevel: 2 },
  prioritaires:   { icon: '🚑', label: 'Véhicules prioritaires',   unlockLevel: 2 },
  pietons:        { icon: '🚶', label: 'Piétons',                  unlockLevel: 3 },
  cyclistes:      { icon: '🚲', label: 'Cyclistes',                unlockLevel: 3 },
  vehicule:       { icon: '🔧', label: 'Véhicule',                 unlockLevel: 3 },
  securite:       { icon: '🛡️', label: 'Sécurité',                unlockLevel: 4 }
};

export const MIXTE_KEY = 'mixte';
