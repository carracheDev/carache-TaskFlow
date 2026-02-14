
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";



export const faqData = [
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
    }
]

export default function FAQPreview(){
    return(
        <section className="section">
    <div className="container">
        <div className="max-w-3xl mx-auto flex flex-col gap-2">
            {/* Titre centré */}
                <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-12">
                    Question fréquentes
                </h1>
            {/* Accordion */}

            <Accordion type="single" collapsible className="w-full flex flex-col gap-2">
                {faqData.map((faq, index)=>(
                    <AccordionItem
                    value={`item-${index}`} 
                    key={index}    
                    className="md:gap-y-5 lg:gap-y-8 "                
                    >
                        <div className="max-w-3xl mx-auto">
                            <AccordionTrigger
                        className="text-lg text-left font-semibold hover:text-primary"
                        >{faq.question}</AccordionTrigger>

                        <AccordionContent className="text-md">{faq.reponse}</AccordionContent>
                        </div>

                    </AccordionItem>
                ))}
            </Accordion>
            
            {/* Lien "Voir toutes les questions" */}
            <div className="text-center mt-8">
                <Link href="/faq" className="mt-4 text-primary text-center justify-center items-center">Voir toutes les questions →</Link>
            </div>
        </div>
    </div>
</section>

    )
}