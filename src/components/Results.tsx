"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";

const results = [
  { value: 200, suffix: "M+", label: "Revenue Generated", icon: "◈" },
  { value: 15, suffix: "B+", label: "Impressions", icon: "◇" },
  { value: 847, suffix: "%", label: "Avg. Growth", icon: "◎" },
  { value: 150, suffix: "+", label: "Brands Served", icon: "⬡" },
];

const metrics = [
  { label: "Campaigns Launched", value: "500+" },
  { label: "Average ROAS", value: "4.2x" },
  { label: "Client Retention", value: "95%" },
  { label: "Total Reach", value: "50M+" },
];

const progressData = [
  { label: "Brand Awareness", value: 92 },
  { label: "Engagement Rate", value: 87 },
  { label: "Conversion Rate", value: 78 },
  { label: "Return on Investment", value: 95 },
];

function Counter({ value, suffix, label, icon, inView }: { value: number; suffix: string; label: string; icon: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2800;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <motion.div
      whileHover={{ y: -15, scale: 1.02 }}
      className="relative p-12 bg-[#FDF8F3] shadow-xl group"
    >
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-0 h-0 border-t-[3px] border-l-[3px] border-[#4A2C2A] group-hover:w-8 group-hover:h-8 transition-all duration-500" />
      <div className="absolute top-0 right-0 w-0 h-0 border-t-[3px] border-r-[3px] border-[#4A2C2A] group-hover:w-8 group-hover:h-8 transition-all duration-500" />
      <div className="absolute bottom-0 left-0 w-0 h-0 border-b-[3px] border-l-[3px] border-[#4A2C2A] group-hover:w-8 group-hover:h-8 transition-all duration-500" />
      <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[3px] border-r-[3px] border-[#4A2C2A] group-hover:w-8 group-hover:h-8 transition-all duration-500" />
      
      <div className="text-4xl text-[#4A2C2A]/15 mb-8">{icon}</div>
      <div className="text-7xl md:text-8xl font-serif text-[#4A2C2A] mb-4">
        {count}
        <span className="text-[#4A2C2A]/30">{suffix}</span>
      </div>
      <p className="text-[#8B7E74] text-sm tracking-widest">{label}</p>
    </motion.div>
  );
}

function ProgressBar({ label, value, inView }: { label: string; value: number; inView: boolean }) {
  const [width, setWidth] = useState(0);
  
  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => setWidth(value), 500);
    return () => clearTimeout(timer);
  }, [inView, value]);

  return (
    <div className="mb-10">
      <div className="flex justify-between items-center mb-4">
        <span className="text-[#4A2C2A]/70 text-sm font-medium">{label}</span>
        <span className="text-[#4A2C2A] font-serif text-2xl">{value}%</span>
      </div>
      <div className="h-2 bg-[#4A2C2A]/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${width}%` }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="h-full bg-[#4A2C2A]"
        />
      </div>
    </div>
  );
}

export default function Results() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const { scrollYProgress } = useScroll({ target: ref });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  return (
    <section ref={ref} className="py-40 md:py-60 bg-[#E8DDD4] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4A2C2A]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4A2C2A]/20 to-transparent" />
        <Image
          src="https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1920&q=80"
          alt="Background"
          fill
          className="object-cover opacity-[0.02]"
        />
      </div>

      {/* Decorative Elements */}
      <motion.div style={{ rotate }} className="absolute top-32 left-20 pointer-events-none">
        <div className="w-48 h-48 border border-[#4A2C2A]/10 rounded-full" />
        <div className="absolute inset-4 border border-[#4A2C2A]/5 rounded-full" />
      </motion.div>
      
      <motion.div style={{ rotate: useTransform(scrollYProgress, [0, 1], [0, -120]) }} className="absolute bottom-32 right-20 pointer-events-none">
        <div className="w-40 h-40 border border-[#4A2C2A]/10 rounded-full" />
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
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
            <span className="text-xs tracking-[0.6em] text-[#8B7E74]">PROVEN RESULTS</span>
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#4A2C2A] leading-[0.88]">
            Numbers That
            <span className="block italic text-[#4A2C2A]/40">Speak</span>
            <span className="block">Volumes</span>
          </h2>
        </motion.div>

        {/* Main Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {results.map((result, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 1 }}
            >
              <Counter {...result} inView={isInView} />
            </motion.div>
          ))}
        </div>

        {/* Charts & Metrics */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Progress Bars */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="p-12 md:p-16 bg-[#FDF8F3] shadow-2xl"
          >
            <h3 className="text-3xl font-serif text-[#4A2C2A] mb-16">Performance Metrics</h3>
            <div>
              {progressData.map((item, i) => (
                <ProgressBar key={i} {...item} inView={isInView} />
              ))}
            </div>
          </motion.div>

          {/* Key Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 1 }}
            className="grid grid-cols-2 gap-6"
          >
            {metrics.map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 1.2 + i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-10 bg-[#FDF8F3] text-center shadow-lg"
              >
                <p className="text-5xl font-serif text-[#4A2C2A] mb-3">{metric.value}</p>
                <p className="text-[#8B7E74] text-sm">{metric.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.8 }}
          className="mt-32 text-center"
        >
          <blockquote className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#4A2C2A]/40 italic leading-relaxed max-w-4xl mx-auto">
            &ldquo;LeadForge transformed our digital presence completely. From a struggling brand to a category leader, we could not have done it without them.&rdquo;
          </blockquote>
          <p className="mt-10 text-[#8B7E74]">— Alexandra Chen, CEO of MAISON NOIR</p>
        </motion.div>
      </div>
    </section>
  );
}