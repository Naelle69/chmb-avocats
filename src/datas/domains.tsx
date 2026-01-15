import type { Domain } from './types';

export const DOMAINS: Domain[] = [
  { 
    id: '1', 
    title: 'Droit des étrangers', 
    slug: 'etrangers', 
    icon: 'Globe', 
    description: 'Expertise reconnue dans l\'accompagnement de la diaspora et la mobilité internationale entre la France et le Gabon.' 
  },
  { id: '2', title: 'Droit immobilier', slug: 'immobilier', icon: 'Home', description: 'Sécurisation de vos transactions immobilières, gestion des baux et contentieux de la copropriété.' },
  { id: '3', title: 'Droit de la famille', slug: 'famille', icon: 'Users', description: 'Divorce, garde d\'enfants, successions internationales et protection des mineurs.' },
  { id: '4', title: 'Droit social', slug: 'social', icon: 'Briefcase', description: 'Défense des salariés et conseil aux entreprises en droit du travail.' },
  { id: '5', title: 'Droit pénal', slug: 'penal', icon: 'Scale', description: 'Assistance en garde à vue, défense devant les tribunaux correctionnels et d\'assises.' },
  { id: '6', title: 'Droit des sociétés', slug: 'societes', icon: 'Building', description: 'Constitution de sociétés, fusions-acquisitions et secrétariat juridique.' },
  { id: '7', title: 'Droit de l\'informatique', slug: 'informatique', icon: 'Cpu', description: 'Protection des données (RGPD), contrats IT et contentieux numérique.' }
];