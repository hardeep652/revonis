"use client";

import { FeaturedProjects } from "../_components/home/featured-projects";
import { FinalCTA } from "../_components/home/final-cta";
import { PageShell } from "../_components/home/page-shell";
import { Testimonials } from "../_components/home/testimonials";

export default function WorkPage() {
  return (
    <PageShell>
      <div className="pt-16">
        <FeaturedProjects pageHeading />
      </div>
      <Testimonials />
      <FinalCTA />
    </PageShell>
  );
}
