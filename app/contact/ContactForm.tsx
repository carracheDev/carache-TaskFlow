


"use client"

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";
import { useForm } from "react-hook-form";


// Schéma de validation Zod
const contactSchema = z.object({
  subject: z.string().min(1, "Veuillez sélectionner un sujet"),
  // use a simple enum; validation message will come from zod's default error
  type: z.enum(["particulier", "entreprise"]),
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  company: z.string().optional(),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
  newsletter: z.boolean().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      newsletter: false,
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);

    // Simuler un envoi (2 secondes)
    setTimeout(() => {
      console.log("Données du formulaire :", data);
      
      setLoading(false);
      
      toast({
        title: "✅ Message envoyé !",
        description: "Notre équipe vous répondra dans les 24h.",
      });

      reset();
    }, 2000);
  };

  return (
    <Card className="p-8  card">
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        
        {/* Sujet */}
        <div>
          <Label htmlFor="subject" className="text-text-secondary text-xl font-semibold">Sujet *</Label>
          <Select  onValueChange={(value) => setValue("subject", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Choisissez un sujet" />
            </SelectTrigger>
            <SelectContent className="card">
              <SelectItem value="support">Support technique</SelectItem>
              <SelectItem value="sales">Question commerciale</SelectItem>
              <SelectItem value="partnership">Partenariat</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
          {errors.subject && (
            <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>
          )}
        </div>

        {/* Type de demande */}
        <div className="">
          <Label>Type de demande *</Label>
          <RadioGroup
            onValueChange={(value) => setValue("type", value as "particulier" | "entreprise")}
            className="flex gap-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="particulier" id="particulier" />
              <Label htmlFor="particulier">Particulier</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="entreprise" id="entreprise" />
              <Label htmlFor="entreprise">Entreprise</Label>
            </div>
          </RadioGroup>
          {errors.type && (
            <p className="text-red-500 text-sm mt-1">{errors.type.message}</p>
          )}
        </div>

        {/* Nom */}
        <div className="">
          <Label htmlFor="name">Nom complet *</Label>
          <Input
            id="name"
            placeholder="John Doe"
            {...register("name")}
            className="card"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            {...register("email")}
            className="card"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Entreprise (conditionnel) */}
        {watch("type") === "entreprise" && (
          <div>
            <Label htmlFor="company">Entreprise</Label>
            <Input
              id="company"
              placeholder="Nom de l'entreprise"
              {...register("company")}
              className="card"
            />
          </div>
        )}

        {/* Message */}
        <div>
          <Label htmlFor="message">Message *</Label>
          <Textarea
            id="message"
            placeholder="Décrivez votre demande..."
            rows={5}
            {...register("message")}
            className="card"
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
          )}
        </div>

        {/* Newsletter */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="newsletter"
            onCheckedChange={(checked) => setValue("newsletter", checked as boolean)}
          />
          <Label htmlFor="newsletter" className="cursor-pointer">
            Je souhaite recevoir la newsletter
          </Label>
        </div>

        {/* Bouton Submit */}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Envoi en cours..." : "Envoyer le message"}
        </Button>
      </form>
    </Card>
  );
}