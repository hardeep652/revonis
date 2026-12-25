"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, SectionHeading } from "./section-heading";

const VALUES = [
  {
    title: "Practical innovation",
    desc: "We use modern technology where it helps and skip it where it does not. No solutions looking for a problem.",
  },
  {
    title: "Security and ownership",
    desc: "Proper controls from day one — and the code belongs to your business completely, with no lock-in.",
  },
  {
    title: "Clear communication",
    desc: "Regular updates and honest timelines. You always know what is done and what comes next.",
  },
  {
    title: "Built to last",
    desc: "Systems that keep working well as your business grows, with support long after launch.",
  },
];

export function About({ pageHeading = false }: { pageHeading?: boolean }) {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Revonis"
          headingLevel={pageHeading ? "h1" : "h2"}
          title={
            <>
              A small studio, <span className="serif-accent text-[#A87F24]">serious about the work</span>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="space-y-5 text-[17px] leading-relaxed text-[#5C6575]">
              <p>
                Revonis is a software development and digital solutions studio for
                businesses that have outgrown spreadsheets and off-the-shelf tools, but
                do not need a full in-house engineering team. We build the websites,
                platforms, automations, and internal tools that keep your operation moving.
              </p>
              <p>
                Most of our work starts with a simple problem: a manual step that eats an
                hour every week, a website that undersells the quality of your work, or a
                system that cannot keep up as you grow. We understand how you operate
                first, then build something that fits.
              </p>
              <p>
                Our delivered work spans education and travel businesses — including
                Nirmaan Academy and Ambica Travels — and we bring the same calm,
                practical approach to every engagement: clear pricing, regular updates,
                and code you fully own.
              </p>
            </div>
            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-2 rounded-md bg-[#0E1E3A] px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#1B335E]"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div>
            {VALUES.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.05}>
                <article className="grid gap-2 border-t border-[#E4E1D8] py-6 last:border-b sm:grid-cols-[1fr_1.4fr] sm:gap-8">
                  <h3 className="font-medium tracking-tight text-[#0F1D38]">{value.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#5C6575]">{value.desc}</p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <blockquote className="mt-10 border-l-2 border-[#A87F24] pl-6">
                <p className="serif-accent text-2xl leading-snug text-[#0F1D38]">
                  Every ambitious team, regardless of size, deserves software that fits
                  how they actually work.
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
