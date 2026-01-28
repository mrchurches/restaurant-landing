"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ReservationButton } from "@/components/ReservationButton";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=80"
          alt="Smash burger"
          fill
          priority
          className="object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-linear-to-b from-bn-dark/80 via-bn-dark/70 to-bn-dark" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8 py-20"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <Logo size="lg" />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="font-serif text-2xl md:text-3xl text-bn-light/90 max-w-2xl mx-auto mb-12 tracking-wide"
        >
          Smash burgers. Ingredientes reales. Sin vueltas.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <ReservationButton variant="primary" className="btn-glow">
            Reservar mesa
          </ReservationButton>
          <Button variant="secondary" href="#menu">
            Ver menú
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-5 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.5,
            duration: 0.6,
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 0.5,
          }}
          className="w-6 h-10 border-2 border-bn-light/40 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-bn-accent rounded-full mt-2"
          />
        </motion.div>
      </div>
    </section>
  );
}
