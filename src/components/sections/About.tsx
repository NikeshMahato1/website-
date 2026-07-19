import { Award, ShieldCheck, Target, Users } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const STATS = [
  { icon: Users, value: 1000, suffix: "+", label: "Happy Customers" },
  { icon: Award, value: 50, suffix: "+", label: "Top Brands" },
  { icon: Target, value: 500, suffix: "+", label: "Products" },
  { icon: ShieldCheck, value: 5, suffix: "★", label: "Customer Rating" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right">
            <span className="kicker">01 / About Us</span>
            <h2 className="font-display mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
              Chitwan&apos;s Most Trusted{" "}
              <span className="text-accent">Supplement Store</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">
              For years, Diet Nepal &amp; Health Mart Supplement has been the
              go-to destination for gym beginners, professional bodybuilders,
              athletes and personal trainers across Chitwan. We stock only
              100% genuine, authenticated products from the world&apos;s top
              nutrition brands — because your health and results should never
              be a gamble.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Our mission is simple: make premium sports nutrition and gym
              equipment accessible, affordable, and trustworthy for every
              fitness journey — from your very first protein shake to
              competition-day prep.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {[
                "100% Genuine & Authenticated Products",
                "Expert Guidance From Real Trainers",
                "Affordable, Transparent Pricing",
                "Fast Response on WhatsApp & Calls",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 border-b border-border py-3"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                  <span className="text-sm text-foreground/85">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="group bg-surface p-6 text-center transition-colors duration-300 hover:bg-surface-2 sm:p-10"
                >
                  <stat.icon className="mx-auto mb-4 h-6 w-6 text-accent" />
                  <div className="font-display text-4xl text-foreground sm:text-5xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
