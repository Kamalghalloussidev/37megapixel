export const clients = [
  {
    id: 1,
    name: 'TechInnovate',
    logo: '/assets/clients/client-1.svg',
    category: 'Startup Tech',
    testimonial: 'Photos magnifiques et ambiance très pro mais détendue. Nos équipes ont adoré !',
    project: 'Séminaire annuel 2026'
  },
  {
    id: 2,
    name: 'Château de Valmer',
    logo: '/assets/clients/client-2.svg',
    category: 'Événementiel',
    testimonial: 'Un partenaire de confiance pour tous nos événements.',
    project: 'Mariages & Réceptions'
  },
  {
    id: 3,
    name: 'Loire Digital',
    logo: '/assets/clients/client-3.svg',
    category: 'Agence Digital',
    testimonial: 'Portraits corporate de qualité exceptionnelle.',
    project: 'Portraits équipe'
  },
  {
    id: 4,
    name: 'Hôtel Univers Tours',
    logo: '/assets/clients/client-4.svg',
    category: 'Hôtellerie',
    testimonial: 'Service impeccable et résultats à la hauteur.',
    project: 'Événements clients'
  },
  {
    id: 5,
    name: 'BioTech37',
    logo: '/assets/clients/client-5.svg',
    category: 'Biotechnologie',
    testimonial: 'Photos scientifiques et événements corporate.',
    project: 'Communication visuelle'
  },
  {
    id: 6,
    name: 'Wedding & Co',
    logo: '/assets/clients/client-6.svg',
    category: 'Wedding Planner',
    testimonial: 'Notre photographe partenaire préféré !',
    project: '20+ mariages'
  },
  {
    id: 7,
    name: 'Touraine Events',
    logo: '/assets/clients/client-7.svg',
    category: 'Événementiel',
    testimonial: 'Toujours réactifs et créatifs.',
    project: 'Événements B2B'
  },
  {
    id: 8,
    name: 'La Cave des Vignerons',
    logo: '/assets/clients/client-8.svg',
    category: 'Vins & Gastronomie',
    testimonial: 'Photos qui subliment nos produits.',
    project: 'Dégustations & Soirées'
  },
  {
    id: 9,
    name: 'Fitness Center Tours',
    logo: '/assets/clients/client-9.svg',
    category: 'Sport & Bien-être',
    testimonial: 'Portraits dynamiques et motivants.',
    project: 'Communication digitale'
  },
  {
    id: 10,
    name: 'Cabinet Avocats Associés',
    logo: '/assets/clients/client-10.svg',
    category: 'Services Professionnels',
    testimonial: 'Photos corporate élégantes et professionnelles.',
    project: 'Site web & Brochures'
  },
  {
    id: 11,
    name: 'Mairie de Tours',
    logo: '/assets/clients/client-11.svg',
    category: 'Institution',
    testimonial: 'Partenaire officiel pour événements municipaux.',
    project: 'Cérémonies officielles'
  },
  {
    id: 12,
    name: 'StartUp Factory',
    logo: '/assets/clients/client-12.svg',
    category: 'Incubateur',
    testimonial: 'Support photo pour toutes nos startups.',
    project: 'Pitch & Networking'
  }
]

// Fonction helper pour obtenir les clients par catégorie
export const getClientsByCategory = (category) => {
  return clients.filter(client => client.category === category)
}

// Fonction helper pour obtenir un nombre limité de clients (pour affichage)
export const getFeaturedClients = (limit = 8) => {
  return clients.slice(0, limit)
}
