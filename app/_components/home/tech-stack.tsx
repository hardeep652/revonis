"use client";

import { TECH_CATEGORIES } from "./home-data";
import { Reveal, SectionHeading } from "./section-heading";

export function TechStack() {
  return (
    <section id="technologies" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Technologies"
          title={
            <>
              Tools we work with, <span className="serif-accent text-[#A87F24]">day to day</span>
            </>
          }
          description="A modern, well-supported stack — each piece chosen because it fits your project, not because it is fashionable."
        />

        <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {TECH_CATEGORIES.map((category, i) => (
            <Reveal key={category.label} delay={i * 0.05}>
              <div className="border-t border-[#0F1D38] py-7">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#A87F24]">
                  {category.label}
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {category.items.map((item) => (
                    <li key={item.name} className="text-[16px] text-[#0F1D38]">
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
