import { Card } from "@/components/ui/card";
import { Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "hello@taskflow.com",
    cta: "Envoyer un email",
    href: "mailto:hello@taskflow.com"
  },
  {
    icon: MessageCircle,
    title: "Chat en direct",
    description: "9h-18h (Lun-Ven)",
    cta: "Démarrer le chat",
    href: "#"
  },
  {
    icon: Phone,
    title: "Téléphone",
    description: "+33 1 23 45 67 89",
    cta: "Appeler",
    href: "tel:+33123456789"
  },
  {
    icon: MapPin,
    title: "Adresse",
    description: "42 rue du Code, 75001 Paris",
    cta: "Voir sur la carte",
    href: "https://maps.google.com"
  }
];

export default function ContactInfo() {
  return (
    <div className="space-y-6 grid grid-cols-1 gap-5">
      <div className="mb-8">
        <h3 className="text-2xl font-bold mb-2">Autres moyens de contact</h3>
        <p className="text-text-secondary">
          Choisissez le canal qui vous convient le mieux
        </p>
      </div>

      {contactMethods.map((method) => (
        <Card key={method.title} className="p-6 card">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <method.icon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold mb-1">{method.title}</h4>
              <p className="text-text-secondary text-sm mb-3">
                {method.description}
              </p>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="card"
              >
                <a href={method.href} target={method.href.startsWith('http') ? '_blank' : undefined}>
                  {method.cta}
                </a>
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}