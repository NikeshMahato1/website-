import {
  BadgeCheck,
  HandCoins,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Products",
    desc: "Every item verified with authentic seals & batch codes — no fakes, ever.",
  },
  {
    icon: HandCoins,
    title: "Affordable Prices",
    desc: "Competitive local pricing without compromising on product quality.",
  },
  {
    icon: MessageCircleHeart,
    title: "Expert Guidance",
    desc: "Free advice on stacking, dosage & timing from real fitness experts.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Brands",
    desc: "Curated selection from the world's most respected supplement brands.",
  },
  {
    icon: Zap,
    title: "Fast Response",
    desc: "Quick replies on WhatsApp & calls — get answers in minutes, not days.",
  },
  {
    icon: Sparkles,
    title: "Wide Selection",
    desc: "500+ products across protein, gainers, pre-workouts & equipment.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          label="Why Choose Us"
          title={
            <>
              Built On <span className="text-accent">Trust &amp; Results</span>
            </>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.05} className="h-full">
              <div className="group relative h-full bg-surface p-7 transition-colors duration-300 hover:bg-surface-2 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-6 font-heading text-xs font-semibold text-muted/50"
                >
                  0{i + 1}
                </span>
                <reason.icon
                  className="h-7 w-7 text-accent transition-transform duration-300 group-hover:-translate-y-1"
                  strokeWidth={1.75}
                />
                <h3 className="mt-6 font-heading text-base font-bold uppercase tracking-wide sm:text-lg">
                  {reason.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {reason.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
