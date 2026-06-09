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

export default function ServicesPage() {
  const services = PLACEHOLDER_CONFIG.services;

  return (
    <main className="w-full min-h-screen pt-24">
      {/* Hero */}
      <section className="py-20 px-4 border-b border-muted">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="heading-h1 mb-6">Services</h1>
            <p className="body-text text-gray-600">
              Comprehensive design solutions tailored to your brand's unique
              needs and objectives. From initial concept to final delivery, we
              handle every aspect of your project with precision and creativity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent =
                iconMap[service.icon as keyof typeof iconMap];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-8 bg-white rounded-lg border border-muted hover:shadow-lg transition-shadow duration-300"
                >
                  {IconComponent && (
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                  )}

                  <h3 className="heading-h3 mb-4">{service.title}</h3>
                  <p className="body-text text-gray-600 mb-6">
                    {service.description}
                  </p>

                  {service.deliverables && (
                    <div>
                      <p className="font-space-grotesk font-semibold text-sm mb-3">
                        Deliverables:
                      </p>
                      <ul className="space-y-2">
                        {service.deliverables.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-sm font-inter text-gray-600 flex items-start"
                          >
                            <span className="w-1 h-1 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-black text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="heading-h2 mb-6">Ready to Get Started?</h2>
            <p className="body-text text-gray-300 max-w-2xl mx-auto mb-8">
              Let's discuss your project needs and find the perfect service
              combination for your brand.
            </p>
            <a href="/contact" className="button-primary">
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
