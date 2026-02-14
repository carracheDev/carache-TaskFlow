"use client"

import Image from "next/image"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { UserPlus, Code2, Rocket, Upload, Share2, GitBranch, FolderPlus, Users, BarChart3 } from "lucide-react"

const dev = [
    { step: "1", icon: UserPlus, title: "Créer un compte", desc: "Inscrivez-vous en 2 minutes" },
    { step: "2", icon: Code2, title: "Intégrer l'API", desc: "Connectez vos outils" },
    { step: "3", icon: Rocket, title: "Gérer les projets", desc: "Lancez vos premiers projets" },
]

const design = [
    { step: "1", icon: Upload, title: "Importer des fichiers", desc: "Uploadez vos maquettes" },
    { step: "2", icon: Share2, title: "Partager avec l'équipe", desc: "Collaborez en temps réel" },
    { step: "3", icon: GitBranch, title: "Gérer les versions", desc: "Suivez les changements" },
]

const manager = [
    { step: "1", icon: FolderPlus, title: "Créer des projets", desc: "Organisez votre travail" },
    { step: "2", icon: Users, title: "Assigner des tâches", desc: "Distribuez les responsabilités" },
    { step: "3", icon: BarChart3, title: "Suivre la progression", desc: "Visualisez les résultats" },
]

export default function HowItWorks() {
    return (
        <section className="section">
            <div className="container">
                <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-4">
                    Comment ça marche ?
                </h1>

                <p className="text-center text-text-secondary mb-16">
                    Suivez ces étapes simples pour démarrer
                </p>

                <Tabs defaultValue="dev" className="w-full">
                    {/* Tabs Triggers */}
                    <TabsList className="mx-auto mb-12 lg:gap-52 gap-15 md:gap-40 items-center justify-center">
                        <TabsTrigger className="hover:underline font-bold hover:text-primary" value="dev">Pour développeurs</TabsTrigger>
                        <TabsTrigger className="hover:underline font-bold hover:text-primary" value="design">Pour designers</TabsTrigger>
                        <TabsTrigger className="hover:underline font-bold hover:text-primary" value="manager">Pour managers</TabsTrigger>
                    </TabsList>

                    {/* ================= DEVELOPPEURS ================= */}
                    <TabsContent value="dev">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                {dev.map((item) => (
                                    <div key={item.step} className="flex gap-6">
                                        <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0">
                                            {item.step}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <item.icon className="h-5 w-5 text-primary" />
                                                <h3 className="font-semibold text-lg">{item.title}</h3>
                                            </div>
                                            <p className="text-text-secondary">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="hidden lg:flex justify-center">
                                <div className="relative w-full max-w-md aspect-square">
                                    <Image
                                        src="/dev.jpeg"
                                        fill
                                        alt="Développeurs"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* ================= DESIGNERS ================= */}
                    <TabsContent value="design">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                {design.map((item) => (
                                    <div key={item.step} className="flex gap-6">
                                        <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0">
                                            {item.step}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <item.icon className="h-5 w-5 text-primary" />
                                                <h3 className="font-semibold text-lg">{item.title}</h3>
                                            </div>
                                            <p className="text-text-secondary">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="hidden lg:flex justify-center">
                                <div className="relative w-full max-w-md aspect-square">
                                    <Image
                                        src="/design.jpeg"
                                        fill
                                        alt="Designers"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </TabsContent>

                    {/* ================= MANAGERS ================= */}
                    <TabsContent value="manager">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                {manager.map((item) => (
                                    <div key={item.step} className="flex gap-6">
                                        <div className="h-10 w-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0">
                                            {item.step}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3 mb-2">
                                                <item.icon className="h-5 w-5 text-primary" />
                                                <h3 className="font-semibold text-lg">{item.title}</h3>
                                            </div>
                                            <p className="text-text-secondary">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="hidden lg:flex justify-center">
                                <div className="relative w-full max-w-md aspect-square">
                                    <Image
                                        src="/manager.jpeg"
                                        fill
                                        alt="Managers"
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    )
}