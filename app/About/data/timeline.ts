export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon?: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    year: "2020",
    title: "Création de TaskFlow",
    description: "Trois amis développeurs frustrés par les outils existants décident de créer TaskFlow dans un garage à Paris.",
    icon: "🚀"
  },
  {
    year: "2021",
    title: "Premiers 1000 utilisateurs",
    description: "Lancement de la version beta publique. Adoption rapide par les startups Beninois.",
    icon: "🎉"
  },
  {
    year: "2022",
    title: "100 000 utilisateurs",
    description: "Expansion internationale. Ouverture de bureaux à Londres et Berlin. Levée de fonds Seed.",
    icon: "🌍"
  },
  {
    year: "2023",
    title: "Série A - 10M€",
    description: "Levée de 10 millions d'euros pour accélérer le développement et recruter 50 personnes.",
    icon: "💰"
  },
  {
    year: "2024",
    title: "500 000 utilisateurs",
    description: "Leader européen de la gestion de projets. Lancement de l'IA TaskFlow Assistant.",
    icon: "🤖"
  },
  {
    year: "2025",
    title: "Expansion mondiale",
    description: "Ouverture aux États-Unis et en Asie. 1 million d'utilisateurs actifs.",
    icon: "🎯"
  }
];