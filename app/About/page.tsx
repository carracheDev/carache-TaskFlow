import Timeline from "./Timeline";
import ValuesSection from "./ValuesSection";
import TeamGrid from "./TeamGrid";
import StatsSection from "./StatsSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import AboutHero from "./AboutHero";


export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <Timeline />
      <ValuesSection />
      <TeamGrid />
      <StatsSection />
      {/* CTA */}
      <section className="section bg-gradient-to-r from-primary to-secondary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Rejoignez l'aventure !
          </h2>
          <p className="text-white/90 text-lg mb-6">
            Nous recrutons des talents passionnés
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/">
              Voir les offres d'emploi →
            </Link>
          </Button>
        </div>
      </section>
      
      
    </main>
  );
}