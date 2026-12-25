"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "./home-data";
import { Reveal, SectionHeading } from "./section-heading";

export function FeaturedProjects({ pageHeading = false }: { pageHeading?: boolean }) {
  return (
    <section id="work" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our Work"
          title={
            <>
              Recent work, <span className="serif-accent text-[#A87F24]">live today</span>
            </>
          }
          description="Both projects below came to us through freelancing and are in use today. As new work ships, it joins this list."
          headingLevel={pageHeading ? "h1" : "h2"}
        />

        <div>
          {PROJECTS.map((project) => (
            <Reveal key={project.name}>
              <article className="grid gap-6 border-t border-[#E4E1D8] py-10 last:border-b sm:grid-cols-[240px_1fr_auto] sm:items-start sm:gap-10">
                <Image
                  src={project.logo}
                  alt={`${project.name} logo`}
                  width={280}
                  height={96}
                  className="h-14 w-auto max-w-52 object-contain object-left"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A87F24]">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight text-[#0F1D38]">
                    {project.name}
                  </h3>
                  <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#5C6575]">
                    {project.overview}
                  </p>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 border-b border-[#0F1D38] pb-1 text-[15px] font-medium text-[#0F1D38] transition hover:border-[#A87F24] hover:text-[#A87F24]"
                >
                  View Project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
