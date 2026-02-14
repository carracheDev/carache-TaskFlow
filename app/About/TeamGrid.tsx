import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/ui/dialog";
import { team } from "./data/team";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/ui/hover-card";
import { Card } from "@/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/ui/avatar";
import { Button } from "@/ui/button";
import { Linkedin, Twitter } from "lucide-react";


export default function TeamGrid(){
    return(
       
       <section className="section">
          <div className="container flex flex-col gap-6">
            {/*  */}
            <div className="text-center">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-gradient">Rencontrez l'équipe</h2>
                <p className="text-text-secondary text-lg">Les personnes passionnées qui construisent TaskFlow</p>
            </div>

            {/* Grid des membres */}

            <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {
                    team.map((menber)=>(
                        <Dialog
                        key={menber.name}
                        >
                            <HoverCard >
                                    <HoverCardTrigger asChild>
                                                <DialogTrigger>
                                                    <Card className="card hover:scale-105 transition-transform">
                                                        <div>
                                                            <Avatar>
                                                                <AvatarImage src={menber.avatar} alt={menber.name}/>
                                                                <AvatarFallback>
                                                                {menber.name.split(' ').map(n => n[0]).join('')}
                                                            </AvatarFallback>
                                                            </Avatar>
                                                            
                                                        </div>
                                                            {/* Nom */}
                                                        <h3>{menber.name}</h3>

                                                         {/* Role */}
                                                         <p>{menber.role}</p>
                                                            {/* Bio courte */}
                                                         <p>
                                                            {menber.bio}
                                                         </p>
                                                          
                                                    </Card>
                                                </DialogTrigger>
                                    </HoverCardTrigger>

                                    {/* Hover Card (au survol) */}

                                    <HoverCardContent className="card">
                  <div className="flex gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarImage src={menber.avatar} alt={menber.name} />
                      <AvatarFallback>
                        {menber.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold">{menber.name}</h4>
                      <p className="text-sm text-primary">{menber.role}</p>
                      <p className="text-sm text-text-secondary mt-2">
                        {menber.bio}
                      </p>
                      <p className="text-xs text-text-secondary mt-2">
                        Cliquez pour en savoir plus
                      </p>
                    </div>
                  </div>
                </HoverCardContent>


                            {/* Dialog (au clic) */}
              <DialogContent className="max-w-2xl card">
                <DialogHeader>
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src={menber.avatar} alt={menber.name} />
                      <AvatarFallback>
                        {menber.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <DialogTitle className="text-2xl mb-1">
                        {menber.name}
                      </DialogTitle>
                      <p className="text-primary font-medium">
                        {menber.role}
                      </p>
                    </div>
                  </div>
                </DialogHeader>




                            <DialogDescription asChild>
                  <div className="space-y-4">
                    {/* Bio longue */}
                    <p className="text-text-primary leading-relaxed">
                      {menber.bioLong || menber.bio}
                    </p>

                    {/* Réseaux sociaux */}
                    {(menber.linkedin || menber.twitter) && (
                      <div className="flex gap-3 pt-4 border-t border-primary/10">
                        {menber.linkedin && (
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                          >
                            <a 
                              href={menber.linkedin} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2"
                            >
                              <Linkedin className="w-4 h-4" />
                              LinkedIn
                            </a>
                          </Button>
                        )}
                        {menber.twitter && (
                          <Button
                            variant="outline"
                            size="sm"
                            asChild
                          >
                            <a 
                              href={menber.twitter} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-2"
                            >
                              <Twitter className="w-4 h-4" />
                              Twitter
                            </a>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </DialogDescription>


            </DialogContent>
                                    
         </HoverCard>
        </Dialog>
                    ))
                }
            </div>
          </div>
       </section>
    )
}