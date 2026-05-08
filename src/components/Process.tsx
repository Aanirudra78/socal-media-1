"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const steps = [
  {
    num: "01",
    title: "Discovery",
    description: "We dive deep into your brand DNA, market position, and aspirations to uncover your unique story.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
  {
    num: "02",
    title: "Strategy",
    description: "Based on our findings, we craft a bespoke strategy that aligns with your goals and vision.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    num: "03",
    title: "Production",
    description: "Our creative team brings the strategy to life with meticulous attention to detail and perfection.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    num: "04",
    title: "Scale",
    description: "We optimize, iterate, and scale. Your brand reaches new heights and achieves digital dominance.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({ target: containerRef });
  const lineProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" ref={ref} className="py-40 md:py-60 bg-[#F5EDE4] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-[#4A2C2A]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-20 w-[500px] h-[500px] bg-[#E8DDD4]/60 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#4A2C2A]/10" />
      </div>

      <div ref={containerRef} className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-32"
        >
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
            <span className="text-xs tracking-[0.6em] text-[#8B7E74]">THE JOURNEY</span>
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#4A2C2A] leading-[0.88]">
            The Path To
            <span className="block italic text-[#4A2C2A]/40">Digital</span>
            <span className="block">Dominance</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-[#4A2C2A]/10 md:-translate-x-px">
            <motion.div
              style={{ height: lineProgress }}
              className="w-full bg-[#4A2C2A]/40"
            />
          </div>

          {/* Steps */}
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.25, duration: 1 }}
              className={`relative grid md:grid-cols-2 gap-16 md:gap-8 mb-32 ${i % 2 === 0 ? "" : "md:text-right"}`}
            >
              {/* Content */}
              <div className={`${i % 2 === 0 ? "md:pr-16" : "md:col-start-2 md:pl-16"}`}>
                {/* Number Badge */}
                <div className="flex items-center gap-6 mb-8">
                  <motion.div 
                    initial={{ scale: 0, rotate: -180 }}
                    animate={isInView ? { scale: 1, rotate: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.25, type: "spring", stiffness: 200 }}
                    className="w-20 h-20 flex items-center justify-center bg-[#FDF8F3] border-2 border-[#4A2C2A]/20 shadow-lg"
                  >
                    <span className="text-2xl font-serif text-[#4A2C2A]">{step.num}</span>
                  </motion.div>
                  <div className="w-24 h-px bg-[#4A2C2A]/20" />
                </div>
                
                <h3 className="text-4xl md:text-5xl font-serif text-[#4A2C2A] mb-6">{step.title}</h3>
                <p className="text-[#8B7E74] text-lg leading-relaxed mb-8">{step.description}</p>
                
                {/* Step Indicator */}
                <div className={`flex ${i % 2 === 0 ? "" : "md:justify-end"}`}>
                  <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#FDF8F3] border border-[#4A2C2A]/10">
                    <span className="w-2 h-2 bg-[#4A2C2A] rounded-full" />
                    <span className="text-sm text-[#4A2C2A]">Step {step.num}</span>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="hidden md:flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.08, rotate: 2 }}
                  transition={{ duration: 0.5 }}
                  className="relative w-48 h-48 overflow-hidden shadow-2xl"
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 border-4 border-[#FDF8F3]" />
                  <div className="absolute inset-0 bg-[#4A2C2A]/10" />
                </motion.div>
              </div>
              
              {/* Timeline Dot */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.25 }}
                className={`absolute left-8 md:left-1/2 w-5 h-5 bg-[#4A2C2A] rounded-full -translate-x-1/2 z-10 shadow-lg`}
                style={{ top: "40px" }}
              >
                <div className="absolute inset-1 bg-[#FDF8F3] rounded-full" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5 }}
          className="text-center mt-20"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-4 px-16 py-6 bg-[#4A2C2A] text-[#FDF8F3] text-sm tracking-[0.2em] hover:bg-[#3D2424] transition-colors"
          >
            START YOUR JOURNEY
            <span className="text-lg">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}