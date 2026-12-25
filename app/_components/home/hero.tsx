"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "./home-data";

export function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  });

  return (
    <section className="px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:pb-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          {...fade(0)}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E1D8] pb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5C6575]"
        >
          <span>Software Development &amp; Digital Solutions</span>
          <span className="inline-flex items-center gap-2 text-[#0F1D38]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Open for new projects
          </span>
          <span className="hidden sm:inline">Ahmedabad, India</span>
        </motion.div>

        <div className="grid gap-10 pt-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:pt-16">
          <motion.h1
            {...fade(0.08)}
            className="text-balance text-[2.9rem] font-medium leading-[1.04] tracking-[-0.03em] text-[#0F1D38] sm:text-6xl lg:text-[4.6rem]"
          >
            We build websites and software for businesses that are{" "}
            <span className="serif-accent text-[#A87F24]">ready to grow.</span>
          </motion.h1>

          <motion.div {...fade(0.2)} className="flex flex-col justify-end">
            <p className="text-pretty text-lg leading-relaxed text-[#5C6575]">
              Revonis designs, develops and delivers scalable software solutions,
              modern web applications and digital experiences — turning ideas into
              powerful digital products.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-[#0E1E3A] px-6 py-3.5 text-[15px] font-medium text-white transition hover:bg-[#1B335E]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/work"
                className="group inline-flex items-center gap-1.5 border-b border-[#0F1D38] pb-1 text-[15px] font-medium text-[#0F1D38] transition hover:border-[#A87F24] hover:text-[#A87F24]"
              >
                Explore Our Work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div {...fade(0.35)} className="mt-16 grid gap-10 border-t border-[#E4E1D8] pt-10 sm:grid-cols-2 lg:mt-20">
          {PROJECTS.map((project) => (
            <article key={project.name}>
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                width={240}
                height={80}
                className="h-11 w-auto max-w-44 object-contain object-left"
              />
              <h2 className="mt-5 text-xl font-medium tracking-tight text-[#0F1D38]">
                {project.name}
                <span className="ml-3 align-middle font-mono text-[11px] font-normal uppercase tracking-[0.18em] text-[#A87F24]">
                  {project.category}
                </span>
              </h2>
              <p className="mt-2 max-w-md leading-relaxed text-[#5C6575]">{project.overview}</p>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 inline-flex items-center gap-1.5 border-b border-[#0F1D38] pb-0.5 text-sm font-medium text-[#0F1D38] transition hover:border-[#A87F24] hover:text-[#A87F24]"
              >
                Visit website
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
