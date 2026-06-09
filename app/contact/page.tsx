"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PLACEHOLDER_CONFIG } from "@/lib/placeholder-config";
import { MessageCircle, Mail, Phone } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const { contact, social } = PLACEHOLDER_CONFIG;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Integrate with email service (Resend, SendGrid, etc.)
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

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
            <h1 className="heading-h1 mb-6">Let's Connect</h1>
            <p className="body-text text-gray-600">
              Have a project in mind? I'd love to hear about it. Get in touch and
              let's create something remarkable together.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl"
          >
            {/* Email */}
            <motion.a
              variants={itemVariants}
              href={`mailto:${contact.email}`}
              className="p-6 bg-white rounded-lg border border-muted hover:shadow-lg transition-shadow group"
            >
              <Mail className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="heading-h3 mb-2">Email</h3>
              <p className="font-inter text-sm text-gray-600 break-all">
                {contact.email || "email@example.com (placeholder)"}
              </p>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
              variants={itemVariants}
              href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-white rounded-lg border border-muted hover:shadow-lg transition-shadow group"
            >
              <MessageCircle className="w-8 h-8 text-green-500 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="heading-h3 mb-2">WhatsApp</h3>
              <p className="font-inter text-sm text-gray-600 break-all">
                {contact.whatsapp || "+1234567890 (placeholder)"}
              </p>
            </motion.a>

            {/* Phone */}
            <motion.a
              variants={itemVariants}
              href={`tel:${contact.phone}`}
              className="p-6 bg-white rounded-lg border border-muted hover:shadow-lg transition-shadow group"
            >
              <Phone className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="heading-h3 mb-2">Phone</h3>
              <p className="font-inter text-sm text-gray-600 break-all">
                {contact.phone || "+1234567890 (placeholder)"}
              </p>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4">
        <div className="container-custom max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="heading-h2 mb-12">Send a Message</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block font-inter font-medium mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-muted rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-inter"
                  placeholder="Your name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block font-inter font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-muted rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-inter"
                  placeholder="your@email.com"
                />
              </div>

              {/* Company */}
              <div>
                <label className="block font-inter font-medium mb-2">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-muted rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-inter"
                  placeholder="Your company"
                />
              </div>

              {/* Project Type */}
              <div>
                <label className="block font-inter font-medium mb-2">
                  Project Type
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-muted rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-inter"
                >
                  <option value="">Select a project type</option>
                  <option value="Branding">Branding</option>
                  <option value="Packaging">Packaging Design</option>
                  <option value="Motion">Motion Graphics</option>
                  <option value="Marketing">Marketing & Advertising</option>
                  <option value="Publication">Publication Design</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="block font-inter font-medium mb-2">
                  Budget Range
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-muted rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-inter"
                >
                  <option value="">Select budget range</option>
                  <option value="5k-10k">$5,000 - $10,000</option>
                  <option value="10k-25k">$10,000 - $25,000</option>
                  <option value="25k-50k">$25,000 - $50,000</option>
                  <option value="50k+">$50,000+</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block font-inter font-medium mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-muted rounded-lg focus:outline-none focus:ring-2 focus:ring-primary font-inter"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="button-primary w-full"
                disabled={submitted}
              >
                {submitted ? "Message Sent! ✓" : "Send Message"}
              </button>
            </form>

            {/* Placeholder Note */}
            <div className="mt-8 p-4 bg-yellow-100/20 border border-yellow-300/30 rounded-lg text-sm font-inter">
              ⚠️ <strong>Note:</strong> This contact form is currently a frontend
              placeholder. To make it functional, integrate with an email service
              like Resend, SendGrid, or EmailJS.
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-12 px-4 bg-muted/30 border-t border-muted">
        <div className="container-custom max-w-3xl text-center">
          <p className="font-inter text-sm text-gray-600 mb-4">
            Follow for design inspiration:
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            {Object.entries(social).map(([key, link]) => (
              <a
                key={key}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white border border-muted rounded-full font-inter text-sm hover:border-primary transition-colors capitalize"
              >
                {key}
              </a>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Replace social links in{" "}
            <code className="bg-black/10 px-2 py-1 rounded">
              lib/placeholder-config.ts
            </code>
          </p>
        </div>
      </section>
    </main>
  );
}
