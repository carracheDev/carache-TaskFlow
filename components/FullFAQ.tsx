import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export const fullFaqData = [
    {
        question: "Comment fonctionne l'essai gratuit ?",
        reponse: "14 jours gratuits, sans carte bancaire requise. Vous pouvez annuler à tout moment sans frais. Accès complet à toutes les fonctionnalités Pro pendant la période d'essai."
    },
    {
        question: "Puis-je annuler à tout moment ?",
        reponse: "Oui, absolument. Pas d'engagement, pas de frais d'annulation. Vous gardez l'accès jusqu'à la fin de votre période de facturation."
    },
    {
        question: "Quels moyens de paiement acceptez-vous ?",
        reponse: "Nous acceptons toutes les cartes bancaires (Visa, Mastercard, Amex), PayPal et virements bancaires pour les plans Enterprise."
    },
    {
        question: "Mes données sont-elles sécurisées ?",
        reponse: "Vos données sont chiffrées (AES-256), hébergées sur des serveurs sécurisés en Europe, et nous sommes conformes RGPD. Sauvegardes quotidiennes automatiques."
    },
    {
        question: "Proposez-vous une formation ?",
        reponse: "Oui ! Onboarding personnalisé pour les plans Pro et Enterprise, documentation complète, tutoriels vidéo et support par chat en direct."
    },
    {
        question: "Puis-je exporter mes données ?",
        reponse: "Oui, vous pouvez exporter vos données à tout moment au format JSON ou CSV. Cette fonctionnalité est disponible dans les paramètres de votre compte."
    },
    {
        question: "Y a-t-il une limite de projets ?",
        reponse: "Le plan Gratuit permet jusqu'à 3 projets actifs. Les plans Pro et Enterprise offrent un nombre illimité de projets."
    },
    {
        question: "Comment contacter le support ?",
        reponse: "Notre support est disponible par chat en direct 24/7, par email à support@taskflow.com, ou via notre centre d'aide en ligne."
    }
];

export default function FullFAQ() {
    return (
        <section className="section py-20">
            <div className="container">
                <div className="max-w-3xl mx-auto flex flex-col gap-2">
                    <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-12">
                        Questions fréquentes
                    </h1>
                    <Accordion type="single" collapsible className="w-full flex flex-col gap-2">
                        {fullFaqData.map((faq, index) => (
                            <AccordionItem
                                value={`item-${index}`}
                                key={index}
                                className="md:gap-y-5 lg:gap-y-8"
                            >
                                <div className="max-w-3xl mx-auto">
                                    <AccordionTrigger
                                        className="text-lg text-left font-semibold hover:text-primary"
                                    >
                                        {faq.question}
                                    </AccordionTrigger>
                                    <AccordionContent className="text-md">
                                        {faq.reponse}
                                    </AccordionContent>
                                </div>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}
