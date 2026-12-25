"use client";

import { WHY_REVONIS } from "./home-data";
import { Reveal } from "./section-heading";

export function WhyRevonis() {
  return (
    <section id="why-revonis" className="bg-[#0E1E3A] px-5 py-20 text-white sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 border-t border-white pt-6 sm:mb-16">
          <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-10">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#D4A94E]">
              Why Revonis
            </p>
            <div className="max-w-3xl">
              <h2 className="text-balance text-3xl font-medium leading-[1.12] tracking-[-0.02em] sm:text-4xl lg:text-[2.9rem]">
                A technology partner,{" "}
                <span className="serif-accent text-[#D4A94E]">not just a vendor</span>
              </h2>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-300">
                Clear communication, honest pricing, and code you fully own — from the
                first conversation to long after launch.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_REVONIS.map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.06}>
              <article className="border-t border-white/20 py-7">
                <p className="font-mono text-sm text-[#D4A94E]">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-300">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
