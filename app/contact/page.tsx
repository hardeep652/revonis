"use client";

import { ArrowUpRight } from "lucide-react";
import { ContactDetails, ContactInquiry } from "../_components/home/final-cta";
import { PageShell } from "../_components/home/page-shell";
import { Reveal } from "../_components/home/section-heading";

export default function ContactPage() {
  return (
    <PageShell>
      <section className="relative px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.28em] text-[#A87F24]">
                <span aria-hidden className="h-px w-8 bg-[#A87F24]" />
                Contact
              </p>
              <h1 className="mt-4 text-balance text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-[#0F1D38] sm:text-5xl">
                Have an Idea?{" "}
                <span className="serif-accent text-[#A87F24]">Let&apos;s build it properly.</span>
              </h1>
              <p className="mt-6 max-w-md leading-relaxed text-[#5C6575]">
                Tell us about your project, or book a discovery call. We reply with
                honest next steps — scope, timeline, and what it will take to ship.
              </p>
              <div className="mt-10">
                <ContactDetails />
              </div>
              <a
                href="mailto:hello@revonis.com?subject=Discovery%20Call"
                className="group mt-6 inline-flex items-center gap-2 rounded-md bg-[#0E1E3A] px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#1B335E]"
              >
                Book a Discovery Call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="border border-[#E4E1D8] bg-white p-6 sm:p-9">
                <h2 className="mb-7 text-xl font-medium tracking-tight text-[#0F1D38]">
                  Project Inquiry
                </h2>
                <ContactInquiry />
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16">
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-xl font-medium tracking-tight text-[#0F1D38]">Our Office</h2>
              <a
                href="https://www.google.com/maps?q=23.073444,72.569222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#0F1D38] transition hover:text-[#A87F24]"
              >
                Open in Maps <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="overflow-hidden border border-[#E4E1D8]">
              <iframe
                title="Revonis office location in Ahmedabad"
                src="https://www.google.com/maps?q=23.073444,72.569222&z=15&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full grayscale-[20%] sm:h-96"
                style={{ border: 0 }}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
