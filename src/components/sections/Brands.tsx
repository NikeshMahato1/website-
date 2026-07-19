import Reveal from "@/components/ui/Reveal";
import { brands } from "@/data/brands";

export default function Brands() {
  const loop = [...brands, ...brands];

  return (
    <section aria-label="Brands we stock" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="kicker justify-center">04 / Authorized Dealer</span>
          <h2 className="font-display mt-5 text-3xl sm:text-4xl">
            Trusted <span className="text-accent">Global Brands</span>
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-12 overflow-hidden border-y border-border py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee-slow items-center gap-10">
          {loop.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="flex shrink-0 items-center gap-10 font-display text-2xl uppercase text-foreground/50 transition-colors hover:text-accent sm:text-3xl"
            >
              {brand}
              <span aria-hidden="true" className="text-xs text-accent">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
