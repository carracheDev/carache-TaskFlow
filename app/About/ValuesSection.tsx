import { Card } from "@/ui/card";
import { values } from "./data/values";


export default function ValuesSection(){
    return(
        <section className="section">
            <div className="container">
                <h1 className="text-3xl mb-4 md:text-4xl lg:text-5xl text-center font-bold text-gradient">Ce qui nous anime</h1>

                <p className="text-center mb-12 text-lg text-text-secondary">Les principes qui guident nos décisions</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {values.map((valeur)=>(
                        <div
                        key={valeur.icon}
                        >
                            <Card className="card text-center">
                                <div className="text-3xl">
                                    {valeur.icon}
                                </div>
                                <h2 className="font-bold text-xl">{valeur.title}</h2>
                                <p className="text-lg text-text-secondary">{valeur.description}</p>
                            </Card>
                            
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}