"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const highlights = [
  { num: "150+", label: "Luxury Brands", sub: "Globally" },
  { num: "$200M+", label: "Revenue", sub: "Generated" },
  { num: "15B+", label: "Impressions", sub: "Achieved" },
];

const values = [
  { icon: "◈", title: "Excellence", desc: "Uncompromising quality in every detail" },
  { icon: "◇", title: "Innovation", desc: "Pioneering strategies that redefine markets" },
  { icon: "◎", title: "Legacy", desc: "Building brands for generations" },
];

export default function AgencyIntro() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section id="about" ref={ref} className="py-40 md:py-60 bg-[#F5EDE4] relative overflow-hidden">
      {/* Parallax Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#4A2C2A]/10" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-[#4A2C2A]/10" />
        <div className="absolute top-32 right-32 w-72 h-72 border border-[#4A2C2A]/5" />
        <div className="absolute bottom-32 left-32 w-96 h-96 border border-[#4A2C2A]/3" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#4A2C2A]/3 rounded-full blur-[250px]" />
      </motion.div>

      <div ref={containerRef} className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="mb-32"
        >
          <div className="flex items-center gap-6 mb-8">
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
            <span className="text-xs tracking-[0.6em] text-[#8B7E74]">ESTABLISHED 2018</span>
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#4A2C2A] leading-[0.88]">
                Where Vision
                <span className="block italic text-[#4A2C2A]/40">Becomes</span>
                <span className="block">Legacy</span>
              </h2>
            </div>
            
            <div className="lg:pt-8">
              <p className="text-[#8B7E74] text-xl leading-relaxed mb-8">
                Founded in 2018, LeadForge has redefined what it means to be a social media agency. We do not just manage accounts, we architect digital empires that command attention, inspire loyalty, and drive extraordinary growth.
              </p>
              <p className="text-[#8B7E74] text-xl leading-relaxed">
                Our team of 40+ strategists, creatives, and data scientists works exclusively with luxury brands who refuse to compromise. Every pixel, every word, every strategy is crafted to elevate your brand above the ordinary into the extraordinary.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Stats Cards */}
          <div className="lg:col-span-4">
            <div className="space-y-6">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.15, duration: 1 }}
                  whileHover={{ x: 10 }}
                  className="group p-10 bg-[#FDF8F3] border border-[#4A2C2A]/5 hover:border-[#4A2C2A]/20 transition-all duration-500 cursor-default"
                >
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-5xl md:text-6xl font-serif text-[#4A2C2A] mb-2 group-hover:text-[#4A2C2A]/60 transition-colors">
                        {item.num}
                      </p>
                      <p className="text-[#8B7E74] font-medium">{item.label}</p>
                      <p className="text-[#8B7E74]/50 text-sm">{item.sub}</p>
                    </div>
                    <div className="text-4xl text-[#4A2C2A]/10 group-hover:text-[#4A2C2A]/20 transition-colors">
                      →
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Main Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.4, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
                alt="Luxury workspace"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2A]/40 via-transparent to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1 }}
              className="absolute top-8 right-8 p-8 bg-[#FDF8F3] shadow-2xl"
            >
              <div className="text-5xl text-[#4A2C2A]/20 mb-2">✦</div>
              <p className="text-[#4A2C2A] font-serif text-2xl">2024</p>
              <p className="text-[#8B7E74] text-xs">Award Winner</p>
            </motion.div>

            {/* Decorative Circles */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
              className="absolute -top-16 -right-16 w-40 h-40"
            >
              <div className="w-full h-full border border-[#4A2C2A]/10 rounded-full" />
              <div className="absolute inset-4 border border-[#4A2C2A]/5 rounded-full" />
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-12 -left-12 w-32 h-32"
            >
              <div className="w-full h-full border border-[#4A2C2A]/10 rounded-full" />
            </motion.div>
          </motion.div>

          {/* Values */}
          <div className="lg:col-span-3 flex flex-col justify-center">
            <div className="space-y-12">
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.15, duration: 0.8 }}
                  className="group"
                >
                  <div className="text-5xl text-[#4A2C2A]/20 mb-4 group-hover:text-[#4A2C2A]/40 transition-colors">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-serif text-[#4A2C2A] mb-2 group-hover:translate-x-2 transition-transform">
                    {value.title}
                  </h3>
                  <p className="text-[#8B7E74] leading-relaxed">{value.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}