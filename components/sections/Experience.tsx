"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const experienceImages = [
  {
    url: "https://images.unsplash.com/photo-1651981101695-219fa3653bf1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    alt: "Persona sosteniendo una hamburguesa",
  },
  {
    url: "https://images.unsplash.com/photo-1609806838045-ead77bbe70e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    alt: "Hamburguesas en la parrilla",
  },
  {
    url: "https://images.unsplash.com/photo-1764737273586-82f8bccbf36a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    alt: "Interior del restaurante",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-bn-light py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-serif text-bn-dark text-4xl md:text-5xl lg:text-6xl mb-8">
              La experiencia completa
            </h2>
            <p className="text-bn-body text-lg leading-relaxed mb-6">
              No es solo una burger. Es el ambiente, la música, el olor a carne
              en la plancha, y la satisfacción de saber que estás comiendo algo
              real.
            </p>
            <p className="text-bn-body leading-relaxed">
              Diseñamos cada detalle para que tu visita a Burger Nation sea
              memorable. Desde la cocina abierta donde podés ver cómo preparamos
              tu burger, hasta el último bocado.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {experienceImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`overflow-hidden rounded-sm relative group ${
                  index === 0 ? "col-span-2 h-72" : "h-52"
                }`}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes={index === 0 ? "100vw" : "50vw"}
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-bn-dark/0 group-hover:bg-bn-dark/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-sm font-medium">{img.alt}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
