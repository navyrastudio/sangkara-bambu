"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { TESTIMONIALS } from "@/app/data/constants";
import { Star } from "lucide-react";

const Testimonials: React.FC = () => {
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
    <section id="testimonials" className="py-section-padding bg-beige-natural">
      <Container>
        <AnimatedSection className="text-center mb-16">
          <span className="text-body-sm text-soft-gray uppercase tracking-widest">
            Testimoni
          </span>
          <h2 className="text-display-sm md:text-display-md mt-4 text-charcoal">
            Apa Kata Pelanggan Kami
          </h2>
        </AnimatedSection>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              className={`p-8 rounded-lg border transition-all duration-300 group ${
                idx % 2 === 0
                  ? "bg-light-sage border-light-sage hover:border-sage-green hover:shadow-lg"
                  : "bg-white border-beige-natural hover:border-sage-green hover:shadow-lg"
              }`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={`${
                      idx % 2 === 0
                        ? "fill-sage-green text-sage-green"
                        : "fill-sage-green text-sage-green"
                    }`}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className={`text-body-base mb-8 italic ${
                idx % 2 === 0 ? "text-sage-green" : "text-charcoal"
              }`}>
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className={`relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 ${
                  idx % 2 === 0 ? "border-sage-green" : "border-beige-natural"
                }`}>
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className={`font-bold ${
                    idx % 2 === 0 ? "text-sage-green" : "text-charcoal"
                  }`}>{testimonial.name}</p>
                  <p className="text-body-sm text-soft-gray">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default Testimonials;
