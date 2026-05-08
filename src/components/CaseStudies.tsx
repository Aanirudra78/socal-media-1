"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const caseStudies = [
  {
    id: 1,
    client: "MAISON NOIR",
    industry: "Luxury Fashion",
    title: "From Dormant to Dominant",
    challenge: "Zero social presence, aging audience",
    result: "2.5M+ followers in 18 months",
    metric: "+847%",
    growth: "Growth",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=2000&q=80",
  },
  {
    id: 2,
    client: "VELVET ESTATE",
    industry: "Real Estate",
    title: "Global Recognition Achieved",
    challenge: "Limited to local market only",
    result: "9-figure sales globally",
    metric: "+1,200%",
    growth: "Revenue",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=2000&q=80",
  },
  {
    id: 3,
    client: "AURORA JEWELS",
    industry: "High Jewelry",
    title: "Reimagining Heritage Brand",
    challenge: "No digital presence, outdated brand",
    result: "Gen-Z audience captured",
    metric: "+300%",
    growth: "Engagement",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=2000&q=80",
  },
];

export default function CaseStudies() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const [activeId, setActiveId] = useState(1);
  
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const activeCase = caseStudies.find(c => c.id === activeId) || caseStudies[0];

  return (
    <section id="work" ref={ref} className="py-40 md:py-60 bg-[#151212] relative overflow-hidden">
      {/* Background Effects */}
      <motion.div style={{ x }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#2a2020] to-transparent" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#4A2C2A]/20 rounded-full blur-[250px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-[#FDF8F3]/5 rounded-full" />
      </motion.div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="mb-32"
        >
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-[1px] bg-[#FDF8F3]/30" />
            <span className="text-xs tracking-[0.6em] text-[#FDF8F3]/50">SELECTED WORK</span>
            <div className="w-20 h-[1px] bg-[#FDF8F3]/30" />
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#FDF8F3] leading-[0.88]">
            Transformations
            <span className="block italic text-[#FDF8F3]/40">That Define</span>
            <span className="block">Categories</span>
          </h2>
        </motion.div>

        {/* Main Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative"
        >
          {/* Full Width Image */}
          <div className="relative aspect-[21/9] overflow-hidden mb-16">
            {caseStudies.map((study, i) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: activeId === study.id ? 1 : 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                <Image
                  src={study.image}
                  alt={study.client}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#151212] via-[#151212]/60 to-transparent" />
              </motion.div>
            ))}

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center">
              <div className="ml-6 md:ml-12 lg:ml-20 max-w-2xl">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="px-5 py-2 border border-[#FDF8F3]/20 text-[#FDF8F3]/60 text-xs tracking-wider">
                      {activeCase.industry}
                    </span>
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-2 h-2 bg-[#FDF8F3]/50 rounded-full"
                    />
                  </div>
                  
                  <h3 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#FDF8F3] mb-6">
                    {activeCase.client}
                  </h3>
                  
                  <p className="text-[#FDF8F3]/60 text-xl leading-relaxed max-w-xl">
                    {activeCase.title}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Case Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, i) => (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.15 }}
                onClick={() => setActiveId(study.id)}
                className={`group cursor-pointer p-10 transition-all duration-700 ${
                  activeId === study.id
                    ? "bg-[#FDF8F3]/10 border-[#FDF8F3]/30"
                    : "bg-transparent border-[#FDF8F3]/10 hover:border-[#FDF8F3]/20"
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className={`text-sm tracking-wider ${activeId === study.id ? "text-[#FDF8F3]/60" : "text-[#FDF8F3]/40"}`}>
                    {study.industry}
                  </span>
                  <motion.div
                    animate={{ 
                      rotate: activeId === study.id ? 180 : 0,
                      scale: activeId === study.id ? 1.2 : 1
                    }}
                    className={`w-8 h-8 border rounded-full flex items-center justify-center transition-all duration-300 ${
                      activeId === study.id 
                        ? "border-[#FDF8F3]/50 text-[#FDF8F3]" 
                        : "border-[#FDF8F3]/20 text-[#FDF8F3]/30"
                    }`}
                  >
                    <span className="text-sm">→</span>
                  </motion.div>
                </div>

                {/* Title */}
                <h4 className="text-3xl font-serif text-[#FDF8F3] mb-6 group-hover:translate-x-2 transition-transform">
                  {study.client}
                </h4>

                {/* Stats */}
                <div className="space-y-4 mb-8">
                  <div>
                    <p className="text-[#FDF8F3]/30 text-xs mb-1">CHALLENGE</p>
                    <p className={`text-sm ${activeId === study.id ? "text-[#FDF8F3]/70" : "text-[#FDF8F3]/50"}`}>
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#FDF8F3]/30 text-xs mb-1">RESULT</p>
                    <p className={`text-sm ${activeId === study.id ? "text-[#FDF8F3]/70" : "text-[#FDF8F3]/50"}`}>
                      {study.result}
                    </p>
                  </div>
                </div>

                {/* Metric */}
                <div className="flex items-end justify-between pt-8 border-t border-[#FDF8F3]/10">
                  <div>
                    <p className="text-4xl font-serif text-[#FDF8F3]/50">{study.metric}</p>
                    <p className="text-[#FDF8F3]/30 text-xs mt-1">{study.growth}</p>
                  </div>
                  <span className="text-[#FDF8F3]/20 group-hover:text-[#FDF8F3]/40 transition-colors text-sm">
                    VIEW →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="mt-24 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-4 px-16 py-6 border border-[#FDF8F3]/20 text-[#FDF8F3] text-sm tracking-[0.2em] hover:bg-[#FDF8F3] hover:text-[#151212] transition-all duration-500"
          >
            EXPLORE ALL WORK
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}