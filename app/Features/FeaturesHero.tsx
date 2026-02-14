'use client';


import FeatureCard from "@/Features/FeatureCard";
import { Badge } from "@/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui/tabs";
import { 
  AtSign, Calendar, Clock, Cloud, Code, FileText, Filter, Github, Mail, 
  MessageSquare, Plug, Share2, Sparkles, Target, TrendingUp, Users, Video, Zap 
} from "lucide-react";
import Image from "next/image";


// ============================================
// 📦 DONNÉES - FEATURES PAR CATÉGORIE
// ============================================

const collaborationFeatures = [
  {
    icon: MessageSquare,
    titre: "Commentaires en temps réel",
    description: "Discutez directement sur les tâches avec votre équipe",
    badge: "Pro",
    details: "Notifications instantanées, mentions @, historique complet. Gardez toutes les discussions contextualisées avec les tâches concernées.",
    screenshot: "/features/comments.jpeg"
  },
  {
    icon: Users,
    titre: "Collaboration multi-équipes",
    description: "Travaillez avec plusieurs équipes simultanément",
    badge: null,
    details: "Permissions granulaires par projet, invitations illimitées, gestion des rôles avancée.",
    screenshot: "/features/teams.png"
  },
  {
    icon: Share2,
    titre: "Partage de projets",
    description: "Partagez vos projets avec des liens sécurisés",
    badge: null,
    details: "Liens publics ou privés, contrôle d'accès, expiration automatique.",
    screenshot: null
  },
  {
    icon: Video,
    titre: "Visioconférence intégrée",
    description: "Lancez des calls directement depuis TaskFlow",
    badge: "Pro",
    details: "Intégration Zoom et Google Meet, enregistrement automatique des réunions.",
    screenshot: null
  },
  {
    icon: FileText,
    titre: "Documents partagés",
    description: "Centralisez tous vos documents projet",
    badge: null,
    details: "Versioning automatique, prévisualisation en ligne, synchronisation cloud.",
    screenshot: null
  },
  {
    icon: AtSign,
    titre: "Mentions et notifications",
    description: "Alertez vos collègues instantanément",
    badge: null,
    details: "Notifications intelligentes, résumé quotidien, mode Ne pas déranger.",
    screenshot: null
  }
];

const productivityFeatures = [
  {
    icon: Zap,
    titre: "Automatisations",
    description: "Automatisez les tâches répétitives",
    badge: "Pro",
    details: "Workflows personnalisables, déclencheurs conditionnels, 100+ templates.",
    screenshot: null
  },
  {
    icon: Clock,
    titre: "Suivi du temps",
    description: "Chronométrez votre travail automatiquement",
    badge: null,
    details: "Timer intégré, rapports détaillés, export facile.",
    screenshot: null
  },
  {
    icon: Target,
    titre: "Objectifs & OKRs",
    description: "Définissez et suivez vos objectifs",
    badge: "Pro",
    details: "Alignement stratégique, mesure de progression, tableaux de bord visuels.",
    screenshot: null
  },
  {
    icon: Calendar,
    titre: "Planning intelligent",
    description: "Organisez votre semaine efficacement",
    badge: null,
    details: "Vue calendrier, synchronisation Google Cal, suggestions automatiques.",
    screenshot: null
  },
  {
    icon: TrendingUp,
    titre: "Rapports de performance",
    description: "Analysez votre productivité",
    badge: "Pro",
    details: "Métriques détaillées, exports PDF, comparaisons temporelles.",
    screenshot: null
  },
  {
    icon: Filter,
    titre: "Filtres avancés",
    description: "Trouvez ce que vous cherchez instantanément",
    badge: null,
    details: "Recherche fulltext, filtres combinables, vues sauvegardées.",
    screenshot: null
  }
];

const integrationsFeatures = [
  {
    icon: Plug,
    titre: "API REST complète",
    description: "Connectez TaskFlow à vos outils",
    badge: "Enterprise",
    details: "Documentation complète, webhooks, authentification OAuth2.",
    screenshot: null
  },
  {
    icon: Code,
    titre: "Slack & Discord",
    description: "Recevez vos notifications où vous êtes",
    badge: null,
    details: "Commandes bot, création de tâches, résumés quotidiens.",
    screenshot: null
  },
  {
    icon: Github,
    titre: "GitHub & GitLab",
    description: "Synchronisez vos issues et PRs",
    badge: "Pro",
    details: "Bidirectionnel, auto-assignment, fermeture automatique.",
    screenshot: null
  },
  {
    icon: Mail,
    titre: "Email to Task",
    description: "Créez des tâches par email",
    badge: null,
    details: "Adresse dédiée, parsing intelligent, pièces jointes.",
    screenshot: null
  },
  {
    icon: Cloud,
    titre: "Google Drive & Dropbox",
    description: "Attachez vos fichiers facilement",
    badge: null,
    details: "Synchronisation bidirectionnelle, permissions héritées.",
    screenshot: null
  },
  {
    icon: Sparkles,
    titre: "Zapier & Make",
    description: "5000+ intégrations possibles",
    badge: "Pro",
    details: "Templates prêts à l'emploi, support premium.",
    screenshot: null
  }
];

// ============================================
// 🎨 COMPOSANT PRINCIPAL
// ============================================

export default function FeaturesHero() {
  return (
    <section className="section">
      <div className="container">
        {/* 📌 Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-4">
            Fonctionnalités complètes
          </h1>
          <p className="text-text-secondary text-md md:text-lg max-w-2xl mx-auto">
            Tout pour gérer vos projets efficacement
          </p>
        </div>

        {/* 📌 Tabs Navigation */}
        <Tabs defaultValue="collaboration" className="w-full">
          <TabsList className="flex flex-row gap-4 md:gap-8 lg:gap-12 items-center justify-center mb-12 p-1 bg-surface rounded-lg">
            <TabsTrigger 
              value="collaboration" 
              className="font-semibold hover:text-primary transition-colors"
            >
              Collaboration
            </TabsTrigger>
            <TabsTrigger 
              value="productivity" 
              className="font-semibold hover:text-primary transition-colors"
            >
              Productivité
            </TabsTrigger>
            <TabsTrigger 
              value="integrations" 
              className="font-semibold hover:text-primary transition-colors"
            >
              Intégrations
            </TabsTrigger>
          </TabsList>

          {/* ================= COLLABORATION ================= */}
          <TabsContent value="collaboration" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collaborationFeatures.map((item) => (
                <FeatureCard key={item.titre} item={item} />
              ))}
            </div>
          </TabsContent>

          {/* ================= PRODUCTIVITÉ ================= */}
          <TabsContent value="productivity" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {productivityFeatures.map((item) => (
                <FeatureCard key={item.titre} item={item} />
              ))}
            </div>
          </TabsContent>

          {/* ================= INTÉGRATIONS ================= */}
           <TabsContent value="integrations" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {integrationsFeatures.map((item) => (
                <FeatureCard key={item.titre} item={item} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}