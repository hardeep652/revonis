"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_LINKS } from "./home-data";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : !href.includes("#") && pathname === href;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? "border-b border-[#E4E1D8] bg-[#FAF9F6]/92 backdrop-blur-md"
          : "border-b border-transparent bg-[#FAF9F6]"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" aria-label="Revonis — home" className="shrink-0">
          <Image
            src="/revonis-logo.png"
            alt="Revonis"
            width={1254}
            height={218}
            sizes="140px"
            priority
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`text-[14px] transition-colors ${
                isActive(link.href)
                  ? "font-semibold text-[#0F1D38] underline decoration-[#A87F24] decoration-2 underline-offset-8"
                  : "text-[#5C6575] hover:text-[#0F1D38]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="group hidden items-center gap-1.5 rounded-md bg-[#0E1E3A] px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#1B335E] sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E4E1D8] text-[#0F1D38] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#E4E1D8] lg:hidden"
          >
            <div className="px-5 py-3 sm:px-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex min-h-11 items-center justify-between border-b border-[#EDEAE2] py-3 text-[16px] last:border-0 ${
                    isActive(link.href) ? "font-semibold text-[#0F1D38]" : "text-[#3E4757]"
                  }`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4 text-[#9AA1AF]" />
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="my-4 flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0E1E3A] px-4 py-3 text-[15px] font-medium text-white"
              >
                Let&apos;s Talk <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
