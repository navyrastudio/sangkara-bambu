"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import Button from "../ui/Button";
import AnimatedSection from "../ui/AnimatedSection";
import { FEATURED_PRODUCTS } from "@/app/data/constants";

const Products: React.FC = () => {
  return (
    <section id="products" className="py-section-padding bg-beige-natural">
      <Container>
        <AnimatedSection className="text-center mb-16">
          <span className="text-body-sm text-soft-gray uppercase tracking-widest">
            Koleksi Produk
          </span>
          <h2 className="text-display-sm md:text-display-md mt-4 text-charcoal">
            Produk Unggulan Kami
          </h2>
        </AnimatedSection>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true, margin: "-100px" }}
              className={`group cursor-pointer p-4 rounded-lg transition-all duration-300 ${
                index % 2 === 0
                  ? "bg-light-sage/20 hover:bg-light-sage/40"
                  : "bg-white hover:bg-beige-natural"
              }`}
            >
              {/* Product Image */}
              <div className={`relative h-72 md:h-80 mb-6 overflow-hidden rounded-lg border-2 ${
                index % 2 === 0 ? "border-light-sage" : "border-beige-natural"
              }`}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute inset-0 transition-colors duration-300 ${
                  index % 2 === 0
                    ? "bg-sage-green/0 group-hover:bg-sage-green/15"
                    : "bg-charcoal/0 group-hover:bg-charcoal/10"
                }`} />
              </div>

              {/* Product Info */}
              <div className="space-y-3">
                <span className={`inline-block text-body-sm ${
                  index % 2 === 0 ? "text-sage-green font-semibold" : "text-soft-gray"
                }`}>
                  {product.category}
                </span>
                <h3 className={`text-heading-sm font-bold transition-colors ${
                  index % 2 === 0
                    ? "text-sage-green group-hover:text-forest-dark"
                    : "text-charcoal group-hover:text-soft-gray"
                }`}>
                  {product.name}
                </h3>
                <p className={`text-body-sm ${
                  index % 2 === 0 ? "text-sage-green/70" : "text-soft-gray"
                }`}>
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <AnimatedSection delay={0.3} className="text-center mt-16">
          <Button size="lg" variant="primary">
            Lihat Semua Produk
          </Button>
        </AnimatedSection>
      </Container>
    </section>
  );
};

export default Products;
