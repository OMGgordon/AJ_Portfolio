"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PLACEHOLDER_CONFIG } from "@/lib/placeholder-config";

export default function AboutPage() {
  const { about } = PLACEHOLDER_CONFIG;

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
    <main className="w-full min-h-screen pt-24">
      {/* Hero */}
      <section className="py-20 px-4 border-b border-muted">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="heading-h1 mb-6">{about.name}</h1>
            <p className="body-text text-primary text-xl mb-4">
              {about.title}
            </p>
            <p className="body-text text-gray-600">{about.bio}</p>
          </motion.div>
        </div>
      </section>

      {/* Image & Bio */}
      <section className="py-20 px-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-lg bg-muted aspect-square"
            >
              <Image
                src={about.headshotUrl}
                alt={about.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold">
                Placeholder Image
              </div>
            </motion.div>

            {/* Bio */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <motion.div variants={itemVariants}>
                <h2 className="heading-h2 mb-4">My Story</h2>
                <p className="body-text text-gray-600 mb-4">
                  {about.longBio}
                </p>
              </motion.div>

              {/* Design Philosophy */}
              <motion.div variants={itemVariants}>
                <h3 className="heading-h3 mb-3">Design Philosophy</h3>
                <p className="body-text text-gray-600">
                  I believe that great design is not just about aesthetics—it's
                  about solving problems, communicating stories, and creating
                  meaningful connections between brands and their audiences.
                </p>
              </motion.div>

              {/* Tools */}
              <motion.div variants={itemVariants}>
                <h3 className="heading-h3 mb-4">Tools & Skills</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Adobe Photoshop",
                    "Adobe Illustrator",
                    "Adobe InDesign",
                    "Adobe After Effects",
                    "Figma",
                    "Premiere Pro",
                  ].map((tool, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-2 bg-muted rounded-lg font-inter text-sm"
                    >
                      {tool}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Availability Placeholder */}
      <section className="py-12 px-4 bg-yellow-100/20 border-t border-yellow-300/30">
        <div className="container-custom">
          <p className="text-center text-sm font-inter">
            💼 <strong>Note:</strong> Please update the About section with actual
            content and professional headshot in{" "}
            <code className="bg-black/10 px-2 py-1 rounded">
              lib/placeholder-config.ts
            </code>
          </p>
        </div>
      </section>
    </main>
  );
}
