"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle, Dumbbell } from "lucide-react";
import { telLink, whatsappLink } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Categories", href: "#categories" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-border bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "py-3" : "py-5"
          }`}
        >
          <Link
            href="#home"
            className="flex items-center gap-2.5 font-display text-xl tracking-wide sm:text-2xl"
          >
            <span className="grid h-9 w-9 place-items-center rounded-[4px] bg-accent text-black">
              <Dumbbell className="h-5 w-5" strokeWidth={2.5} />
            </span>
            <span className="hidden sm:inline">
              Diet Nepal <span className="text-accent">&</span> Health Mart
            </span>
            <span className="sm:hidden">DN Health Mart</span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-foreground/70"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={telLink()}
              className="flex items-center gap-2 rounded-[4px] border border-border px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-foreground/90 transition-colors hover:border-accent hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5" />
              Call Now
            </a>
            <a
              href={whatsappLink("Hi! I'd like to know more about your supplements.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-[4px] bg-accent px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-foreground"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center h-10 w-10 rounded-[4px] border border-border text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl px-4 py-6 sm:px-6"
          >
            <nav
              aria-label="Mobile"
              className="flex flex-col gap-4 font-display text-2xl uppercase"
            >
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 border-b border-border/70 pb-3 last:border-none"
                >
                  <span className="font-heading text-xs font-semibold text-accent">
                    0{i + 1}
                  </span>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={telLink()}
                className="flex items-center justify-center gap-2 rounded-[4px] border border-border px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
              <a
                href={whatsappLink("Hi! I'd like to know more about your supplements.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-[4px] bg-accent px-4 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-black"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
