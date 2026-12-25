"use client";

import { About } from "./about";
import { FAQ } from "./faq";
import { FeaturedProjects } from "./featured-projects";
import { FinalCTA } from "./final-cta";
import { Hero } from "./hero";
import { PageShell } from "./page-shell";
import { Process } from "./process";
import { Services } from "./services";
import { TechStack } from "./tech-stack";
import { Testimonials } from "./testimonials";
import { WhyRevonis } from "./why-revonis";

export default function RevonisPage() {
  return (
    <PageShell>
      <Hero />
      <Services />
      <FeaturedProjects />
      <About />
      <Process />
      <TechStack />
      <WhyRevonis />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </PageShell>
  );
}
