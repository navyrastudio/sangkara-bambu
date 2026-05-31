"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import { NAV_LINKS, CONTACT_INFO } from "@/app/data/constants";
import { Instagram, Facebook, Mail } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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
    <footer className="bg-forest-dark text-white py-section-padding-md">
      <Container>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h3 className="text-heading-md font-bold mb-4 text-white">Sangkara Bambu</h3>
            <p className="text-gray-300 text-body-sm leading-relaxed">
              Kerajinan alami untuk kehidupan yang lebih bermakna. Memberdayakan pengrajin lokal dan menjaga kelestarian alam.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-white">Navigasi</h4>
            <div className="space-y-2">
              {NAV_LINKS.slice(0, 4).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-sage-green transition-colors text-body-sm font-medium block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-white">Informasi</h4>
            <div className="space-y-2">
              <a
                href="#about"
                className="text-gray-300 hover:text-sage-green transition-colors text-body-sm block font-medium"
              >
                Tentang Kami
              </a>
              <a
                href="#contact"
                className="text-gray-300 hover:text-sage-green transition-colors text-body-sm block font-medium"
              >
                Hubungi Kami
              </a>
              <a
                href="#products"
                className="text-gray-300 hover:text-sage-green transition-colors text-body-sm block font-medium"
              >
                Produk
              </a>
            </div>
          </motion.div>

          {/* Contact & Social */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold mb-4 text-white">Ikuti Kami</h4>
            <div className="flex gap-4 mb-6">
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sage-green hover:bg-forest-dark flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} className="text-white" />
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-sage-green hover:bg-forest-dark flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} className="text-white" />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-10 h-10 rounded-full bg-sage-green hover:bg-forest-dark flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail size={18} className="text-white" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-300 text-body-sm">
              © {currentYear} Sangkara Bambu. All rights reserved.
            </p>
            <div className="flex gap-6 text-body-sm text-gray-300">
              <a href="#" className="hover:text-sage-green transition-colors font-medium">
                Privacy
              </a>
              <a href="#" className="hover:text-sage-green transition-colors font-medium">
                Terms
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
