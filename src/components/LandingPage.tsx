"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { YellowBanner } from "@/components/YellowBanner";
import { CTAButton } from "@/components/CTAButton";
import { FlowchartGallery } from "@/components/FlowchartGallery";
import { LeadFormModal } from "@/components/LeadFormModal";
import { Footer } from "@/components/Footer";

export function LandingPage() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <main className="flex-1 text-center text-neutral-800">
      <Header />
      <YellowBanner />

      <h1 className="mx-auto mt-8 max-w-3xl px-4 text-3xl font-bold leading-tight text-neutral-900 sm:text-4xl lg:text-[42px]">
        Discover The Ultimate Systems Guide For AFH &amp; Garage Conversion Owners
        Who Want More Time &amp; Profit
      </h1>

      <p className="mx-auto mt-5 max-w-2xl px-4 text-lg sm:text-xl lg:text-[22px]">
        Download Our Free PDF Guide To See All The Systems Your AFH Renovation
        &amp; Senior Care Business Needs To Run Seamlessly (and Profitably)
        Without Burning You Out
      </p>

      <CTAButton onClick={() => setFormOpen(true)} />

      <FlowchartGallery />

      <CTAButton onClick={() => setFormOpen(true)} />

      <LeadFormModal isOpen={formOpen} onClose={() => setFormOpen(false)} />

      <Footer />
    </main>
  );
}
