import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import AiTools from "../components/AiTools";
import Analytics from "../components/Analytics";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f7f6]">
      <Navbar />
      <Hero />
      <AiTools />
      <Analytics />
      <Pricing />
      <Testimonials />
      <Faq />
      <Footer />
    </div>
  );
}
