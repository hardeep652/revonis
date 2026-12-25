"use client";

import { PROCESS_STEPS } from "./home-data";
import { Reveal, SectionHeading } from "./section-heading";

export function Process() {
  return (
    <section id="process" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How We Work"
          title={
            <>
              From first call to <span className="serif-accent text-[#A87F24]">launch</span>
            </>
          }
          description="No black box. You see the plan, review the design, and get updates at every stage."
        />

        <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={(i % 3) * 0.06}>
                <div className="border-t border-[#0F1D38] py-7">
                  <p className="font-mono text-sm text-[#A87F24]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-lg font-medium tracking-tight text-[#0F1D38]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#5C6575]">{step.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
