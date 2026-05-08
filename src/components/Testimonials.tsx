"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const testimonials = [
  {
    quote: "LeadForge transformed our digital presence completely. From a struggling brand to a category leader, we could not have done it without them. Their strategic approach and creative excellence exceeded all expectations.",
    author: "Alexandra Chen",
    role: "CEO, MAISON NOIR",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    quote: "Their understanding of luxury is unparalleled. They do not just manage social media, they elevate every touchpoint of the brand. Working with them was a transformative experience.",
    author: "Marcus Webb",
    role: "Founder, VELVET ESTATE",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    quote: "Working with LeadForge was the best decision we made. The ROI exceeded our expectations, and the brand positioning is flawless. They truly understand the art of luxury marketing.",
    author: "Isabella Roarke",
    role: "Creative Director, AURORA JEWELS",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({ target: ref });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 2]);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={ref} className="py-40 md:py-60 bg-[#2C2422] relative overflow-hidden">
      {/* Background */}
      <motion.div style={{ rotate }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-[#4A2C2A]/40 to-transparent" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#FDF8F3]/5 rounded-full blur-[250px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#FDF8F3]/5 rounded-full" />
      </motion.div>

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-32"
        >
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="w-20 h-[1px] bg-[#FDF8F3]/30" />
            <span className="text-xs tracking-[0.6em] text-[#FDF8F3]/50">CLIENT STORIES</span>
            <div className="w-20 h-[1px] bg-[#FDF8F3]/30" />
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#FDF8F3] leading-[0.88]">
            What Leaders
            <span className="block italic text-[#FDF8F3]/40">Say About</span>
            <span className="block">Our Work</span>
          </h2>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 1 }}
          className="relative"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Author Image */}
            <motion.div 
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9, x: -30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="relative aspect-square max-w-sm mx-auto lg:mx-0">
                <Image
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].author}
                  fill
                  className="object-cover shadow-2xl"
                />
                <div className="absolute inset-0 border-4 border-[#FDF8F3]/20" />
                
                {/* Decorative */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-16 h-16"
                >
                  <div className="w-full h-full border border-[#FDF8F3]/30 rounded-full" />
                </motion.div>
              </div>
            </motion.div>

            {/* Quote */}
            <div className="lg:col-span-9">
              <div className="relative p-10 md:p-16 lg:p-20 bg-[#FDF8F3]/5 border border-[#FDF8F3]/10">
                {/* Stars */}
                <div className="flex gap-2 mb-10">
                  {[...Array(5)].map((_, j) => (
                    <motion.span 
                      key={j}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + j * 0.1 }}
                      className="text-[#FDF8F3]/50 text-2xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>

                {/* Quote Text */}
                <motion.blockquote
                  key={activeIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-2xl md:text-3xl lg:text-4xl font-serif text-[#FDF8F3] leading-relaxed mb-16"
                >
                  &ldquo;{testimonials[activeIndex].quote}&rdquo;
                </motion.blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-8">
                  <div>
                    <p className="text-[#FDF8F3] font-medium text-2xl">{testimonials[activeIndex].author}</p>
                    <p className="text-[#FDF8F3]/50 text-sm mt-2 tracking-wider">{testimonials[activeIndex].role}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-center items-center gap-8 mt-20">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={prevSlide}
            className="w-16 h-16 border border-[#FDF8F3]/20 text-[#FDF8F3]/50 hover:text-[#FDF8F3] hover:border-[#FDF8F3]/40 transition-all flex items-center justify-center text-2xl"
          >
            ←
          </motion.button>
          
          <div className="flex gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="relative"
              >
                <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === activeIndex ? "w-12 bg-[#FDF8F3]" : "bg-[#FDF8F3]/20 hover:bg-[#FDF8F3]/40"
                }`} />
              </button>
            ))}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={nextSlide}
            className="w-16 h-16 border border-[#FDF8F3]/20 text-[#FDF8F3]/50 hover:text-[#FDF8F3] hover:border-[#FDF8F3]/40 transition-all flex items-center justify-center text-2xl"
          >
            →
          </motion.button>
        </div>

        {/* Featured In */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-32 text-center"
        >
          <p className="text-[#FDF8F3]/30 text-xs tracking-[0.5em] mb-10">FEATURED IN</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-25">
            {["FORBES", "VOGUE", "ELLE", "HARPER'S", "WWD"].map((brand, i) => (
              <span key={i} className="text-[#FDF8F3] text-lg tracking-[0.3em] font-medium">
                {brand}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}