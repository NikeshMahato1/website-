import { ArrowRight, Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { whatsappLink } from "@/lib/constants";

export default function Offer() {
  return (
    <section className="relative py-6">
      <Reveal>
        <div className="relative overflow-hidden bg-accent">
          {/* Subtle diagonal texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              background:
                "repeating-linear-gradient(115deg, #000 0px, #000 2px, transparent 2px, transparent 14px)",
            }}
          />
          <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 text-black sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.22em]">
                <Sparkles className="h-3.5 w-3.5" />
                Limited Time Offer
              </span>
              <h3 className="font-display mt-2 text-3xl leading-[0.95] sm:text-4xl md:text-5xl">
                Up To 20% Off Selected
                <br className="hidden sm:block" /> Whey Proteins This Week
              </h3>
              <p className="mt-3 max-w-md text-sm font-medium text-black/70">
                Message us on WhatsApp now to grab the deal before stock runs
                out.
              </p>
            </div>
            <a
              href={whatsappLink("Hi! I'd like to know more about the current supplement offers.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex shrink-0 items-center gap-2 rounded-[4px] bg-black px-7 py-4 font-heading text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:bg-surface-2"
            >
              Claim Offer
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
