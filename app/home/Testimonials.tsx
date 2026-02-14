import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const testimonialsData = [
    {
        etoil: "⭐⭐⭐⭐⭐",
        citation: "TaskFlow a transformé notre façon de travailler. On gagne 10h/semaine grâce à l'automatisation !",
        avatar: "https://i.pravatar.cc/150?img=1",
        nom: "Sarah Martin",
        post: "CEO @ StartupXYZ"
    },
    {
        etoil: "⭐⭐⭐⭐⭐",
        citation: "L'interface est intuitive et l'équipe super réactive. Impossible de s'en passer maintenant !",
        avatar: "https://i.pravatar.cc/150?img=12",
        nom: "Marc Dupont",
        post: "Product Manager @ TechCorp"
    },
    {
        etoil: "⭐⭐⭐⭐⭐",
        citation: "Les intégrations Slack et GitHub nous font gagner du temps. Un vrai game-changer pour nos sprints !",
        avatar: "https://i.pravatar.cc/150?img=5",
        nom: "Lisa Chen",
        post: "Tech Lead @ DevStudio"
    },
    {
        etoil: "⭐⭐⭐⭐⭐",
        citation: "Support impeccable et features régulièrement ajoutées. TaskFlow évolue vraiment avec nos besoins !",
        avatar: "https://i.pravatar.cc/150?img=33",
        nom: "Jean Moreau",
        post: "Founder @ CreativeAgency"
    },
    {
        etoil: "⭐⭐⭐⭐⭐",
        citation: "Nous avons réduit nos réunions de synchronisation de 40%. La collaboration en temps réel change tout !",
        avatar: "https://i.pravatar.cc/150?img=9",
        nom: "Emma Rodriguez",
        post: "Operations Manager @ GrowthCo"
    }
];

export default function Testimonials() {
    return (
        <section className="section bg-surface/30">
            <div className="container">
                <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gradient">
                    Ils nous font confiance
                </h2>
                <p className="text-center text-text-secondary text-lg md:text-xl mb-12">
                    Des retours positifs de nos utilisateurs
                </p>

                <Carousel
                    opts={{
                        align: "center",
                        loop: true,
                    }}
                    plugins={[
                        Autoplay({
                            delay: 3000,
                        })
                    ]}
                    className="max-w-4xl mx-auto"
                >
                    <CarouselContent >
                        {testimonialsData.map((testimonial, index) => (
                            <CarouselItem key={index}>
                                <div className="card p-8 text-center basis-1/2 md:basis-1/3 lg:basis-1/6">
                                    {/* Étoiles */}
                                    <p className="text-2xl mb-4">{testimonial.etoil}</p>
                                    
                                    {/* Citation */}
                                    <p className="text-lg text-text-secondary mb-8 italic">
                                        {testimonial.citation}
                                    </p>
                                    
                                    {/* Avatar + Info */}
                                    <div className="flex items-center justify-center gap-4">
                                        <Avatar className="w-12 h-12">
                                            <AvatarImage 
                                                src={testimonial.avatar} 
                                                alt={testimonial.nom} 
                                            />
                                            <AvatarFallback>
                                                {testimonial.nom.split(' ').map(n => n[0]).join('')}
                                            </AvatarFallback>
                                        </Avatar>
                                        
                                        <div className="text-left">
                                            <p className="font-semibold text-text-primary">
                                                {testimonial.nom}
                                            </p>
                                            <p className="text-sm text-text-secondary">
                                                {testimonial.post}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </div>
        </section>
    );
}