"use client"

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { CheckCircle, Users, BarChart3, Bell, FolderOpen, Zap } from "lucide-react"

const cards = [
    { Icon: CheckCircle, Titre: "Gestion des tâches", Description: "Organisez vos tâches facilement" },
    { Icon: Users, Titre: "Collaboration en temps réel", Description: "Travaillez ensemble sans friction" },
    { Icon: BarChart3, Titre: "Suivi de progression", Description: "Visualisez vos progrès" },
    { Icon: Bell, Titre: "Notifications intelligentes", Description: "Restez informé sans surcharge" },
    { Icon: FolderOpen, Titre: "Organisation des fichiers", Description: "Classez vos documents" },
    { Icon: Zap, Titre: "Automatisation", Description: "Économisez du temps" }
]

export default function FeaturesPreview() {
    return (
        <section className="section">
            <div className="container">
                <h1 className="text-center text-2xl font-bold md:text-3xl lg:text-4xl text-gradient mb-4">
                    Tout ce dont vous avez besoin
                </h1>

                <p className="text-center text-text-secondary mb-16">
                    Une plateforme complète pour gérer vos projets
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cards.map((feature) => (
                        <Card
                            key={feature.Titre}
                            className="card bg-surface/50 border border-primary/20 hover:bg-surface hover:border-primary/40 hover:shadow-lg transition-all p-10 rounded-xl"
                        >
                            <CardHeader className="p-0 mb-4">
                                <feature.Icon className="h-8 w-8 text-primary mb-3" />
                            </CardHeader>
                            <CardTitle className="text-lg font-semibold mb-2">
                                {feature.Titre}
                            </CardTitle>
                            <CardDescription className="text-text-secondary">
                                {feature.Description}
                            </CardDescription>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}