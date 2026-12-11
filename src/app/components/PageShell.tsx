"use client";

// Shared page chrome (navbar + contact modal + footer) so page content can
// stay server-rendered (better for SEO / AI crawlers) and be passed in as children.

import React, { useState } from "react";
import { Navbar } from "../home/layout/Navbar";
import { Footer } from "../home/layout/Footer";
import { ContactModal } from "../home/ui/ContactModal";

export function PageShell({ children }: { children: React.ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Navbar onContact={() => setIsModalOpen(true)} />
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      {children}
      <Footer />
    </div>
  );
}
