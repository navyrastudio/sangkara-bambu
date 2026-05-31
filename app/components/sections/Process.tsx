"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import {
  Leaf,
  Hammer,
  Wrench,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { PRODUCTION_PROCESS } from "@/app/data/constants";

const iconMap = {
  Leaf,
  Hammer,
  Wrench,
  Sparkles,
  CheckCircle,
};

const Process: React.FC = () => {
  return (
    <section id="process" className="py-section-padding bg-white">
      <Container>
        <AnimatedSection className="text-center mb-16">
          <span className="text-body-sm text-soft-gray uppercase tracking-widest">
            Proses Produksi
          </span>
          <h2 className="text-display-sm md:text-display-md mt-4 text-charcoal">
            Dari Bambu hingga Tangan Anda
          </h2>
          <p className="text-body-lg text-soft-gray mt-6 max-w-2xl mx-auto">
            Setiap langkah dalam proses produksi kami dirancang dengan cermat untuk memastikan kualitas premium dan dampak positif bagi lingkungan.
          </p>
        </AnimatedSection>

        {/* Process Timeline - Hidden Timeline Line */}
        <div className="relative">

          {/* Process Steps - Card Based Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {PRODUCTION_PROCESS.map((item, index) => {
              const IconComponent =
                iconMap[item.icon as keyof typeof iconMap];

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`relative p-6 rounded-lg border-2 transition-all duration-300 hover:shadow-lg ${
                    index % 2 === 0
                      ? "bg-light-sage border-sage-green"
                      : "bg-white border-beige-natural"
                  }`}
                >
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-sage-green text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className="mb-4 flex justify-center">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                      index % 2 === 0
                        ? "bg-sage-green text-white"
                        : "bg-light-sage text-sage-green"
                    }`}>
                      {IconComponent && (
                        <IconComponent size={32} />
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h3 className={`text-heading-sm font-bold mb-2 ${
                      index % 2 === 0 ? "text-sage-green" : "text-charcoal"
                    }`}>
                      {item.step}
                    </h3>
                    <p className={`text-body-sm ${
                      index % 2 === 0 ? "text-sage-green/70" : "text-soft-gray"
                    }`}>
                      {item.description}
                    </p>
                  </div>

                  {/* Connector Line (Desktop Only) */}
                  {index < PRODUCTION_PROCESS.length - 1 && (
                    <div className="hidden lg:block absolute -right-4 top-1/2 w-4 h-0.5 bg-beige-natural" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Process;
