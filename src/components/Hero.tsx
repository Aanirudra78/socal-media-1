"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Image from "next/image";

const words = [
  { text: "Elevating", highlight: false },
  { text: "Brands", highlight: true },
  { text: "To", highlight: false },
  { text: "Excellence", highlight: false },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 1500], [0, 500]);
  const y2 = useTransform(scrollY, [0, 1500], [0, -300]);
  const y3 = useTransform(scrollY, [0, 1500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.15]);
  const rotate = useTransform(scrollY, [0, 1000], [0, -5]);
  
  const springY = useSpring(useTransform(scrollY, [0, 600], [0, -80]), { damping: 15, stiffness: 100 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.8 });
      
      tl.from(".hero-line", {
        scaleX: 0,
        duration: 1.2,
        ease: "power3.out",
      })
      .from(".hero-badge-item", {
        y: -20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.6")
      .from(".hero-word", {
        y: "120%",
        duration: 1.4,
        stagger: 0.12,
        ease: "power4.out",
      }, "-=0.5")
      .from(".hero-para", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      }, "-=0.7")
      .from(".hero-cta-btn", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      }, "-=0.5")
      .from(".hero-img-wrap", {
        x: 80,
        opacity: 0,
        duration: 1.8,
        ease: "power3.out",
      }, "-=1.2")
      .from(".hero-deco", {
        scale: 0,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)",
      }, "-=0.8")
      .from(".hero-brand-item", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
      }, "-=0.3")
      .from(".hero-stat", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)",
      }, "-=0.2");
      
    }, containerRef);
    
    const timer = setTimeout(() => setIsLoaded(true), 4500);
    return () => {
      ctx.revert();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[200vh] overflow-hidden bg-[#FDF8F3]">
      {/* Cinematic Background */}
      <motion.div style={{ y: y1 }} className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4A2C2A]/20 to-transparent" />
        <div className="absolute top-[15%] left-[5%] w-[600px] h-[600px] border border-[#4A2C2A]/5 rounded-full" />
        <div className="absolute top-[25%] right-[10%] w-[400px] h-[400px] border border-[#4A2C2A]/5 rounded-full" />
        <div className="absolute top-[50%] left-[15%] w-[300px] h-[300px] border border-[#4A2C2A]/5 rounded-full" />
        <div className="absolute bottom-[20%] right-[20%] w-[500px] h-[500px] border border-[#4A2C2A]/3 rounded-full" />
      </motion.div>

      <motion.div style={{ y: y2 }} className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[10%] right-[30%] w-[700px] h-[700px] bg-[#4A2C2A]/4 rounded-full blur-[200px]" />
        <div className="absolute bottom-[30%] left-[5%] w-[500px] h-[500px] bg-[#E8DDD4]/60 rounded-full blur-[180px]" />
        <div className="absolute top-[60%] right-[5%] w-[400px] h-[400px] bg-[#4A2C2A]/3 rounded-full blur-[150px]" />
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 xl:px-32 w-full py-32">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center min-h-screen">
            
            {/* Left Side - Typography */}
            <div className="lg:col-span-6 pt-40 pb-20 lg:pt-0 lg:pb-0">
              {/* Top Badge */}
              <div className="flex items-center gap-4 mb-10 overflow-hidden">
                <div className="hero-line w-16 h-px bg-[#4A2C2A]/40" />
                <div className="flex items-center gap-3 hero-badge-item">
                  <span className="w-2 h-2 bg-[#4A2C2A] rounded-full" />
                  <span className="text-xs tracking-[0.5em] text-[#4A2C2A]/60">PREMIER AGENCY</span>
                </div>
              </div>

              {/* Big Typography */}
              <div className="mb-12">
                <div className="flex flex-col">
                  {words.map((word, i) => (
                    <div key={i} className="overflow-hidden leading-[0.85]">
                      <motion.h1 
                        initial={{ y: "120%" }}
                        animate={{ y: isLoaded ? "0%" : "120%" }}
                        transition={{ 
                          duration: 1.2, 
                          delay: 3 + i * 0.12, 
                          ease: [0.22, 1, 0.36, 1] 
                        }}
                        className={`text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] font-serif text-[#4A2C2A] ${
                          word.highlight ? "italic text-[#4A2C2A]/40" : ""
                        }`}
                      >
                        {word.text}
                      </motion.h1>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 30 }}
                transition={{ duration: 1, delay: 4.2 }}
                className="hero-para text-lg md:text-xl text-[#8B7E74] max-w-lg mb-14 leading-relaxed"
              >
                We craft bespoke digital experiences for the world&apos;s most prestigious luxury brands. Where elegance meets extraordinary results.
              </motion.p>

              {/* CTAs */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 4.6 }}
                className="hero-cta flex flex-wrap gap-6 mb-20"
              >
                <a
                  href="#contact"
                  className="hero-cta-btn group relative inline-flex items-center gap-4 px-12 py-6 bg-[#4A2C2A] text-[#FDF8F3] overflow-hidden"
                >
                  <span className="relative z-10 text-sm tracking-[0.2em]">BOOK A CALL</span>
                  <svg className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  <div className="absolute inset-0 bg-[#3D2424] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.22,1,0.36,1]" />
                </a>
                <a
                  href="#work"
                  className="hero-cta-btn group relative inline-flex items-center gap-4 px-12 py-6 border border-[#4A2C2A]/15 text-[#4A2C2A] overflow-hidden"
                >
                  <span className="relative z-10 text-sm tracking-[0.2em] group-hover:text-[#FDF8F3] transition-colors duration-300">VIEW WORK</span>
                  <div className="absolute inset-0 bg-[#4A2C2A] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.22,1,0.36,1]" />
                </a>
              </motion.div>

              {/* Brand Partners */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoaded ? 1 : 0 }}
                transition={{ duration: 1, delay: 5 }}
              >
                <p className="text-[10px] tracking-[0.6em] text-[#8B7E74]/40 mb-8">TRUSTED BY EXTRAORDINARY BRANDS</p>
                <div className="flex flex-wrap gap-8 md:gap-14">
                  {["GUCCI", "PRADA", "VERSACE", "CHANEL", "DIOR", "HERMÈS"].map((brand, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ color: "#4A2C2A" }}
                      className="hero-brand-item text-xs md:text-sm text-[#4A2C2A]/20 tracking-[0.35em] font-medium cursor-default transition-colors"
                    >
                      {brand}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Side - Image */}
            <div className="lg:col-span-6 relative hidden lg:block">
              <motion.div
                style={{ scale }}
                className="hero-img-wrap relative"
              >
                {/* Main Image */}
                <div className="relative aspect-[3/4] overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80"
                    alt="Luxury interior"
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2A]/50 via-[#4A2C2A]/15 to-transparent" />
                </div>

                {/* Floating Elements */}
                <motion.div
                  animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                  transition={{ rotate: { duration: 60, repeat: Infinity, ease: "linear" }, scale: { duration: 4, repeat: Infinity } }}
                  className="hero-deco absolute -top-20 -right-16"
                >
                  <div className="w-48 h-48 border border-[#4A2C2A]/10 rounded-full" />
                  <div className="absolute inset-3 border border-[#4A2C2A]/5 rounded-full" />
                  <div className="absolute inset-6 border border-[#4A2C2A]/5 rounded-full" />
                </motion.div>

                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                  className="hero-deco absolute -bottom-16 -left-20"
                >
                  <div className="w-40 h-40 border border-[#4A2C2A]/10 rounded-full" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -25, 0] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                  className="hero-deco absolute top-1/3 -left-12 w-20 h-20"
                >
                  <div className="w-full h-full border border-[#4A2C2A]/20 rounded-full" />
                  <div className="absolute inset-2 border border-[#4A2C2A]/10 rounded-full" />
                </motion.div>

                {/* Stats Card */}
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 40, scale: isLoaded ? 1 : 0.9 }}
                  transition={{ delay: 5.2 }}
                  className="hero-deco absolute bottom-6 left-6 right-6 p-8 bg-[#FDF8F3]/98 backdrop-blur-xl shadow-2xl"
                >
                  <div className="grid grid-cols-3 gap-6">
                    <div className="hero-stat text-center">
                      <p className="text-3xl md:text-4xl font-serif text-[#4A2C2A]">2018</p>
                      <p className="text-[#8B7E74] text-[10px] tracking-wider mt-1">EST.</p>
                    </div>
                    <div className="hero-stat text-center border-l border-r border-[#4A2C2A]/10">
                      <p className="text-3xl md:text-4xl font-serif text-[#4A2C2A]">40+</p>
                      <p className="text-[#8B7E74] text-[10px] tracking-wider mt-1">TEAM</p>
                    </div>
                    <div className="hero-stat text-center">
                      <p className="text-3xl md:text-4xl font-serif text-[#4A2C2A]">15+</p>
                      <p className="text-[#8B7E74] text-[10px] tracking-wider mt-1">AWARDS</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div style={{ opacity, y: springY }} className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-[1px] h-20 bg-gradient-to-b from-[#4A2C2A]/30 to-transparent">
            <motion.div
              animate={{ top: ["0%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-full h-1/2 bg-[#4A2C2A]/50"
            />
          </div>
          <span className="text-[9px] tracking-[0.5em] text-[#8B7E74]/40">SCROLL</span>
        </div>
      </motion.div>
    </section>
  );
}