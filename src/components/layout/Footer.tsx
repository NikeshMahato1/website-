import Link from "next/link";
import { Dumbbell, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/icons/SocialIcons";
import { SITE, telLink, whatsappLink } from "@/lib/constants";

const QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Categories", href: "#categories" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface/40">
      {/* Giant ghost wordmark */}
      <div
        aria-hidden="true"
        className="font-display text-outline-faint pointer-events-none select-none whitespace-nowrap px-2 pt-10 text-center text-[13vw] leading-none"
      >
        Diet Nepal
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="#home" className="flex items-center gap-2.5 font-display text-xl tracking-wide">
              <span className="grid h-9 w-9 place-items-center rounded-[4px] bg-accent text-black">
                <Dumbbell className="h-5 w-5" strokeWidth={2.5} />
              </span>
              Diet Nepal <span className="text-accent">&amp;</span> Health Mart
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Chitwan&apos;s trusted destination for 100% genuine supplements,
              gym equipment and fitness accessories.
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Facebook page"
                className="grid h-9 w-9 place-items-center rounded-[4px] border border-border text-muted hover:border-accent hover:text-accent"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram page"
                className="grid h-9 w-9 place-items-center rounded-[4px] border border-border text-muted hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Quick Links
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-muted">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Contact
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {SITE.address.line1}, {SITE.address.city}
              </li>
              <li>
                <a href={telLink()} className="flex items-center gap-2 hover:text-accent">
                  <Phone className="h-4 w-4 text-accent" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-accent">
                  <Mail className="h-4 w-4 text-accent" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-accent">
              Get In Touch
            </h3>
            <p className="mt-5 text-sm text-muted">
              Fast replies on WhatsApp — ask about pricing, availability or
              delivery.
            </p>
            <a
              href={whatsappLink("Hi! I'd like to know more about your supplements.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-[4px] bg-accent px-5 py-3 font-heading text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-foreground"
            >
              <MessageCircle className="h-4 w-4" />
              Chat Now
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights
            reserved.
          </p>
          <div className="flex gap-6 uppercase tracking-wider">
            <a href="#" className="hover:text-accent">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
