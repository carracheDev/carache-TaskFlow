import { Button } from "@/ui/button";
import ComparisonTable from "./ComparisonTable";
import FeaturesHero from "./FeaturesHero";
import IntegrationsGrid from "./IntegrationsGrid";

export default function Features(){
    return(

        <main>
            <FeaturesHero />
            <ComparisonTable />
            <IntegrationsGrid />

            {/* CTA */}


            <section className="section">
                <div className="container  flex flex-col gap-2">
                    <h1 className="text-center text-2xl md:text-3xl lg:text-5xl font-semibold text-gradient ">Essayez toutes ces fonctionnalité gratuitement</h1>
                    <div className=" flex justify-center items-center">
                    <Button className="text-center text-md " variant="default">Commencer maintenant →</Button>
                    </div>
                </div>
            </section>
        </main>
    )
}