"use client";

import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { categories } from "@/data/categories";
import { whatsappLink } from "@/lib/constants";

export default function Categories() {
  return (
    <section id="categories" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          label="Categories"
          title={
            <>
              Everything Your <span className="text-accent">Training</span>{" "}
              Needs
            </>
          }
          description="From your first tub of whey to full home-gym setups — explore our full range of categories."
        />

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.04} direction="up" className="h-full">
              <a
                href={whatsappLink(`Hi! I'm interested in ${cat.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col justify-between bg-surface p-5 transition-colors duration-300 hover:bg-accent sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 font-heading text-xs font-semibold text-muted/60 group-hover:text-black/50"
                >
                  0{i + 1}
                </span>
                <div>
                  <cat.icon
                    className="h-7 w-7 text-accent transition-colors duration-300 group-hover:text-black"
                    strokeWidth={1.75}
                  />
                  <h3 className="mt-5 font-heading text-base font-bold uppercase tracking-wide transition-colors duration-300 group-hover:text-black sm:text-lg">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted transition-colors duration-300 group-hover:text-black/70 sm:text-sm">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-accent group-hover:text-black">
                    {cat.count}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-black" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
