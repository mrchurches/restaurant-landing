"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";

const featuredItems = [
  {
    id: "classic-smash",
    name: "Classic Smash",
    price: 12.9,
    image:
      "https://images.unsplash.com/photo-1713330801172-03f8d1c0dde7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  },
  {
    id: "bacon-supreme",
    name: "Bacon Supreme",
    price: 15.9,
    image:
      "https://images.unsplash.com/photo-1619810816144-223f5b027aea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  },
  {
    id: "double-nation",
    name: "Double Nation",
    price: 18.9,
    image:
      "https://images.unsplash.com/photo-1734773343286-99e5068b175b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
  },
];

export function FeaturedMenu() {
  return (
    <section id="menu" className="bg-bn-dark py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="font-serif text-bn-light text-4xl md:text-6xl mb-4">
            Nuestras Burgers
          </h2>
          <p className="text-bn-muted text-lg">Las favoritas del momento</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {featuredItems.map((item, index) => (
            <Card
              key={item.id}
              name={item.name}
              price={item.price}
              image={item.image}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
