import { Card } from "@/ui/card";
import { stats } from "./data/stats";
import { Progress } from "@/ui/progress";


export default function StatsSection(){
    return(
        <section className="section">
            <div className="container">
                <div className="text-center">
                    <h2 className=" text-3xl md:text-4xl lg:text-5xl font-bold text-gradient">TaskFlow en chiffres</h2>
                    <p className="text-lg text-text-secondary">La confience de milliers d'équipes</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {stats.map((stat) => (
                        <Card
                        key={stat.label}
                        className="card text-center hover:scale-105 transition-transform"
                        >
                            <div className={` text-4xl md:text-5xl font-bold mb-2 ${stat.color} || '' `}>
                                {parseInt(stat.value).toLocaleString()}{stat.suffix || ''}
                            </div>

                            <p>{stat.label}</p>

                            <Progress
                            value={stat.pro}
                            className="h-5"
                            >{stat.value}</Progress>

                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}