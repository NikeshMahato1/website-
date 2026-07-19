"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { faqs } from "@/data/faqs";

function FaqItem({
  question,
  answer,
  isOpen,
  onToggle,
  id,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}) {
  return (
    <div className="overflow-hidden border-b border-border">
      <h3>
        <button
          type="button"
          id={`faq-btn-${id}`}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${id}`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-4 py-5 text-left sm:py-6"
        >
          <span className="flex items-baseline gap-4 font-heading text-sm font-bold uppercase tracking-wide sm:text-base">
            <span
              aria-hidden="true"
              className="font-heading text-xs font-semibold text-accent"
            >
              0{Number(id) + 1}
            </span>
            {question}
          </span>
          <Plus
            className={`h-5 w-5 shrink-0 text-accent transition-transform duration-300 ${
              isOpen ? "rotate-45" : ""
            }`}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${id}`}
            role="region"
            aria-labelledby={`faq-btn-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="pb-6 pl-8 pr-2 text-sm leading-relaxed text-muted sm:text-base">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="kicker justify-center">08 / FAQ</span>
          <h2 className="font-display mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
            Frequently Asked <span className="text-accent">Questions</span>
          </h2>
        </Reveal>

        <div className="mt-10 flex flex-col border-t border-border">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.05}>
              <FaqItem
                id={String(i)}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex((cur) => (cur === i ? null : i))}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
