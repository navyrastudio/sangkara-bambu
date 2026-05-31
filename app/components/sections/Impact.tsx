"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { IMPACT_STATS } from "@/app/data/constants";

const Impact: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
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
    <section id="impact" className="py-section-padding bg-beige-natural">
      <Container>
        <AnimatedSection className="text-center mb-16">
          <span className="text-body-sm text-soft-gray uppercase tracking-widest">
            Dampak Sosial
          </span>
          <h2 className="text-display-sm md:text-display-md mt-4 text-charcoal">
            Dampak Nyata untuk Masyarakat
          </h2>
        </AnimatedSection>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {IMPACT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              variants={itemVariants}
              className={`p-8 rounded-lg border transition-all duration-300 group ${
                idx % 2 === 0
                  ? "bg-light-sage border-light-sage hover:border-sage-green"
                  : "bg-white border-white hover:border-sage-green hover:shadow-lg"
              }`}
            >
              <div className="mb-4">
                <h3 className={`text-display-md font-bold transition-colors ${
                  idx % 2 === 0 ? "text-sage-green" : "text-charcoal group-hover:text-sage-green"
                }`}>
                  {stat.number}
                </h3>
              </div>
              <h4 className={`text-heading-sm font-bold mb-3 ${
                idx % 2 === 0 ? "text-sage-green" : "text-charcoal"
              }`}>
                {stat.label}
              </h4>
              <p className={`text-body-sm ${
                idx % 2 === 0 ? "text-sage-green/70" : "text-soft-gray"
              }`}>
                {stat.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Mission Statement */}
        <AnimatedSection delay={0.4} className="mt-16 text-center">
          <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg border border-beige-natural">
            <p className="text-body-lg text-charcoal leading-relaxed">
              Kami berkomitmen untuk menciptakan dampak positif yang terukur dan berkelanjutan bagi pengrajin lokal, lingkungan, dan komunitas di sekitar kami.
            </p>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
};

export default Impact;
