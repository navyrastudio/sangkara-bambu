"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import ScrollIndicator from "../ui/ScrollIndicator";

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-beige-natural to-light-sage/30"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/1920/1080?random=hero"
          alt="Bamboo background"
          fill
          className="object-cover opacity-15"
          priority
        />
      </div>

      {/* Content */}
      <Container className="relative z-10 h-full flex items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-3xl"
        >
          {/* Tagline */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block text-body-sm text-soft-gray uppercase tracking-widest mb-4">
              Kerajinan Lokal Indonesia
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-display-lg md:text-display-md leading-tight mb-6 text-charcoal"
          >
            Kerajinan Alami untuk Kehidupan yang Lebih Bermakna
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-body-lg text-soft-gray mb-12 leading-relaxed max-w-2xl"
          >
            Sangkara Bambu menghadirkan produk ramah lingkungan handmade dari pengrajin lokal. Setiap produk menceritakan kisah keberlanjutan, tradisi, dan komitmen kami untuk planeta yang lebih baik.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Button size="lg" variant="primary">
              Jelajahi Produk
            </Button>
            <Button size="lg" variant="outline">
              Pelajari Lebih Lanjut
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20"
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  );
};

export default Hero;
