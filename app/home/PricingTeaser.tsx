"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Check, X } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function PricingTeaser() {
    const [isAnnuel, setIsAnnuel] = useState(false)

    const plans = [
        {
            title: "Gratuit",
            description: "Pour les équipes qui découvrent",
            priceMensuel: "0",
            priceAnnuel: "0",
            features: [
                { name: "3 projets", included: true },
                { name: "5 membres", included: true },
                { name: "Support prioritaire", included: false },
                { name: "Notifications avancées", included: false }
            ],
            button: "Commencer gratuitement",
            popular: false
        },
        {
            title: "Pro",
            description: "Pour les équipes en croissance",
            priceMensuel: "15",
            priceAnnuel: "12",
            features: [
                { name: "Projets illimités", included: true },
                { name: "20 membres", included: true },
                { name: "Support prioritaire", included: true },
                { name: "Notifications avancées", included: true }
            ],
            button: "Essayer 14 jours",
            popular: true
        },
        {
            title: "Enterprise",
            description: "Pour les grandes entreprises",
            priceMensuel: "Sur mesure",
            priceAnnuel: "Sur mesure",
            features: [
                { name: "Tout ce qu'il y a dans Pro", included: true },
                { name: "Support dédié 24/7", included: true },
                { name: "Onboarding personnalisé", included: true },
                { name: "SLA garantie", included: true }
            ],
            button: "Nous contacter",
            popular: false
        }
    ]

    const getPrix = (priceMensuel: string, priceAnnuel: string) => {
        if (priceMensuel === "Sur mesure") return "Sur mesure"
        return isAnnuel ? priceAnnuel : priceMensuel
    }

    return (
        <section className="section">
            <div className="container flex flex-col gap-3">
                {/* Titre */}
                <h1 className="text-center text-3xl md:text-4xl lg:text-5xl mb-4 font-bold text-gradient">
                    Des tarifs simples
                </h1>

                {/* Sous-titre */}
                <p className="text-center text-text-secondary mb-12">
                    Choisissez le plan qui vous convient
                </p>

                {/* Switch Billing */}
                <div className="flex justify-center items-center gap-4 mb-12 ">
                    <span className={`text-sm font-medium ${!isAnnuel ? 'text-text-primary' : 'text-text-secondary'}`}>
                        Mensuel
                    </span>
                    <Switch
                        checked={isAnnuel}
                        onCheckedChange={() => setIsAnnuel(!isAnnuel)}
                        className=" bg-white"
                    />
                    <span className={`text-sm font-medium ${isAnnuel ? 'text-text-primary' : 'text-text-secondary'}`}>
                        Annuel <span className="text-secondary">-20%</span>
                    </span>
                </div>

                {/* Grid de 3 plans */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {plans.map((plan, idx) => (
                        <Card
                            key={idx}
                            className={`p-8 rounded-xl transition-all card ${
                                plan.popular
                                    ? 'lg:scale-105 border-primary shadow-xl bg-surface'
                                    : 'bg-surface/50 border border-primary/20 hover:border-primary/40 hover:shadow-lg'
                            }`}
                        >
                            {/* Header avec badge */}
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <CardTitle className="text-xl font-bold mb-1">
                                        {plan.title}
                                    </CardTitle>
                                    <p className="text-text-secondary text-sm">
                                        {plan.description}
                                    </p>
                                </div>
                                {plan.popular && (
                                    <Badge className="bg-primary text-white">
                                        ⭐ Populaire
                                    </Badge>
                                )}
                            </div>

                            {/* Prix */}
                            <div className="mb-6">
                                {plan.priceMensuel === "Sur mesure" ? (
                                    <h3 className="text-3xl font-bold text-primary">
                                        {getPrix(plan.priceMensuel, plan.priceAnnuel)}
                                    </h3>
                                ) : (
                                    <div>
                                        <h3 className="text-3xl font-bold">
                                            {getPrix(plan.priceMensuel, plan.priceAnnuel)}€
                                        </h3>
                                        <p className="text-text-secondary text-sm">/mois</p>
                                    </div>
                                )}
                            </div>

                            {/* Features */}
                            <ul className="space-y-3 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li
                                        key={i}
                                        className="flex items-center gap-3"
                                    >
                                        {feature.included ? (
                                            <Check className="h-5 w-5 text-green-500 shrink-0" />
                                        ) : (
                                            <X className="h-5 w-5 text-red-400 shrink-0" />
                                        )}
                                        <span
                                            className={
                                                feature.included
                                                    ? 'text-text-primary'
                                                    : 'text-text-secondary line-through'
                                            }
                                        >
                                            {feature.name}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* Button */}
                            <Button
                                className="w-full"
                                variant={plan.popular ? 'default' : 'outline'}
                            >
                                {plan.button}
                            </Button>
                        </Card>
                    ))}
                </div>

                {/* Link voir tous les tarifs */}
                <div className="text-center gap-x-5">
                    <Link
                        href="/Pricing"
                        className="text-primary hover:text-accent-light transition-colors font-medium inline-flex items-center  gap-2"
                    >
                        Voir tous les tarifs →
                    </Link>
                </div>
            </div>
        </section>
    )
}