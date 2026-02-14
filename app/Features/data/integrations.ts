export interface Integration {
  name: string;
  category: "communication" | "dev" | "design" | "productivity" | "storage" | "automation";
  description: string;
  logo: string; // Emoji ou URL
  features: string[];
  isPremium: boolean;
}

export const integrations: Integration[] = [
  {
    name: "Slack",
    category: "communication",
    description: "Recevez vos notifications directement dans Slack",
    logo: "/slack.svg",
    features: ["Notifications temps réel", "Commandes bot", "Création de tâches"],
    isPremium: false
  },
  {
    name: "GitHub",
    category: "dev",
    description: "Synchronisez vos issues et pull requests",
    logo: "/github.svg",
    features: ["Sync bidirectionnelle", "Auto-assignment", "Fermeture automatique"],
    isPremium: true
  },
  {
    name: "Figma",
    category: "design",
    description: "Attachez vos designs directement aux tâches",
    logo: "/figma.svg",
    features: ["Aperçu intégré", "Commentaires", "Versioning"],
    isPremium: false
  },
  {
    name: "Google Drive",
    category: "storage",
    description: "Connectez vos fichiers Google Drive",
    logo: "/google-drive.svg",
    features: ["Upload direct", "Permissions héritées", "Recherche fulltext"],
    isPremium: false
  },
  {
    name: "Notion",
    category: "productivity",
    description: "Exportez vos tâches vers Notion",
    logo: "/notion.svg",
    features: ["Export automatique", "Sync bidirectionnelle", "Templates"],
    isPremium: true
  },
  {
    name: "Zoom",
    category: "communication",
    description: "Lancez des visioconférences en un clic",
    logo: "/meeting.svg",
    features: ["Meetings automatiques", "Enregistrement", "Calendrier"],
    isPremium: false
  },
  
  {
    name: "Dropbox",
    category: "storage",
    description: "Stockez vos fichiers dans Dropbox",
    logo: "/dropbox.svg",
    features: ["Sync automatique", "Partage sécurisé", "Versioning"],
    isPremium: false
  },
  {
    name: "Zapier",
    category: "automation",
    description: "5000+ intégrations via Zapier",
    logo: "/zapier.svg",
    features: ["Workflows illimités", "Templates", "Support premium"],
    isPremium: true
  },
  {
    name: "Discord",
    category: "communication",
    description: "Notifications dans vos serveurs Discord",
    logo: "/discord.svg",
    features: ["Bot personnalisable", "Commandes", "Webhooks"],
    isPremium: false
  },
  {
    name: "GitLab",
    category: "dev",
    description: "Intégration complète avec GitLab",
    logo: "/gitlab.svg",
    features: ["Issues sync", "CI/CD triggers", "MRs tracking"],
    isPremium: true
  },
  {
    name: "Trello",
    category: "productivity",
    description: "Importez vos boards Trello",
    logo: "/trello.svg",
    features: ["Import one-click", "Sync continue", "Cartes liées"],
    isPremium: false
  },
  {
    name: "Microsoft Teams",
    category: "communication",
    description: "Intégration native Microsoft Teams",
    logo: "/microsoft-team.svg",
    features: ["Notifications", "Bot", "Partage de fichiers"],
    isPremium: true
  },
  {
    name: "Jira",
    category: "dev",
    description: "Synchronisez avec Jira",
    logo: "/jira.svg",
    features: ["Issues bidirectionnelles", "Sprints", "Epics"],
    isPremium: true
  },
  {
    name: "Asana",
    category: "productivity",
    description: "Migrez depuis Asana facilement",
    logo: "/asana.svg",
    features: ["Import complet", "Mapping intelligent", "Historique"],
    isPremium: false
  },
  {
    name: "Monday.com",
    category: "productivity",
    description: "Connectez vos boards Monday",
    logo: "/monday.svg",
    features: ["Sync temps réel", "Workflows", "Automations"],
    isPremium: true
  },
  {
    name: "Make (Integromat)",
    category: "automation",
    description: "Automatisations visuelles avancées",
    logo: "/integromat.svg",
    features: ["Scénarios complexes", "API complète", "Templates"],
    isPremium: true
  }
];