"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function DesignShowcase() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const showcaseItems = [
    {
      id: 1,
      title: "Branding & Identity",
      image: "https://via.placeholder.com/600x400?text=Branding+Design",
    },
    {
      id: 2,
      title: "Packaging Design",
      image: "https://via.placeholder.com/600x400?text=Packaging",
    },
    {
      id: 3,
      title: "Digital Design",
      image: "https://via.placeholder.com/600x400?text=Digital+Design",
    },
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        {/* Grid Showcase */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {showcaseItems.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-xl bg-gray-100 aspect-video"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-6">
                <h3 className="text-white font-inter font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Feature Points */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {[
            { icon: "🎨", title: "Custom Design", desc: "Tailored to your brand" },
            { icon: "⚡", title: "Fast Turnaround", desc: "Quick delivery times" },
            { icon: "✨", title: "Quality Focus", desc: "Pixel-perfect execution" },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="text-center"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="font-inter font-medium text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
