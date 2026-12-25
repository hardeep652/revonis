"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "./home-data";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.44v6.3ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "Our Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Process", href: "/#process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Web Development", href: "/services" },
      { label: "Custom Software", href: "/services" },
      { label: "Backend & APIs", href: "/services" },
      { label: "SaaS Development", href: "/services" },
      { label: "E-commerce", href: "/services" },
      { label: "Automation", href: "/services" },
    ],
  },
  {
    heading: "Technologies",
    links: [
      { label: "React & Next.js", href: "/#technologies" },
      { label: "Java & Spring Boot", href: "/#technologies" },
      { label: "Node.js & Python", href: "/#technologies" },
      { label: "PostgreSQL & Redis", href: "/#technologies" },
      { label: "AWS & Docker", href: "/#technologies" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-[#0E1E3A] px-5 pb-10 pt-16 sm:px-8">
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 pb-14 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Image
              src="/revonis-logo.png"
              alt="Revonis"
              width={1254}
              height={218}
              sizes="180px"
              className="h-9 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-sm leading-relaxed text-slate-400">
              Revonis is a software development and digital solutions studio helping
              businesses transform ideas into reliable digital products.
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 text-[13px] font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Open for New Projects
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "Instagram", href: CONTACT.instagram, Icon: InstagramIcon },
                { label: "LinkedIn", href: CONTACT.linkedin, Icon: LinkedinIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Revonis on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-white/20 text-slate-300 transition hover:border-[#D4A94E] hover:text-white"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {COLUMNS.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h3 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  {column.heading}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[15px] text-slate-300 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Contact
              </h3>
              <ul className="mt-5 space-y-4 text-[15px] text-slate-300">
                <li>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="group inline-flex items-center gap-2 transition hover:text-white"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#D4A94E]" />
                    {CONTACT.email}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </a>
                </li>
                {CONTACT.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="inline-flex items-center gap-2 transition hover:text-white"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#D4A94E]" />
                      {phone}
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-2 leading-relaxed text-slate-400">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D4A94E]" />
                  <span>
                    {CONTACT.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/[0.07] pt-8 text-sm text-slate-500 sm:flex-row sm:items-center">
          <span>© {year} Revonis. All rights reserved.</span>
          <span>Software Development &amp; Digital Solutions · Ahmedabad, India</span>
        </div>
      </div>
    </footer>
  );
}
