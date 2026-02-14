import { Badge } from "@/ui/badge";
import Image from "next/image";


export default function AboutHero(){
    return(
        
        <section className="section">
            <div className="container">
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    
                    {/* GAUCHE - Texte */}
                    <div className="flex flex-col gap-6 ">
                        {/* Badge */}
                        <Badge className="w-fit text-sm bg-purple-500/20 text-purple-300 border border-purple-500/30">
                           🚀 Depuis 2020
                        </Badge>

                        {/* Titre avec dégradé */}
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-primary via-accent-light to-secondary bg-clip-text text-transparent">
                            Notre mission                       
                            </h1>

                        {/* Sous-titre */}
                        <p className="text-lg md:text-xl text-text-secondary max-w-xl">
                            Simplifier la gestion de projets pour toutes les équipes                        </p>

                    </div>

                    {/* DROITE - Image/Mockup avec animation */}
                    <div className=" md:flex lg:flex justify-center items-center">
                        <div className="relative w-full max-w-lg h-auto group">
                            {/* Glow effect (background) */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                            
                            {/* Card mockup */}
                            <div className="relative bg-surface/80 backdrop-blur-xl border border-primary/20 rounded-2xl p-6 shadow-2xl group-hover:shadow-2xl group-hover:shadow-primary/20 transition-all duration-500 group-hover:-translate-y-2">
                                <div className="relative aspect-video overflow-hidden rounded-xl ">
                                    <Image
                                        src="/equipe.jpeg"
                                        fill
                                        alt="Mockup de l'application Taskflow"
                                        className="object-cover md:w-full"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                </div>



                {/* */}
            </div>
        </section>
    )
}