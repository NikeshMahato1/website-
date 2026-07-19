"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { reviews } from "@/data/reviews";
import { SITE } from "@/lib/constants";

function avatarUrl(name: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=191917&color=FF5A1F&bold=true&size=128`;
}

export default function Reviews() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const review = reviews[index];

  return (
    <section id="reviews" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="kicker justify-center">07 / Customer Reviews</span>
          <h2 className="font-display mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
            What Our <span className="text-accent">Customers Say</span>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
            <div className="flex text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>
              {SITE.rating}.0 out of 5 &middot; {SITE.reviewCount} Google
              Reviews
            </span>
          </div>
        </Reveal>

        <div className="relative mt-14">
          <button
            type="button"
            aria-label="Previous review"
            onClick={() => setIndex((i) => (i - 1 + reviews.length) % reviews.length)}
            className="absolute left-0 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-muted hover:text-accent sm:grid"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next review"
            onClick={() => setIndex((i) => (i + 1) % reviews.length)}
            className="absolute right-0 top-1/2 z-10 hidden translate-x-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border border-border bg-surface text-muted hover:text-accent sm:grid"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="overflow-hidden rounded-lg border border-border bg-surface px-6 py-10 sm:px-14 sm:py-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <Quote className="mx-auto mb-4 h-8 w-8 fill-accent text-accent" />
                <p className="text-balance text-base leading-relaxed text-foreground/90 sm:text-lg">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-7 flex flex-col items-center gap-3">
                  <Image
                    src={avatarUrl(review.name)}
                    alt={review.name}
                    width={56}
                    height={56}
                    className="rounded-full border border-border"
                  />
                  <div>
                    <p className="font-heading font-bold uppercase tracking-wide">
                      {review.name}
                    </p>
                    <p className="mt-0.5 text-xs uppercase tracking-wider text-muted">
                      {review.role}
                    </p>
                  </div>
                  <div className="flex text-accent">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5"
                        fill={i < review.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {reviews.map((r, i) => (
              <button
                key={r.name}
                type="button"
                aria-label={`Go to review ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1 transition-all ${
                  i === index ? "w-8 bg-accent" : "w-3 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
