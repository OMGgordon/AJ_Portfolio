"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PLACEHOLDER_CONFIG } from "@/lib/placeholder-config";

export default function AboutPreview() {
  const { about } = PLACEHOLDER_CONFIG;

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-lg bg-muted aspect-square lg:aspect-auto"
          >
            <Image
              src={about.headshotUrl}
              alt={about.name}
              fill
              className="object-cover"
            />
            {/* Placeholder Badge */}
            <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
              Placeholder Image
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <p className="text-sm font-space-grotesk uppercase tracking-widest text-primary mb-2">
                About
              </p>
              <h2 className="heading-h2">{about.name}</h2>
            </div>

            <p className="heading-h3 text-2xl text-primary">{about.bio}</p>

            <p className="body-text text-gray-600 leading-relaxed">
              {about.longBio}
            </p>

            <div className="pt-4">
              <Link href="/about" className="button-primary inline-block">
                Read Full Story
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
