"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { telLink, whatsappLink } from "@/lib/constants";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <motion.a
        href={telLink()}
        aria-label="Call us now"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="grid h-12 w-12 place-items-center rounded-full border border-border bg-surface text-foreground shadow-lg shadow-black/50"
      >
        <Phone className="h-5 w-5" />
      </motion.a>
      <motion.a
        href={whatsappLink("Hi! I'd like to know more about your supplements.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/50"
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
        <MessageCircle className="relative h-6 w-6" />
      </motion.a>
    </div>
  );
}
