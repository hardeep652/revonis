"use client";

import { FAQ } from "../_components/home/faq";
import { FinalCTA } from "../_components/home/final-cta";
import { PageShell } from "../_components/home/page-shell";
import { Process } from "../_components/home/process";
import { Services } from "../_components/home/services";
import { TechStack } from "../_components/home/tech-stack";

export default function ServicesPage() {
  return (
    <PageShell>
      <div className="pt-16">
        <Services />
      </div>
      <Process />
      <TechStack />
      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}
