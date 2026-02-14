

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import ContactFAQ from "./ContactFAQ";

export default function ContactPage() {
  return (
    <main>
    
      
      {/* Hero */}
      <section className="section pt-32">
        <div className="container text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Contactez-nous
          </h1>
          <p className="text-lg md:text-xl text-text-secondary">
            Notre équipe vous répond en moins de 24h. Posez-nous vos questions !
          </p>
        </div>
      </section>

      {/* Formulaire + Infos */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <ContactFAQ />

      
    </main>
  );
}