"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { CONTACT } from "./home-data";
import { Reveal } from "./section-heading";

type Inquiry = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
};

const EMPTY: Inquiry = {
  name: "",
  email: "",
  company: "",
  projectType: "Custom Website",
  budget: "Not sure yet",
  description: "",
};

const inputClass =
  "w-full rounded-md border border-[#D8D4C8] bg-white px-4 py-3 text-[15px] text-[#0F1D38] placeholder:text-[#9AA1AF] outline-none transition focus:border-[#A87F24]";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-[13px] font-medium text-[#3E4757]">{label}</span>
      {children}
    </label>
  );
}

export function ContactInquiry() {
  const [form, setForm] = useState<Inquiry>(EMPTY);
  const [opened, setOpened] = useState(false);

  const update =
    (key: keyof Inquiry) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Project Inquiry — ${form.projectType} (${form.name})`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company ? `Company / Business: ${form.company}` : null,
      `Project Type: ${form.projectType}`,
      `Estimated Budget: ${form.budget}`,
      "",
      "Project Description:",
      form.description,
    ]
      .filter(Boolean)
      .join("\n");
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  if (opened) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-4 py-14 text-center">
        <CheckCircle2 className="h-14 w-14 text-emerald-700" />
        <h3 className="mt-6 text-2xl font-medium tracking-tight text-[#0F1D38]">Almost there, {form.name.split(" ")[0]}.</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-[#5C6575]">
          Your email app should have opened with your inquiry ready to send to{" "}
          {CONTACT.email}. Just press send there — we will reply to {form.email}.
        </p>
        <button
          type="button"
          onClick={() => {
            setOpened(false);
            setForm(EMPTY);
          }}
          className="mt-8 rounded-md border border-[#D8D4C8] px-6 py-3 text-sm font-medium text-[#0F1D38] transition hover:border-[#A87F24]"
        >
          Write another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label="Your name *">
        <input
          required
          value={form.name}
          onChange={update("name")}
          placeholder="Full name"
          autoComplete="name"
          className={inputClass}
        />
      </Field>
      <Field label="Email *">
        <input
          required
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="you@company.com"
          autoComplete="email"
          className={inputClass}
        />
      </Field>
      <Field label="Company / Business">
        <input
          value={form.company}
          onChange={update("company")}
          placeholder="Business name (optional)"
          autoComplete="organization"
          className={inputClass}
        />
      </Field>
      <Field label="Project type">
        <select value={form.projectType} onChange={update("projectType")} className={`${inputClass} appearance-none `}>
          {[
            "Custom Website",
            "Web Application",
            "Custom Software",
            "SaaS Product",
            "E-commerce",
            "Automation / Integration",
            "Maintenance & Support",
            "Something else",
          ].map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </Field>
      <Field label="Estimated budget" className="sm:col-span-2">
        <select value={form.budget} onChange={update("budget")} className={`${inputClass} appearance-none `}>
          {["Not sure yet", "Under ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹3,00,000", "₹3,00,000+"].map(
            (option) => (
              <option key={option}>{option}</option>
            ),
          )}
        </select>
      </Field>
      <Field label="Project description *" className="sm:col-span-2">
        <textarea
          required
          rows={5}
          value={form.description}
          onChange={update("description")}
          placeholder="What are you building, who is it for, and what should it achieve?"
          className={`${inputClass} resize-none`}
        />
      </Field>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#0E1E3A] px-8 py-4 text-[15px] font-medium text-white transition hover:bg-[#1B335E] sm:w-auto"
        >
          Submit Inquiry
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <p className="mt-3 text-[13px] text-[#8A919E]">
          Submitting opens your email app with the inquiry addressed to {CONTACT.email}.
        </p>
      </div>
    </form>
  );
}

export function ContactDetails() {
  return (
    <dl>
      <div className="grid gap-1 border-t border-[#E4E1D8] py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
        <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A919E]">
          <Mail className="h-4 w-4 text-[#A87F24]" /> Email
        </dt>
        <dd>
          <a href={`mailto:${CONTACT.email}`} className="group inline-flex items-center gap-1.5 font-medium text-[#0F1D38] transition hover:text-[#A87F24]">
            {CONTACT.email}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </dd>
      </div>
      <div className="grid gap-1 border-t border-[#E4E1D8] py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
        <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A919E]">
          <Phone className="h-4 w-4 text-[#A87F24]" /> Phone
        </dt>
        <dd className="space-y-1">
          {CONTACT.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="block font-medium text-[#0F1D38] transition hover:text-[#A87F24]">
              {phone}
            </a>
          ))}
        </dd>
      </div>
      <div className="grid gap-1 border-y border-[#E4E1D8] py-5 sm:grid-cols-[140px_1fr] sm:gap-6">
        <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A919E]">
          <MapPin className="h-4 w-4 text-[#A87F24]" /> Office
        </dt>
        <dd className="leading-relaxed text-[#3E4757]">
          {CONTACT.addressLines.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </dd>
      </div>
    </dl>
  );
}

export function FinalCTA() {
  return (
    <section id="contact" className="bg-white px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 border-t border-[#0F1D38] pt-6 sm:mb-16">
          <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-10">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#A87F24]">
              Start a Project
            </p>
            <h2 className="max-w-3xl text-balance text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[#0F1D38] sm:text-4xl lg:text-[2.9rem]">
              Have an idea? <span className="serif-accent text-[#A87F24]">Let&apos;s build it properly.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="max-w-md text-[17px] leading-relaxed text-[#5C6575]">
              Tell us what you are building. We will reply with honest next steps —
              scope, timeline, and what it will take to ship it well.
            </p>
            <div className="mt-9">
              <ContactDetails />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactInquiry />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
