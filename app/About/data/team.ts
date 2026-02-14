export interface TeamMember {
  name: string;
  role: string;
  avatar: string; // URL ou emoji
  bio: string;
  bioLong?: string; // Pour le Dialog
  linkedin?: string;
  twitter?: string;
}

export const team: TeamMember[] = [
  {
    name: "Sarah Martin",
    role: "CEO & Co-founder",
    avatar: "https://i.pravatar.cc/150?img=1",
    bio: "Ex-Product Manager chez Google. Passionnée par l'UX et l'efficacité des équipes.",
    bioLong: "Sarah a passé 8 ans chez Google à améliorer les outils internes avant de co-fonder TaskFlow. Son obsession : rendre la technologie invisible pour que les équipes se concentrent sur ce qui compte vraiment.",
    linkedin: "https://linkedin.com/in/sarahmartin",
    twitter: "https://twitter.com/sarahmartin"
  },
  {
    name: "Marc Dupont",
    role: "CTO & Co-founder",
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Ancien Lead Dev chez Stripe. Expert en architecture distribuée et performance.",
    bioLong: "Marc a architecturé les systèmes de paiement de Stripe avant de rejoindre TaskFlow. Il garantit que notre infrastructure peut scaler jusqu'à 10 millions d'utilisateurs.",
    linkedin: "https://linkedin.com/in/marcdupont"
  },
  {
    name: "Lisa Chen",
    role: "CPO (Chief Product Officer)",
    avatar: "https://i.pravatar.cc/150?img=5",
    bio: "Ex-Designer chez Figma. Elle définit la vision produit et l'expérience utilisateur.",
    bioLong: "Lisa a designé plusieurs features majeures de Figma. Chez TaskFlow, elle s'assure que chaque pixel sert un objectif et améliore la vie des utilisateurs."
  },
  {
    name: "Ahmed Benali",
    role: "Head of Engineering",
    avatar: "https://i.pravatar.cc/150?img=33",
    bio: "15 ans d'expérience dans les systèmes distribués. Lead une équipe de 30 développeurs.",
    bioLong: "Ahmed a travaillé chez Amazon Web Services avant TaskFlow. Il manage notre stack technique et nos déploiements continus."
  },
  {
    name: "Emma Rodriguez",
    role: "Head of Customer Success",
    avatar: "https://i.pravatar.cc/150?img=9",
    bio: "Championne de la satisfaction client. 99% de taux de satisfaction sous sa direction.",
    bioLong: "Emma a transformé le support TaskFlow en avantage concurrentiel. Son équipe répond en moins de 2h et résout 95% des tickets au premier contact."
  },
  {
    name: "Thomas Müller",
    role: "Head of Marketing",
    avatar: "https://i.pravatar.cc/150?img=13",
    bio: "Growth hacker qui a fait passer TaskFlow de 0 à 500k utilisateurs en 3 ans.",
    bioLong: "Thomas a lancé des campagnes virales qui ont fait exploser notre croissance. Son secret : l'authenticité et le bouche-à-oreille."
  }
];