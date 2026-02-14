
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

    const logos=[
        {id:1, name:"Slack", src:"/slack.jpeg"},
        {id:2, name:"GitHub", src:"/github.jpeg"},
        {id:3, name:"Figma", src:"/Figma.jpeg"},
        {id:4, name:"Google Drive", src:"/Google_Drive.jpeg"},
        {id:5, name:"Notion", src:"/Notion.jpeg"},
        {id:6, name:"Stripe", src:"/stripe.jpeg"},
        {id:7, name:"Jira", src:"/Jira.jpeg"},
        {id:8, name:"Monday", src:"/Monday.jpeg"},
        {id:9, name:"Asana", src:"/Asana.jpeg"},
        {id:10, name:"Trello", src:"/Trello.jpeg"}
    ]

export default function SocialProof(){
    return(
        <section className="section">
    <div className="container">
        {/* Titre centré */}
        <h1 className="text-center text-3xl font-bold text-gradient mb-4">
            Utilisé par plus de 10 000 équipes
        </h1>
        
        {/* Sous-titre */}
        <p className="text-center text-text-secondary mb-12">
            Les meilleures équipes font confiance à TaskFlow
        </p>

        {/* Carousel ici */}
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
        >
            <CarouselContent>
                {
                    logos.map((logo)=>(
                        <CarouselItem
                            key={logo.id}
                            className="basis-1/2 md:basis-1/3 lg:basis-1/6"
                        >
                            <div className="flex items-center justify-center h-24 grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                                <img src={logo.src} alt={logo.name} className="max-h-12 max-w-full rounded-full" />
                            </div>
                        </CarouselItem>
                    ))
                }
            </CarouselContent>
        </Carousel>
    </div>
</section>
    )
}

{/**bg-gradient-to-r from-primary via-accent-light to-secondary */}