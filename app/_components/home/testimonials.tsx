"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TESTIMONIALS } from "./home-data";
import { Reveal, SectionHeading } from "./section-heading";

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Client Words"
          title={
            <>
              What our clients <span className="serif-accent text-[#A87F24]">say</span>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {TESTIMONIALS.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col border-t border-[#0F1D38] pt-8">
                <blockquote className="flex-1 text-pretty text-xl leading-relaxed text-[#0F1D38]">
                  <span className="serif-accent text-[#A87F24]">“</span>
                  {item.quote}
                  <span className="serif-accent text-[#A87F24]">”</span>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <Image
                    src={item.logo}
                    alt={`${item.name} logo`}
                    width={120}
                    height={80}
                    className="h-10 w-auto max-w-28 object-contain"
                  />
                  <span>
                    <span className="block font-medium text-[#0F1D38]">{item.name}</span>
                    <span className="block text-sm text-[#5C6575]">{item.role}</span>
                  </span>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${item.name}`}
                    className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E4E1D8] text-[#5C6575] transition hover:border-[#A87F24] hover:text-[#A87F24]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
