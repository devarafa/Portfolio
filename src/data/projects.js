import organicStoreImage from '../assets/images/organic-store.webp';
import portfolioImage from '../assets/images/projects/portfolio-hub.svg';
import ecoWatchImage from '../assets/images/projects/eco-watch.svg';
import mednexusImage from '../assets/images/projects/mednexus.svg';
import gymSystemImage from '../assets/images/projects/gym-system.svg';

export const projectsContent = {
  title: 'Selected work',
  subtitle:
    'A selection of web applications, interfaces and team projects I have worked on.',
};

export const projects = [
  {
    id: 'eco-watch',
    monogram: 'EW',
    title: 'Eco Watch',
    tag: 'Live',
    note: 'React app that explores environmental change with real satellite data, map layers and a downloadable decision brief.',
    technologies: ['React', 'Vite', 'Leaflet', 'REST APIs'],
    image: ecoWatchImage,
    demo: 'https://eco-watch-flame.vercel.app',
    source: 'https://github.com/devarafa/Eco-Watch',
  },
  {
    id: 'mednexus',
    monogram: 'MN',
    title: 'MedNexus AI',
    tag: 'With team',
    note: 'Team project built with React and Vite to explore medical terminology, research and AI-assisted explanations.',
    technologies: ['React', 'Vite', 'REST API'],
    image: mednexusImage,
    demo: 'https://github.com/devarafa/MedNexus-AI',
    source: 'https://github.com/devarafa/MedNexus-AI',
  },
  {
    id: 'gym-membership',
    monogram: 'GS',
    title: 'Gym Membership',
    tag: 'Live',
    note: 'Gym membership and attendance system for managing members, subscriptions, check-ins and attendance reports.',
    technologies: ['System Design', 'Analysis'],
    image: gymSystemImage,
    demo: 'https://github.com/devarafa/Gym-Membership',
    source: 'https://github.com/devarafa/Gym-Membership',
  },
  {
    id: 'portfolio',
    monogram: 'PF',
    title: 'Personal Developer Portfolio',
    tag: 'Live',
    note: 'React portfolio built as the central hub for my work, experience and contact details.',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    image: portfolioImage,
    demo: 'https://github.com/devarafa/Portfolio',
    source: 'https://github.com/devarafa/Portfolio',
  },
  {
    id: 'organic-store',
    monogram: 'OS',
    title: 'Organic Store',
    tag: 'Live',
    note: 'Responsive storefront built with HTML, CSS, JavaScript and Bootstrap.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    image: organicStoreImage,
    demo: 'https://devarafa.github.io/organic-shop/',
    source: 'https://github.com/devarafa/organic-shop',
  },
];
