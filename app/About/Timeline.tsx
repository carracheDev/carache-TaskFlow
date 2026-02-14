import { Badge } from "@/ui/badge"
import {timelineEvents} from "./data/timeline"
import { Card } from "@/ui/card"
import ScrollReveal from "@/components/animations/ScrollReveal"

export default function Timeline(){

    return(
        <section className="section">
            <div className="container">
                <h1 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-gradient">Notre histoire </h1>

                <p className="text-center text-text-secondary text-lg ">De l'idée initiale à aujourd'hui</p>


                {/* Timeline */}

                <div>
                    <div className="hidden md:block absolute top-6 left-0 right-0 h-1 bg-primary/20"/>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {timelineEvents.map((event, index) =>(
                            <div
                            key={event.year}
                            data-index={index}
                            >
                                <div className="flex flex-col justify-center items-center">
                                        <Badge className="mb-1 text-sm px-3 py-0">{event.year}</Badge>
                                        <div className="w-3 h-3 rounded-full bg-primary border-2 border-background"></div>
                                </div>

                                <ScrollReveal delay={index * 0.06}>
                                  <Card className="card text-center transition-transform py-4 gap-4">
                                      <div className="text-2xl mb-1">{event.icon}</div>
                                      <h1 className="font-bold text-base mb-1">{event.title}</h1>
                                      <p className="text-sm text-text-secondary">{event.description}</p>
                                  </Card>
                                </ScrollReveal>

                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}