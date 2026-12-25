"use client";

import { SERVICES } from "./home-data";
import { Reveal, SectionHeading } from "./section-heading";

export function Services() {
  return (
    <section id="services" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              What we can build <span className="serif-accent text-[#A87F24]">for you</span>
            </>
          }
          description="From a first website to a full software platform — one team for design, engineering, and long-term support."
        />

        <div>
          {SERVICES.map((service, i) => (
            <Reveal key={service.title}>
              <article className="group grid gap-3 border-t border-[#E4E1D8] py-8 transition-colors last:border-b hover:bg-white/60 sm:py-9 md:grid-cols-[64px_1fr_1.2fr] md:gap-8 md:px-4">
                <span className="font-mono text-sm text-[#A87F24]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl font-medium tracking-tight text-[#0F1D38] sm:text-2xl">
                  {service.title}
                </h3>
                <div>
                  <p className="leading-relaxed text-[#5C6575]">{service.description}</p>
                  <p className="mt-3 text-sm text-[#8A919E]">{service.tech.join("  ·  ")}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
