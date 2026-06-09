"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PLACEHOLDER_CONFIG } from "@/lib/placeholder-config";
import { ArrowRight } from "lucide-react";

export default function FeaturedProjects() {
  const featuredProjects = PLACEHOLDER_CONFIG.sampleProjects.filter(
    (p) => p.featured
  );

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
          <h2 className="heading-h2 mb-4">Featured Projects</h2>
          <p className="body-text text-gray-600 max-w-2xl mx-auto">
            In-depth looks at some of our most impactful work and the impact
            they've made.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="space-y-16">
          {featuredProjects.slice(0, 3).map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Image */}
              <motion.div className="relative overflow-hidden rounded-lg bg-muted aspect-video lg:aspect-auto">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>

              {/* Content */}
              <div className="space-y-4">
                <p className="text-sm font-space-grotesk uppercase tracking-widest text-primary">
                  {project.category}
                </p>
                <h3 className="heading-h3">{project.title}</h3>
                <p className="body-text text-gray-600">{project.description}</p>

                <div className="pt-4">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 text-primary font-space-grotesk font-semibold hover:gap-3 transition-all"
                  >
                    View Case Study
                    <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
