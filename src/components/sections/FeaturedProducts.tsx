"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Star, X, XCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { products, type Product } from "@/data/products";
import { whatsappLink } from "@/lib/constants";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 text-accent">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5"
          strokeWidth={1.5}
          fill={i < Math.round(rating) ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

function BadgeTag({ badge }: { badge: NonNullable<Product["badge"]> }) {
  const styles: Record<string, string> = {
    "Best Seller": "bg-accent text-black",
    New: "bg-foreground text-black",
    Sale: "bg-accent-2 text-black",
    Limited: "bg-surface-2 text-accent border border-accent/40",
  };
  return (
    <span
      className={`absolute left-3 top-3 z-10 rounded-[3px] px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-wider ${styles[badge]}`}
    >
      {badge}
    </span>
  );
}

function ProductCard({
  product,
  onView,
}: {
  product: Product;
  onView: (p: Product) => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-accent/50"
    >
      <div className="relative aspect-square overflow-hidden border-b border-border">
        {product.badge && <BadgeTag badge={product.badge} />}
        <Image
          src={product.image}
          alt={`${product.name} — ${product.category}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 rounded-[3px] bg-black/60 px-2 py-1 font-heading text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
          {product.brand}
        </span>
        <h3 className="mt-1.5 font-heading text-base font-bold leading-snug sm:text-lg">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-xs text-muted">({product.reviews})</span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-xl text-foreground sm:text-2xl">
            Rs {product.price.toLocaleString()}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-muted line-through">
              Rs {product.oldPrice.toLocaleString()}
            </span>
          )}
        </div>

        <div className="mt-2 flex items-center gap-1.5 text-xs font-medium">
          {product.inStock ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
              <span className="text-accent">In Stock</span>
            </>
          ) : (
            <>
              <XCircle className="h-3.5 w-3.5 text-muted" />
              <span className="text-muted">Out of Stock</span>
            </>
          )}
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={() => onView(product)}
            className="flex-1 rounded-[4px] border border-border py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
          >
            View Details
          </button>
          <a
            href={whatsappLink(`Hi! I'm interested in ${product.name} (${product.brand}).`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Inquire about ${product.name} on WhatsApp`}
            className="grid place-items-center rounded-[4px] bg-accent px-3.5 text-black transition-colors hover:bg-foreground"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-2xl gap-6 rounded-lg border border-border bg-surface p-6 sm:grid-cols-2 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-[4px] border border-border text-muted hover:text-accent"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative aspect-square overflow-hidden rounded-[4px] border border-border">
              <Image
                src={product.image}
                alt={`${product.name} — ${product.category}`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                {product.brand}
              </span>
              <h3 className="mt-1.5 font-heading text-2xl font-bold">
                {product.name}
              </h3>
              <div className="mt-2 flex items-center gap-2">
                <Stars rating={product.rating} />
                <span className="text-xs text-muted">
                  ({product.reviews} reviews)
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Premium {product.category.toLowerCase()} from{" "}
                {product.brand}, trusted by athletes across Nepal. 100%
                genuine — verified batch code &amp; seal available in-store.
              </p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-3xl">
                  Rs {product.price.toLocaleString()}
                </span>
                {product.oldPrice && (
                  <span className="text-sm text-muted line-through">
                    Rs {product.oldPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <a
                href={whatsappLink(`Hi! I'm interested in ${product.name} (${product.brand}). Is it available?`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-2 rounded-[4px] bg-accent px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                Inquire on WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function FeaturedProducts() {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <section id="products" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          label="Featured Products"
          title={
            <>
              Best Selling <span className="text-accent">Supplements</span>
            </>
          }
          description="Hand-picked, genuine and in-stock — available today at our Chitwan store."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.05} className="h-full">
              <ProductCard product={product} onView={setSelected} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href={whatsappLink("Hi! I'd like to see your full product catalog.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-[4px] border border-border px-8 py-4 font-heading text-xs font-bold uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
          >
            View Full Catalog on WhatsApp
          </a>
        </Reveal>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
