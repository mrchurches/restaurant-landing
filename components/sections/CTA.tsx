"use client";

import { motion } from "framer-motion";
import { ReservationButton } from "@/components/ReservationButton";

export function CTA() {
  return (
    <section
      id="reserve"
      className="relative bg-bn-dark py-24 md:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bn-accent/20 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <p className="font-serif text-bn-light/80 text-xl md:text-2xl mb-12 leading-relaxed">
          Reservá tu mesa y experimentá la diferencia de una burger hecha como
          debe ser.
        </p>
        <ReservationButton
          variant="primary"
          className="text-lg px-14 py-5 btn-glow hover:scale-105 transition-transform"
        >
          Reservar mesa
        </ReservationButton>
      </motion.div>
    </section>
  );
}
