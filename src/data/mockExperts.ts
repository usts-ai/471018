export interface Expert {
  id: string;
  nom: string;
  prenom: string;
  nationalite: string;
  langues: string[];
  specialite: string;
  experience: number;
  photo: string;
  description: string;
  documents: string[];
}

export const mockExperts: Expert[] = [
  {
    id: '1',
    nom: 'Dubois',
    prenom: 'Marie',
    nationalite: 'Française',
    langues: ['Français', 'Anglais', 'Espagnol'],
    specialite: 'Intelligence Artificielle',
    experience: 12,
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    description: 'Experte en intelligence artificielle et machine learning avec plus de 12 ans d\'expérience dans le développement de solutions innovantes.',
    documents: ['Recherche sur les réseaux de neurones', 'Applications pratiques de l\'IA']
  },
  {
    id: '2',
    nom: 'Schmidt',
    prenom: 'Hans',
    nationalite: 'Allemande',
    langues: ['Allemand', 'Anglais', 'Français'],
    specialite: 'Cybersécurité',
    experience: 15,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    description: 'Spécialiste en cybersécurité et protection des données, expert en audit de sécurité et gestion des risques.',
    documents: ['Guide de sécurité réseau', 'Protection des données personnelles']
  },
  {
    id: '3',
    nom: 'Martinez',
    prenom: 'Carlos',
    nationalite: 'Espagnole',
    langues: ['Espagnol', 'Anglais', 'Italien'],
    specialite: 'Blockchain',
    experience: 8,
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    description: 'Expert en technologies blockchain et cryptomonnaies, développeur de solutions décentralisées.',
    documents: ['Introduction à la blockchain', 'Smart contracts et applications']
  },
  {
    id: '4',
    nom: 'Chen',
    prenom: 'Wei',
    nationalite: 'Chinoise',
    langues: ['Chinois', 'Anglais', 'Japonais'],
    specialite: 'Data Science',
    experience: 10,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    description: 'Data scientist spécialisé en analyse prédictive et visualisation de données complexes.',
    documents: ['Analyse de données massives', 'Machine learning avancé']
  },
  {
    id: '5',
    nom: 'Johnson',
    prenom: 'Sarah',
    nationalite: 'Américaine',
    langues: ['Anglais', 'Français', 'Espagnol'],
    specialite: 'Cloud Computing',
    experience: 14,
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    description: 'Architecte cloud certifiée, experte en migration et optimisation d\'infrastructures cloud.',
    documents: ['Architecture cloud moderne', 'Migration vers le cloud']
  },
  {
    id: '6',
    nom: 'Rossi',
    prenom: 'Luca',
    nationalite: 'Italienne',
    langues: ['Italien', 'Anglais', 'Français'],
    specialite: 'DevOps',
    experience: 9,
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    description: 'Ingénieur DevOps spécialisé en automatisation, CI/CD et infrastructure as code.',
    documents: ['Pratiques DevOps modernes', 'Automatisation des déploiements']
  },
  {
    id: '7',
    nom: 'Tanaka',
    prenom: 'Yuki',
    nationalite: 'Japonaise',
    langues: ['Japonais', 'Anglais', 'Chinois'],
    specialite: 'IoT',
    experience: 11,
    photo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop',
    description: 'Expert en Internet des Objets et systèmes embarqués, développement de solutions connectées.',
    documents: ['Architecture IoT', 'Sécurité des objets connectés']
  },
  {
    id: '8',
    nom: 'Andersen',
    prenom: 'Erik',
    nationalite: 'Danoise',
    langues: ['Danois', 'Anglais', 'Allemand'],
    specialite: 'UX/UI Design',
    experience: 13,
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
    description: 'Designer UX/UI expérimenté, spécialisé en design d\'interfaces utilisateur modernes et accessibles.',
    documents: ['Principes de design UX', 'Accessibilité web']
  }
];

export const languesDisponibles = ['Français', 'Anglais', 'Espagnol', 'Allemand', 'Italien', 'Chinois', 'Japonais', 'Danois'];
export const nationalitesDisponibles = ['Française', 'Allemande', 'Espagnole', 'Chinoise', 'Américaine', 'Italienne', 'Japonaise', 'Danoise'];
