"use client";

import type { ReactNode } from "react";
import { AmbientBackground } from "./ambient-background";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen font-sans text-[#0F1D38]">
      <AmbientBackground />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
