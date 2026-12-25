"use client";

import { About } from "../_components/home/about";
import { FinalCTA } from "../_components/home/final-cta";
import { PageShell } from "../_components/home/page-shell";
import { Process } from "../_components/home/process";
import { WhyRevonis } from "../_components/home/why-revonis";

export default function AboutPage() {
  return (
    <PageShell>
      <div className="pt-16">
        <About pageHeading />
      </div>
      <WhyRevonis />
      <Process />
      <FinalCTA />
    </PageShell>
  );
}
