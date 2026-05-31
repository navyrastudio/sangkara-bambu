"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";

const About: React.FC = () => {
  const features = [
    {
      title: "Sustainable",
      description: "Bahan 100% alami dan dapat terurai dengan ramah lingkungan",
    },
    {
      title: "Handmade",
      description: "Setiap produk dibuat dengan tangan oleh pengrajin berpengalaman",
    },
    {
      title: "Premium Quality",
      description: "Standar kualitas tertinggi dengan perhatian pada setiap detail",
    },
    {
      title: "Lokal Indonesia",
      description: "Memberdayakan pengrajin desa dan mengangkat kerajinan lokal",
    },
  ];

  return (
    <section id="about" className="py-section-padding bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <AnimatedSection>
            <div className="relative h-96 md:h-[500px]">
              <Image
                src="https://picsum.photos/600/700?random=about"
                alt="Workshop Sangkara Bambu"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div>
                <span className="text-body-sm text-soft-gray uppercase tracking-widest">
                  Tentang Kami
                </span>
                <h2 className="text-display-sm md:text-display-md mt-4 mb-6 text-charcoal">
                  Filosofi Berkelanjutan
                </h2>
                <p className="text-body-lg text-soft-gray leading-relaxed mb-6">
                  Sangkara Bambu lahir dari visi sederhana: mengangkat kerajinan lokal Indonesia sambil menjaga kelestarian alam. Kami percaya bahwa produk berkualitas premium dapat bersatu dengan tanggung jawab sosial dan lingkungan.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.1,
                    }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      index % 2 === 0
                        ? "bg-light-sage border-light-sage hover:border-sage-green"
                        : "border-beige-natural hover:border-sage-green bg-white"
                    }`}
                  >
                    <h3 className={`font-bold mb-2 ${
                      index % 2 === 0 ? "text-sage-green" : "text-charcoal"
                    }`}>
                      {feature.title}
                    </h3>
                    <p className={`text-body-sm ${
                      index % 2 === 0 ? "text-sage-green/70" : "text-soft-gray"
                    }`}>
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
};

export default About;
