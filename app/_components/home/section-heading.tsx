"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingLevel = "h2",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  headingLevel?: "h1" | "h2";
  align?: "center" | "left";
}) {
  const Heading = headingLevel;
  return (
    <Reveal className="mb-12 border-t border-[#0F1D38] pt-6 sm:mb-16">
      <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-10">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#A87F24]">
          {eyebrow}
        </p>
        <div className="max-w-3xl">
          <Heading className="text-balance text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[#0F1D38] sm:text-4xl lg:text-[2.9rem]">
            {title}
          </Heading>
          {description && (
            <p className="mt-5 max-w-2xl text-pretty text-[17px] leading-relaxed text-[#5C6575]">
              {description}
            </p>
          )}
        </div>
      </div>
    </Reveal>
  );
}
