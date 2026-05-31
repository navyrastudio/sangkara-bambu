"use client";

import {
  Navbar,
  Hero,
  About,
  Products,
  Process,
  Impact,
  Gallery,
  Testimonials,
  Contact,
  Footer,
} from "@/app/components/sections";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Process />
      <Impact />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
