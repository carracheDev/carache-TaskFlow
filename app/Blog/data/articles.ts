// 📋 DONNÉES ARTICLES



 
export interface articles {
  id:number,
  title:string;
  excerpt:string;
  category:string;
  author:string;
  role:string;
  avatar:string;
  data:string;
  readtime:number;
  image:string;
  slug:string;

}



export const articles = [
    {
      id: 1,
      title: "Comment gérer 10 projets en même temps",
      excerpt: "Découvrez les meilleures pratiques pour jongler entre plusieurs projets sans perdre la tête.",
      category: "Productivité",
      author: "Sarah Martin",
      role: "Product Manager",
      avatar: "SM",
      date: "2025-03-12",
      readTime: "8 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%237C3AED' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3EGérer 10 Projets%3C/text%3E%3C/svg%3E",
      slug: "gerer-10-projets"
    },
    {
      id: 2,
      title: "5 astuces pour améliorer la collaboration d'équipe",
      excerpt: "Les secrets des équipes high-performance pour une meilleure communication et productivité.",
      category: "Collaboration",
      author: "Marc Dubois",
      role: "Team Lead",
      avatar: "MD",
      date: "2025-03-10",
      readTime: "6 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%2306B6D4' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3ECollaboration%3C/text%3E%3C/svg%3E",
      slug: "collaboration-equipe"
    },
    {
      id: 3,
      title: "TaskFlow vs. Asana : comparaison complète",
      excerpt: "Un benchmark détaillé pour choisir l'outil parfait pour votre équipe et vos besoins.",
      category: "Tutoriels",
      author: "Emma Lewis",
      role: "Senior Developer",
      avatar: "EL",
      date: "2025-03-08",
      readTime: "12 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23C084FC' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3EComparaison%3C/text%3E%3C/svg%3E",
      slug: "taskflow-vs-asana"
    },
    {
      id: 4,
      title: "Cas client : Comment StartupXYZ a gagné 20h/semaine",
      excerpt: "Témoignage d'une startup qui a révolutionné sa productivité avec TaskFlow en 3 mois.",
      category: "Cas clients",
      author: "Thomas Leclerc",
      role: "CEO StartupXYZ",
      avatar: "TL",
      date: "2025-03-05",
      readTime: "7 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%2306B6D4' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3EStartupXYZ +20h%3C/text%3E%3C/svg%3E",
      slug: "case-study-startupxyz"
    },
    {
      id: 5,
      title: "Automatiser vos workflows : le guide complet",
      excerpt: "Économisez du temps en automatisant les tâches répétitives avec TaskFlow et les intégrations.",
      category: "Tutoriels",
      author: "Julia Chen",
      role: "Automation Specialist",
      avatar: "JC",
      date: "2025-03-01",
      readTime: "10 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%237C3AED' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3EAutomation%3C/text%3E%3C/svg%3E",
      slug: "automation-guide"
    },
    {
      id: 6,
      title: "Nouvelles intégrations : Slack, GitHub et plus",
      excerpt: "Découvrez les dernières intégrations disponibles sur TaskFlow pour votre workflow.",
      category: "Updates",
      author: "Sarah Martin",
      role: "Product Manager",
      avatar: "SM",
      date: "2025-02-28",
      readTime: "5 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23C084FC' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3EIntégrations%3C/text%3E%3C/svg%3E",
      slug: "new-integrations"
    },
    {
      id: 7,
      title: "Les tendances de la gestion de projet en 2025",
      excerpt: "Quelles sont les évolutions à attendre dans le monde de la gestion de projet en 2025 ?",
      category: "Productivité",
      author: "Marc Dubois",
      role: "Team Lead",
      avatar: "MD",
      date: "2025-02-25",
      readTime: "9 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%2306B6D4' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3ETendances 2025%3C/text%3E%3C/svg%3E",
      slug: "pm-trends-2025"
    },
    {
      id: 8,
      title: "Sécurité des données : vos données sont protégées",
      excerpt: "Comment TaskFlow sécurise vos données sensibles avec le chiffrement E2E et les audits.",
      category: "Tutoriels",
      author: "Emma Lewis",
      role: "Senior Developer",
      avatar: "EL",
      date: "2025-02-20",
      readTime: "8 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%237C3AED' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3ESécurité%3C/text%3E%3C/svg%3E",
      slug: "data-security"
    },
    {
      id: 9,
      title: "Comment onboarder une équipe sur TaskFlow en 1 jour",
      excerpt: "Guide pratique pour une intégration rapide et efficace de toute votre équipe.",
      category: "Tutoriels",
      author: "Julia Chen",
      role: "Automation Specialist",
      avatar: "JC",
      date: "2025-02-15",
      readTime: "6 min",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23C084FC' width='400' height='300'/%3E%3Ctext x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='40' fill='white' font-weight='bold'%3EOnboarding%3C/text%3E%3C/svg%3E",
      slug: "onboarding-taskflow"
    },
  ]