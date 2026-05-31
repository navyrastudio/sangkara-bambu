"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import AnimatedSection from "../ui/AnimatedSection";
import { GALLERY_IMAGES } from "@/app/data/constants";

const Gallery: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-section-padding bg-white">
      <Container>
        <AnimatedSection className="text-center mb-16">
          <span className="text-body-sm text-soft-gray uppercase tracking-widest">
            Galeri
          </span>
          <h2 className="text-display-sm md:text-display-md mt-4 text-charcoal">
            Momen dari Workshop Kami
          </h2>
        </AnimatedSection>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.05,
              }}
              viewport={{ once: true, margin: "-100px" }}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${
                index % 5 === 0 ? "md:col-span-2 lg:row-span-2" : ""
              }`}
              onClick={() => setSelectedId(image.id)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-300" />

              {/* Overlay Info */}
              <div className="absolute inset-0 flex items-end justify-start p-6 bg-gradient-to-t from-sage-green/80 via-sage-green/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-body-sm font-semibold">
                  {image.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
