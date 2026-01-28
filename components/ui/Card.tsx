"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface CardProps {
  name: string;
  price: number;
  image: string;
  index?: number;
}

export function Card({ name, price, image, index = 0 }: CardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -12 }}
      className="bg-bn-light rounded-sm overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
    >
      <div className="aspect-square overflow-hidden relative">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover animate-slow-zoom group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-bn-dark/0 group-hover:bg-bn-dark/20 transition-colors duration-300" />
      </div>
      <div className="p-6">
        <h3 className="font-serif text-bn-dark text-xl mb-2 group-hover:text-bn-accent transition-colors duration-300">
          {name}
        </h3>
        <p className="text-bn-accent text-lg font-medium">${price.toFixed(2)}</p>
      </div>
    </motion.article>
  );
}
