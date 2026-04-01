import { 
  Globe, 
  ShoppingBag, 
  Code2, 
  Layout, 
  Search, 
  Settings, 
  Rocket,
  Trophy,
  Users
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'web-creation',
    icon: Globe,
    title: 'Création de Sites Web',
    description: 'Sites vitrines, corporate et landing pages responsive, ultra-rapides et optimisés SEO dès la conception.',
    link: '#contact'
  },
  {
    id: 'ecommerce',
    icon: ShoppingBag,
    title: 'Développement E-Commerce',
    description: 'Boutiques en ligne WooCommerce, Shopify et PrestaShop sur mesure avec intégration paiement CMI/PayPal.',
    link: '#contact'
  },
  {
    id: 'apps',
    icon: Code2,
    title: 'Applications Web Sur Mesure',
    description: 'Applications web Laravel/PHP, React et APIs REST adaptées à vos processus métier.',
    link: '#contact'
  },
  {
    id: 'wordpress',
    icon: Layout,
    title: 'WordPress & CMS',
    description: 'Thèmes WordPress sur mesure, plugins, WooCommerce et maintenance complète.',
    link: '#contact'
  },
  {
    id: 'seo',
    icon: Search,
    title: 'Référencement SEO',
    description: 'Audit SEO technique, optimisation on-page, stratégie de contenu et amélioration des Core Web Vitals.',
    link: '#contact'
  },
  {
    id: 'maintenance',
    icon: Settings,
    title: 'Maintenance & Support',
    description: 'Mises à jour régulières, sauvegardes automatiques et support technique réactif 7j/7.',
    link: '#contact'
  }
];

export const STATS = [
  { icon: Rocket, value: '17+', label: "Années d'expérience" },
  { icon: Trophy, value: '150+', label: 'Projets réalisés' },
  { icon: Users, value: '98.5%', label: 'Satisfaction client' }
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Mahali.ma – Marketplace',
    description: 'Une marketplace sécurisée permettant aux entreprises de créer et gérer leur propre boutique.',
    image: 'https://picsum.photos/seed/marketplace/800/600',
    tags: ['Marketplace', 'E-commerce', 'Laravel'],
    link: 'https://sto-nine.vercel.app/'
  },
  {
    id: 2,
    title: 'ILUMIO – Éclairage',
    description: 'Site e-commerce dédié à la vente de solutions d’éclairage décoratif et technique.',
    image: 'https://picsum.photos/seed/lighting/800/600',
    tags: ['WooCommerce', 'Design', 'Retail'],
    link: 'https://espace-xi.vercel.app/'
  },
  {
    id: 3,
    title: 'Dr Fahmi Yassine',
    description: 'Site web professionnel et multilingue présentant l’approche médicale du Dr Fahmi Yassine.',
    image: 'https://picsum.photos/seed/medical/800/600',
    tags: ['Medical', 'Multilingual', 'SEO'],
    link: 'https://dr-fahmi.vercel.app/'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "Amine a développé notre plateforme e-commerce en un temps record. Le site est rapide et facile à gérer. +40% de trafic organique en 6 mois.",
    author: "Karim Benali",
    company: "Massinart · Casablanca",
    rating: 5
  },
  {
    id: 2,
    text: "Très professionnel, à l'écoute et réactif. Le site web livré dépasse nos attentes en termes de design et de performances SEO.",
    author: "Sara El Mansouri",
    company: "BIMCO Maroc · Rabat",
    rating: 5
  },
  {
    id: 3,
    text: "Amine a su transformer notre vision en une application web Laravel robuste et évolutive. Un développeur de confiance.",
    author: "Youssef Tahiri",
    company: "Darija Digital · Marrakech",
    rating: 5
  }
];

export const FAQS = [
  {
    question: "Intervenez-vous dans toutes les villes du Maroc ?",
    answer: "Oui, je travaille avec des clients dans tout le Maroc — Casablanca, Rabat, Marrakech, Tanger, Agadir, etc. Je propose le travail 100% à distance."
  },
  {
    question: "Quel est le délai moyen pour créer un site web ?",
    answer: "1 à 2 semaines pour un site vitrine, 2 à 4 semaines pour un e-commerce, et 4 à 12 semaines pour une application sur mesure."
  },
  {
    question: "Le SEO est-il inclus ?",
    answer: "Oui, le SEO technique est intégré dès la conception : balises optimisées, structure Hn, vitesse et Core Web Vitals."
  }
];
