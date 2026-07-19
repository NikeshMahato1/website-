"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, MessageCircle, Phone, ShieldCheck, Star } from "lucide-react";
import { telLink, whatsappLink } from "@/lib/constants";

const TICKER_ITEMS = [
  "Whey Protein",
  "Creatine",
  "Pre-Workout",
  "Mass Gainers",
  "Fat Burners",
  "Vitamins",
  "Gym Equipment",
  "Accessories",
];

const HERO_STATS = [
  { value: "500+", label: "Genuine products in stock" },
  { value: "50+", label: "Top international brands" },
  { value: "1000+", label: "Athletes & lifters served" },
  { value: "5.0★", label: "Rated on Google Reviews" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-32"
    >
      {/* Background wash */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_-10%,rgba(255,90,31,0.14),transparent_55%)]" />
        <motion.div
          className="absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-accent/15 blur-[130px]"
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Giant ghost wordmark */}
        <div
          aria-hidden="true"
          className="font-display text-outline-faint absolute -right-8 top-24 hidden select-none text-[11rem] leading-none lg:block xl:text-[14rem]"
        >
          FUEL
        </div>
      </div>

      <motion.div
        style={{ y, opacity }}
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="kicker"
        >
          Chitwan&apos;s #1 Trusted Supplement Store
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display mt-6 text-[17vw] leading-[0.9] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
        >
          Premium Fuel
          <br />
          For <span className="text-accent">Serious</span>
          <br />
          <span className="text-outline">Results.</span>
        </motion.h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            100% genuine protein, creatine, pre-workout &amp; gym equipment —
            available now in Chitwan. Trusted by beginners, athletes &amp;
            professional bodybuilders alike.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-[4px] bg-accent px-7 py-4 font-heading text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-foreground"
            >
              Shop Products
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href={whatsappLink("Hi! I'd like to know more about your supplements.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[4px] bg-[#25D366] px-7 py-4 font-heading text-sm font-bold uppercase tracking-wider text-black transition-colors hover:bg-foreground"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={telLink()}
              className="inline-flex items-center gap-2 rounded-[4px] border border-border px-7 py-4 font-heading text-sm font-bold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </motion.div>
        </div>

        {/* Stat strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-14 grid grid-cols-2 border-t border-border md:grid-cols-4"
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="border-r border-border py-5 pr-4 last:border-r-0 md:px-5 md:first:pl-0 [&:nth-child(2)]:border-r-0 md:[&:nth-child(2)]:border-r"
            >
              <p className="font-display text-2xl text-foreground sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Marquee ticker */}
      <div className="relative mt-12 overflow-hidden border-y border-border bg-surface py-4">
        <div className="flex w-max animate-marquee items-center gap-8">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex shrink-0 items-center gap-8 font-display text-2xl uppercase text-foreground/80 sm:text-3xl"
            >
              {item}
              <span aria-hidden="true" className="text-accent">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Trust row */}
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-5 text-xs text-muted sm:px-6 sm:text-sm lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex text-accent">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
          <span>5★ rated by 200+ customers</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-accent" />
          <span>100% genuine guarantee</span>
        </div>
        <span className="hidden sm:inline">Fast local delivery across Chitwan</span>
      </div>
    </section>
  );
}
