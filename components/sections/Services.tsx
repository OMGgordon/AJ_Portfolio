"use client";

import { motion } from "framer-motion";
import { PLACEHOLDER_CONFIG } from "@/lib/placeholder-config";
import {
  Palette,
  Package,
  Play,
  Megaphone,
  FileText,
  LucideIcon,
} from "lucide-react";

interface IconMap {
  [key: string]: LucideIcon;
}

const iconMap: IconMap = {
  Palette,
  Package,
  Play,
  Megaphone,
  FileText,
};

export default function Services() {
  const services = PLACEHOLDER_CONFIG.services;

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

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="heading-h2 mb-4">Services</h2>
          <p className="body-text text-gray-600 max-w-2xl mx-auto">
            Comprehensive design solutions tailored to your brand's unique
            needs and vision.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const IconComponent =
              iconMap[service.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="p-8 bg-white rounded-lg border border-muted hover:shadow-lg transition-shadow duration-300"
              >
                {IconComponent && (
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                )}

                <h3 className="heading-h3 mb-3">{service.title}</h3>
                <p className="body-text text-gray-600 mb-4">
                  {service.description}
                </p>

                {service.deliverables && (
                  <ul className="space-y-2">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="text-sm font-inter text-gray-600 flex items-start">
                        <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
