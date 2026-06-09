"use client";

import { motion } from "framer-motion";
import { Lightbulb, Pencil, CheckCircle } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start by understanding your objectives, target audience, and brand values to ensure our design aligns with your vision.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Design",
    description:
      "Through exploration and refinement, we create multiple concepts and iterate based on your feedback to find the perfect solution.",
    icon: Pencil,
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We provide all final assets, brand guidelines, and implementation support to ensure your design launches successfully.",
    icon: CheckCircle,
  },
];

export default function Process() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section className="py-20 px-4 bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="heading-h2 mb-4">How It Works</h2>
          <p className="body-text text-gray-600 max-w-2xl mx-auto">
            A streamlined process designed to deliver exceptional results while
            keeping you involved every step of the way.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {processSteps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="relative group"
              >
                {/* Card */}
                <div className="p-8 bg-gradient-to-br from-white to-muted/30 rounded-lg border border-muted hover:border-primary/30 transition-all duration-300">
                  {/* Number */}
                  <div className="text-6xl font-space-grotesk font-bold text-muted/30 mb-4">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="heading-h3 mb-3">{step.title}</h3>
                  <p className="body-text text-gray-600">{step.description}</p>
                </div>

                {/* Connector Line (hidden on mobile) */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent"></div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
