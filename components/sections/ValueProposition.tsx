"use client";

import { motion, type Variants } from "framer-motion";
import { Beef, Wheat, Flame } from "lucide-react";

const features = [
  {
    icon: Beef,
    title: "Carne fresca, nunca congelada",
    description:
      "Seleccionamos cortes premium y los preparamos al momento para garantizar máxima calidad.",
  },
  {
    icon: Wheat,
    title: "Pan artesanal",
    description:
      "Horneado diariamente por panaderos locales. Esponjoso por dentro, tostado por fuera.",
  },
  {
    icon: Flame,
    title: "Smash burgers al momento",
    description:
      "Técnica de smash auténtica. Bordes caramelizados, jugosidad inigualable.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ValueProposition() {
  return (
    <section className="bg-bn-light py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="text-center group"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="w-20 h-20 bg-bn-accent rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg group-hover:shadow-xl group-hover:shadow-bn-accent/30 transition-shadow duration-300"
              >
                <feature.icon className="text-bn-dark" size={36} />
              </motion.div>
              <h3 className="font-serif text-bn-dark text-xl md:text-2xl font-medium mb-4">
                {feature.title}
              </h3>
              <p className="text-bn-body leading-relaxed max-w-xs mx-auto">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
