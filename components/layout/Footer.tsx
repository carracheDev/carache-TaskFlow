"use client";

import { Twitter, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import React, { useState } from "react";

const footerLinks = {
  produit: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Sécurité", href: "/security" },
    { label: "Changelog", href: "/" }
  ],
  ressources: [
    { label: "Blog", href: "/Blog" },
    { label: "Documentation", href: "/" },
    { label: "Templates", href: "/" },
    { label: "Support", href: "/" }
  ],
  entreprise: [
    { label: "À propos", href: "/about" },
    { label: "Carrières", href: "/" },
    { label: "Contact", href: "/contact" },
    { label: "Presse", href: "/" }
  ],
  legal: [
    { label: "CGU", href: "/" },
    { label: "Confidentialité", href: "/" },
    { label: "Cookies", href: "/" }
  ]
};

const socialLinks = [
  { icon: Twitter, href: "https://twitter.com/taskflow", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/taskflow", label: "LinkedIn" },
  { icon: Github, href: "https://github.com/taskflow", label: "GitHub" }
];

// Composant réutilisable
const FooterColumn = ({ 
  title, 
  links 
}: { 
  title: string; 
  links: Array<{label: string; href: string}> 
}) => (
  <div>
    <h4 className="font-semibold mb-4">{title}</h4>
    <ul className="space-y-2">
      {links.map((link, i) => (
        <li key={`${title}-${link.href}-${i}`}>
          <Link 
            href={link.href}
            className="text-text-secondary hover:text-primary transition-colors text-sm"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default function Footer({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "❌ Email invalide",
        description: "Veuillez entrer un email valide"
      });
      return; // STOP ici si invalide
    }

    setLoading(true);

    // Simuler envoi (2 secondes)
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast({
        title: "✅ Inscription réussie !",
        description: "Vous recevrez notre newsletter chaque semaine"
      });
    }, 2000);
  };

  return (
    <footer className={`border-t border-primary/10 bg-surface/50 ${className || ""}`}>
      <div className="container py-12 flex flex-col gap-5">
        
        {/* Logo + Description */}
        <div className="mb-8 flex flex-col items-center md:items-start text-center md:text-left">
          <h3 className="text-2xl font-bold mb-2 text-primary">TaskFlow</h3>
          <p className="text-text-secondary max-w-sm">
            La plateforme de gestion de projets moderne pour les équipes qui veulent aller plus vite.
          </p>
        </div>
        
        {/* Grid 4 colonnes */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <FooterColumn title="Produit" links={footerLinks.produit} />
          <FooterColumn title="Ressources" links={footerLinks.ressources} />
          <FooterColumn title="Entreprise" links={footerLinks.entreprise} />
          <FooterColumn title="Légal" links={footerLinks.legal} />
        </div>

        {/* Newsletter */}
        <div className="mb-8 max-w-md mx-auto">
          <h4 className="font-semibold mb-4 text-center">Newsletter</h4>
          <p className="text-text-secondary text-sm mb-4 text-center">
            Recevez nos dernières actualités et conseils
          </p>
          <form onSubmit={handleNewsletter} className="flex gap-2">
            <Input 
              type="email"
              placeholder="votre@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? "..." : "S'abonner"}
            </Button>
          </form>
        </div>
        
        {/* Icônes sociales */}
        <div className="flex justify-center gap-4 mb-8">
          <TooltipProvider>
            {socialLinks.map((social) => (
              <Tooltip key={social.href}>
                <TooltipTrigger asChild>
                  <a 
                    href={social.href} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-primary transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{social.label}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </TooltipProvider>
        </div>
        
        {/* Copyright */}
        <div className="text-center text-text-secondary text-sm pt-8 border-t border-primary/10">
          &copy; {new Date().getFullYear()} TaskFlow. Tous droits réservés.
        </div>
        
      </div>
    </footer>
  );
}