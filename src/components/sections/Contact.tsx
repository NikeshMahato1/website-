"use client";

import { FormEvent, useState } from "react";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import Reveal from "@/components/ui/Reveal";
import Toast from "@/components/ui/Toast";
import { SITE, telLink, whatsappLink } from "@/lib/constants";

type FormState = {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  phone: "",
  email: "",
  product: "",
  message: "",
};

const PRODUCT_OPTIONS = [
  "Whey Protein",
  "Creatine",
  "Mass Gainer",
  "Pre-Workout",
  "Fat Burner",
  "Vitamins",
  "Gym Equipment",
  "Accessories",
  "Other / Not Sure",
];

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [showToast, setShowToast] = useState(false);

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^[+0-9\s-]{7,15}$/.test(form.phone.trim()))
      next.phone = "Please enter a valid phone number";
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address";
    if (!form.message.trim()) next.message = "Please enter a short message";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const summary = [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.product && `Interested In: ${form.product}`,
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(whatsappLink(summary), "_blank", "noopener,noreferrer");
    setShowToast(true);
    setForm(INITIAL);
    window.setTimeout(() => setShowToast(false), 5000);
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="kicker justify-center">09 / Get In Touch</span>
          <h2 className="font-display mt-5 text-4xl leading-[0.95] sm:text-5xl md:text-6xl">
            Visit Us Or <span className="text-accent">Reach Out</span>
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            Have a question about a product? We reply fast on WhatsApp &amp;
            calls.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          <Reveal direction="right" className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5">
              <div className="rounded-lg border border-border bg-surface p-6 sm:p-7">
                <ul className="flex flex-col gap-5 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold">Store Address</p>
                      <p className="mt-0.5 text-muted">
                        {SITE.address.line1}, {SITE.address.city},{" "}
                        {SITE.address.country}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <a href={telLink()} className="mt-0.5 block text-muted hover:text-accent">
                        {SITE.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold">WhatsApp</p>
                      <a
                        href={whatsappLink("Hi! I'd like to know more about your supplements.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-muted hover:text-accent"
                      >
                        Chat with us instantly
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <a href={`mailto:${SITE.email}`} className="mt-0.5 block text-muted hover:text-accent">
                        {SITE.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold">Business Hours</p>
                      {SITE.hours.map((h) => (
                        <p key={h.day} className="mt-0.5 text-muted">
                          {h.day}: {h.time}
                        </p>
                      ))}
                    </div>
                  </li>
                </ul>

                <div className="mt-6 flex gap-3 border-t border-border pt-6">
                  <a
                    href={SITE.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our Facebook page"
                    className="grid h-10 w-10 place-items-center rounded-[4px] border border-border text-muted hover:border-accent hover:text-accent"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={SITE.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit our Instagram page"
                    className="grid h-10 w-10 place-items-center rounded-[4px] border border-border text-muted hover:border-accent hover:text-accent"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="min-h-55 flex-1 overflow-hidden rounded-lg border border-border">
                <iframe
                  title="Store location map"
                  src={SITE.mapsEmbedUrl}
                  className="h-full min-h-55 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-border bg-surface p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full rounded-[4px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-accent-2">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className="w-full rounded-[4px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                    placeholder="98XXXXXXXX"
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1.5 text-xs text-accent-2">
                      {errors.phone}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">
                    Email <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full rounded-[4px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-accent-2">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="product" className="mb-1.5 block text-sm font-semibold">
                    Product Interested In
                  </label>
                  <select
                    id="product"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full rounded-[4px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                  >
                    <option value="">Select a category</option>
                    {PRODUCT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className="w-full resize-none rounded-[4px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-accent"
                    placeholder="Tell us what you're looking for..."
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-accent-2">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-8 py-4 font-heading text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-foreground sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Send via WhatsApp
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      <Toast
        message="Thanks! Your message is ready in WhatsApp — hit send to reach us instantly."
        show={showToast}
        onClose={() => setShowToast(false)}
      />
    </section>
  );
}
