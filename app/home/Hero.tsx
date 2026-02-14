import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function Hero(){
    return(
        <section className="section py-20">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    
                    {/* GAUCHE - Texte */}
                    <div className="flex flex-col gap-6">
                        {/* Badge */}
                        <Badge className="w-fit text-sm bg-purple-500/20 text-purple-300 border border-purple-500/30">
                            ✨ Nouveau : Intégration Slack disponible
                        </Badge>

                        {/* Titre avec dégradé */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-accent-light to-secondary bg-clip-text text-transparent">
                            Gérez vos projets avec simplicité
                        </h1>

                        {/* Sous-titre */}
                        <p className="text-lg md:text-xl text-text-secondary max-w-xl">
                            TaskFlow vous aide à organiser votre travail, collaborer avec votre équipe et atteindre vos objectifs plus rapidement.
                        </p>

                        {/* Boutons CTA */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <Button size="lg" className="text-base">
                                Commencer gratuitement →
                            </Button>
                            <Button 
                                variant="outline" 
                                className="text-base border-primary/30 hover:border-primary inset-1"
                                size="lg"
                            >
                                Voir la démo
                            </Button>
                        </div>

                        {/* Trust text */}
                        <p className="text-sm text-text-secondary pt-4">
                            ✅ Aucune carte bancaire requise • 14 jours gratuits
                        </p>
                    </div>

                    {/* DROITE - Image/Mockup avec animation */}
                    <div className="hidden lg:flex justify-center items-center">
                        <div className="relative w-full max-w-md h-auto group">
                            {/* Glow effect (background) */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                            
                            {/* Card mockup */}
                            <div className="relative bg-surface/80 backdrop-blur-xl border border-primary/20 rounded-2xl p-6 shadow-2xl group-hover:shadow-2xl group-hover:shadow-primary/20 transition-all duration-500 group-hover:-translate-y-2">
                                <div className="relative aspect-video overflow-hidden rounded-xl">
                                    <Image
                                        src="/mocup.jpeg"
                                        fill
                                        alt="Mockup de l'application Taskflow"
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Mobile mockup (visible seulement sur petits écrans) */}
                <div className="lg:hidden mt-12 w-full max-w-2xl mx-auto">
                    <div className="relative bg-surface/80 backdrop-blur-xl border border-primary/20 rounded-2xl p-6 shadow-2xl">
                        <div className="relative aspect-video overflow-hidden rounded-xl">
                            <Image
                                src="/mocup.jpeg"
                                fill
                                alt="Mockup de l'application Taskflow"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}