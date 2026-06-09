"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PLACEHOLDER_CONFIG } from "@/lib/placeholder-config";
import { MessageCircle, Mail } from "lucide-react";

export default function ContactCTA() {
  const { contact } = PLACEHOLDER_CONFIG;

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
    <section className="py-20 px-4 bg-black text-white">
      <div className="container-custom">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Heading */}
          <motion.h2 variants={itemVariants} className="heading-h2 mb-6 text-white">
            Let's Create Something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Remarkable
            </span>
            .
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="body-text text-gray-300 max-w-2xl mx-auto mb-12"
          >
            Ready to elevate your brand? Let's discuss your project and how we can
            work together to create something extraordinary.
          </motion.p>

          {/* Contact Methods */}
          <motion.div
            variants={containerVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
          >
            {/* WhatsApp Button */}
            <motion.a
              variants={itemVariants}
              href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-space-grotesk font-semibold rounded-full transition-all duration-300"
            >
              <MessageCircle size={20} />
              WhatsApp
            </motion.a>

            {/* Email Button */}
            <motion.a
              variants={itemVariants}
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-secondary text-white font-space-grotesk font-semibold rounded-full transition-all duration-300"
            >
              <Mail size={20} />
              Send Email
            </motion.a>

            {/* Contact Form Link */}
            <motion.div variants={itemVariants}>
              <Link
                href="/contact"
                className="flex items-center gap-2 px-6 py-3 border-2 border-white hover:bg-white hover:text-black text-white font-space-grotesk font-semibold rounded-full transition-all duration-300"
              >
                Contact Form
              </Link>
            </motion.div>
          </motion.div>

          {/* Placeholder Notes */}
          <motion.div
            variants={itemVariants}
            className="bg-yellow-100/10 border border-yellow-500/30 rounded-lg p-4 text-yellow-200 text-sm max-w-2xl mx-auto"
          >
            ⚠️ <strong>Placeholder Alert:</strong> Replace contact details in{" "}
            <code className="bg-black/50 px-2 py-1 rounded">
              lib/placeholder-config.ts
            </code>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
