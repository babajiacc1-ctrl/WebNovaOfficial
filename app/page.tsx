"use client";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Portfolio } from "@/components/Portfolio";
import { Pricing } from "@/components/Pricing";
import { Clients } from "@/components/Clients";
import { Comparison } from "@/components/Comparison";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { WhatsAppFloating } from "@/components/WhatsAppFloating";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Portfolio />
      <Pricing />
      <Clients />
      <Comparison />
      <FinalCTA />
      <Footer />
      <WhatsAppFloating />
    </main>
  );
}
