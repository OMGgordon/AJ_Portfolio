"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PLACEHOLDER_CONFIG } from "@/lib/placeholder-config";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = PLACEHOLDER_CONFIG.sampleProjects.find(
    (p) => p.slug === params.slug
  );

  if (!project) {
    notFound();
  }

  const relatedProjects = PLACEHOLDER_CONFIG.sampleProjects
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 3);

  return (
    <main className="w-full min-h-screen pt-24">
      {/* Back Button */}
      <div className="sticky top-24 z-40 bg-white border-b border-muted">
        <div className="container-custom py-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all font-space-grotesk font-semibold"
          >
            <ArrowLeft size={20} />
            Back to Work
          </Link>
        </div>
      </div>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-12 px-4"
      >
        <div className="container-custom space-y-8">
          {/* Header */}
          <div>
            <p className="text-sm font-space-grotesk uppercase tracking-widest text-primary mb-4">
              {project.category}
            </p>
            <h1 className="heading-h1 mb-4">{project.title}</h1>
            <p className="body-text text-gray-600 max-w-2xl">
              {project.description}
            </p>
          </div>

          {/* Cover Image */}
          <div className="relative overflow-hidden rounded-lg bg-muted aspect-video lg:aspect-[21/9] w-full">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </motion.section>

      {/* Content */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="py-12 px-4"
      >
        <div className="container-custom space-y-12">
          {/* Project Details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-sm font-space-grotesk uppercase tracking-widest text-gray-500 mb-2">
                Year
              </p>
              <p className="heading-h3">{project.year}</p>
            </div>
            <div>
              <p className="text-sm font-space-grotesk uppercase tracking-widest text-gray-500 mb-2">
                Category
              </p>
              <p className="heading-h3">{project.category}</p>
            </div>
            <div>
              <p className="text-sm font-space-grotesk uppercase tracking-widest text-gray-500 mb-2">
                Status
              </p>
              <p className="heading-h3">Completed</p>
            </div>
          </div>

          {/* Case Study Placeholder */}
          <div className="border-t border-muted pt-12">
            <h2 className="heading-h2 mb-6">Project Overview</h2>
            <p className="body-text text-gray-600 mb-6 max-w-3xl">
              This section contains the project's case study. Detailed information
              about the challenge, research, solution, and outcomes will be added
              when the case study content is available.
            </p>

            {/* Placeholder Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              {[1, 2, 3, 4].map((i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="relative overflow-hidden rounded-lg bg-muted aspect-square"
                >
                  <Image
                    src={`https://via.placeholder.com/400x400?text=Gallery+Image+${i}`}
                    alt={`Gallery ${i}`}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold">
                    Placeholder
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="py-20 px-4 bg-muted/30 border-t border-muted"
        >
          <div className="container-custom">
            <h2 className="heading-h2 mb-12">Related Projects</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProjects.map((related) => (
                <Link key={related.id} href={`/work/${related.slug}`}>
                  <div className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg mb-4 bg-muted aspect-video">
                      <Image
                        src={related.thumbnail}
                        alt={related.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="heading-h3 text-lg">{related.title}</h3>
                      <p className="text-sm font-inter text-gray-600">
                        {related.category}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.section>
      )}
    </main>
  );
}
