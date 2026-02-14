"use client"

import Image from "next/image";
import Hero from "@/home/Hero";
import SocialProof from "@/home/SocialProof";
import FeaturesPreview from "@/home/FeaturesPreview";
import HowItWorks from "@/home/HowItWorks";
import PricingTeaser from "@/home/PricingTeaser";
import Testimonials from "@/home/Testimonials";
import FAQPreview from "./home/FAQPreview";
import CTA from "./home/CTA";



export default function Home() {
  return (
   <main>
    <Hero />
    <SocialProof />
    <FeaturesPreview />
    <HowItWorks />
    <PricingTeaser />
    <Testimonials />
    <FAQPreview />
    <CTA />
   </main>
  );
}
