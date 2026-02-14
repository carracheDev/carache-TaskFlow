"use client"

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function CTAFinal() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simuler envoi (2 secondes)
    setTimeout(() => {
      setLoading(false);
      setOpen(false); // Fermer le dialog
      
      // Afficher toast
      toast({
        title: "✅ Inscription réussie !",
        description: "Vérifiez votre email pour confirmer votre compte.",
      });
    }, 2000);
  };

  return (
    <section className="section">
      <div className="container">
        <div className="flex flex-col items-center text-center text-white gap-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient">
            Prêt à transformer votre façon de travailler ?
          </h2>
          <p className="text-xl text-text-secondary">
            Rejoignez 10 000+ équipes qui utilisent TaskFlow
          </p>
          
          <Dialog  open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="lg" variant="secondary">
                Commencer gratuitement →
              </Button>
            </DialogTrigger>
            
            <DialogContent className="flex flex-col card gap-4 shadow-lg">
              <DialogHeader>
                <DialogTitle className="font-bold">Créer votre compte</DialogTitle>
                <DialogDescription className="text-base">
                  Commencez votre essai gratuit de 14 jours
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 ">
                <Input 
                  type="text" 
                  placeholder="Nom complet" 
                  required
                  className="text-text-secondary text-md"
                />
                <Input 
                  type="email" 
                  placeholder="Email professionnel" 
                  required
                  className="text-text-secondary text-md"
                />
                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? "Inscription..." : "S'inscrire"}
                </Button>
              </form>
              
              <p className="text-sm text-text-secondary text-center">
                Pas de carte bancaire requise
              </p>
            </DialogContent>
          </Dialog>
          
          <p className="text-sm text-text-secondary md:text-md lg:text-lg">Pas de carte bancaire requise</p>
        </div>
      </div>
    </section>
  );
}