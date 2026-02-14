
"use client";

import { Badge } from "@/ui/badge";
import { Input } from "@/ui/input";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/ui/hover-card"
import { Search } from "lucide-react";
import { useState } from "react";
import { integrations } from "@/Features/data/integrations";





export default function IntegrationsGrid(){
    const [searchQuery, setSearchQuery]= useState("");

    //Filtrer les intégrations selon la recherche

    const filteredIntegrations = integrations.filter(integration => 
        integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        integration.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
    return(
        <section className="section">
            <div className="container  flex flex-col gap-3 ">
                <h1 className="text-center font-bold text-3xl md:text-4xl lg:text-5xl text-gradient">Plus de 50 intégrations</h1>
                <p className="text-center text-text-primary text-md">Connectez TaskFlow avec vos outils préférés</p>


                   
                    {/* Recherche */}
                    <div className="flex justify-center mb-12">
                        <div className="relative w-full max-w-md">
    
                            <Search className="absolute left-[-20 px] top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />

                                <Input 
                                    placeholder="Rechercher une intégration..."
                                    value={searchQuery}
                                    onChange={(e)=>setSearchQuery(e.target.value)}
                                    className="pl-10 pr-16 h-11 border border-primary/25"
                        />

                    <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs bg-muted border rounded">
                        ⌘K
                    </kbd>

         </div>
        </div>



                    {/*Grid*/}

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {filteredIntegrations.map((integration)=>(
                            <HoverCard
                            key={integration.name}
                            >
                            <HoverCardTrigger asChild>
                                        <div className="card hover:scale-105 transition-all cursor-pointer text-center p-6">
                                            <div>
                                                 <img className="h-10" src={integration.logo} alt="" />
                                            </div>
                                            <h3 className="font-semibold mb-2">
                                                {integration.name}
                                            </h3>
                                            {integration.isPremium &&(
                                                <Badge variant="secondary" className="text-xs">
                                                    Pro
                                                </Badge>
                                            )}
                                        </div>
                            </HoverCardTrigger>

                            <HoverCardContent className="card">
                                <div className="space-y-3">
                                    {/*1 */}
                                    <div className="flex items-center justify-between">

                                        <div className="flex items-center gap-2">
                                            <span><img className="h-10" src={integration.logo} alt="" /></span>
                                        
                                        <div>
                                            <h4 className="font-semibold">{integration.name}</h4>

                                        <Badge variant="outline" className="text-xs capitalize">{integration.category}</Badge>
                                        </div>
                                    </div>
                                </div>
                                                {/*2 */}

                                        <p className="text-sm text-text-secondary">{integration.description}</p>

                                                {/*3 */}
                                        <div>
                                            <p className="text-xs font-semibold mb-2">Fonctionnalités :</p>
                                            <ul className="text-xs text-text-secondary space-y-1">
                                                {integration.features.map((feature)=>(
                                                    <li
                                                    key={feature}>
                                                        ✓ {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>


                                        </div>
                            </HoverCardContent>
                        </HoverCard>
                        ))}
                    </div>

                    {/*Message si aucun resultat dans la bar de recheche */}

                    {filteredIntegrations.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-text-secondary">Aucune intégration trouvé pour "{searchQuery}"</p>
                        </div>
                    )}




            </div>
        </section>
    )
}