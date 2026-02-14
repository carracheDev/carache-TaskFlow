import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Quel est votre délai de réponse ?",
    answer: "Nous répondons généralement sous 24h les jours ouvrés. Pour les urgences, utilisez le chat en direct pendant nos horaires d'ouverture."
  },
  {
    question: "Comment puis-je suivre ma demande ?",
    answer: "Vous recevrez un email de confirmation avec un numéro de ticket. Vous pourrez suivre l'évolution de votre demande depuis votre espace client."
  },
  {
    question: "Proposez-vous un support téléphonique ?",
    answer: "Oui, notre support téléphonique est disponible de 9h à 18h du lundi au vendredi au +33 1 23 45 67 89."
  },
  {
    question: "Puis-je planifier un appel avec votre équipe ?",
    answer: "Absolument ! Les clients Pro et Enterprise peuvent réserver un créneau avec notre équipe via le calendrier dans leur espace client."
  },
  {
    question: "Où trouver la documentation ?",
    answer: "Notre documentation complète est disponible sur docs.taskflow.com avec des guides, tutoriels et API reference."
  }
];

export default function ContactFAQ() {
  return (
    <section className="section bg-surface/30 mb-24">
      <div className="container max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
            Questions fréquentes
          </h2>
          <p className="text-text-secondary text-lg">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full flex flex-col gap-5">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-text-secondary">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}