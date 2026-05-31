"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import AnimatedSection from "../ui/AnimatedSection";
import { CONTACT_INFO } from "@/app/data/constants";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  Send,
} from "lucide-react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: CONTACT_INFO.email,
      href: `mailto:${CONTACT_INFO.email}`,
    },
    {
      icon: Phone,
      label: "Telepon",
      value: CONTACT_INFO.phone,
      href: `tel:${CONTACT_INFO.phone}`,
    },
    {
      icon: MapPin,
      label: "Alamat",
      value: CONTACT_INFO.address,
    },
    {
      icon: Clock,
      label: "Jam Operasional",
      value: CONTACT_INFO.hours,
    },
  ];

  return (
    <section id="contact" className="py-section-padding bg-white">
      <Container>
        <AnimatedSection className="text-center mb-16">
          <span className="text-body-sm text-soft-gray uppercase tracking-widest">
            Hubungi Kami
          </span>
          <h2 className="text-display-sm md:text-display-md mt-4 text-charcoal">
            Mari Terhubung
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <AnimatedSection delay={0.1}>
            <div className="space-y-8">
              {contactItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-light-sage flex items-center justify-center">
                      <Icon size={20} className="text-sage-green" />
                    </div>
                    <div>
                      <h4 className="font-bold text-charcoal mb-1">
                        {item.label}
                      </h4>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-body-base text-soft-gray hover:text-charcoal transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-body-base text-soft-gray">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Social Links */}
              <div className="pt-8 border-t border-beige-natural">
                <h4 className="font-bold text-charcoal mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  {[
                    {
                      icon: Instagram,
                      href: CONTACT_INFO.instagram,
                      label: "Instagram",
                    },
                    {
                      icon: Facebook,
                      href: CONTACT_INFO.facebook,
                      label: "Facebook",
                    },
                  ].map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-light-sage flex items-center justify-center hover:bg-sage-green hover:text-white transition-colors"
                        aria-label={social.label}
                      >
                        <Icon size={18} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-body-sm font-medium text-charcoal mb-2">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-charcoal rounded-lg focus:border-charcoal focus:outline-none transition-colors"
                  placeholder="Nama Anda"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-body-sm font-medium text-charcoal mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-charcoal rounded-lg focus:border-charcoal focus:outline-none transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-body-sm font-medium text-charcoal mb-2">
                  Subjek
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-charcoal rounded-lg focus:border-charcoal focus:outline-none transition-colors"
                >
                  <option value="">Pilih Subjek</option>
                  <option value="inquiry">Pertanyaan Produk</option>
                  <option value="order">Pemesanan</option>
                  <option value="partnership">Kerjasama</option>
                  <option value="other">Lainnya</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-body-sm font-medium text-charcoal mb-2">
                  Pesan
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-charcoal rounded-lg focus:border-charcoal focus:outline-none transition-colors resize-none"
                  placeholder="Tuliskan pesan Anda..."
                />
              </div>

              {/* Submit Button */}
              <Button size="lg" variant="primary" className="w-full">
                <Send size={18} />
                Kirim Pesan
              </Button>
            </form>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
