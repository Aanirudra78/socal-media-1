"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

const services = [
  {
    id: "01",
    title: "Social Media Management",
    description: "Full-service platform management across Instagram, TikTok, LinkedIn, and emerging channels.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1000&q=80",
  },
  {
    id: "02",
    title: "Content Production",
    description: "Boutique-quality content creation that captures your brand essence.",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1000&q=80",
  },
  {
    id: "03",
    title: "Creative Direction",
    description: "Strategic creative vision that aligns with your brand DNA.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1000&q=80",
  },
  {
    id: "04",
    title: "Paid Advertising",
    description: "Data-driven paid strategies that maximize ROI.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80",
  },
  {
    id: "05",
    title: "Branding",
    description: "Comprehensive brand development for market leadership.",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1000&q=80",
  },
  {
    id: "06",
    title: "Growth Strategy",
    description: "Scalable growth frameworks for exponential expansion.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeId, setActiveId] = useState("01");
  
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <section id="services" ref={ref} className="py-40 md:py-60 bg-[#FDF8F3] relative overflow-hidden">
      {/* Background Pattern */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNC0xNHoiIGZpbGw9IiM0QTJDMkEiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-30" />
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
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
            <span className="text-xs tracking-[0.6em] text-[#8B7E74]">OUR EXPERTISE</span>
            <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
          </div>
          <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#4A2C2A] leading-[0.88]">
            Crafting Digital
            <span className="block italic text-[#4A2C2A]/40">Masterpieces</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 1 }}
              onHoverStart={() => setActiveId(service.id)}
              onHoverEnd={() => setActiveId("01")}
              className={`group relative cursor-pointer transition-all duration-700 ${
                activeId === service.id ? "md:-mt-4" : ""
              }`}
            >
              {/* Card */}
              <div className={`relative overflow-hidden transition-all duration-700 ${
                activeId === service.id 
                  ? "bg-[#4A2C2A] text-[#FDF8F3]" 
                  : "bg-[#F5EDE4] text-[#4A2C2A]"
              }`}>
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <motion.div
                    animate={{ scale: activeId === service.id ? 1.1 : 1 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                  <div className={`absolute inset-0 transition-colors duration-500 ${
                    activeId === service.id ? "bg-[#4A2C2A]/70" : "bg-[#4A2C2A]/0"
                  }`} />
                  
                  {/* Number */}
                  <div className="absolute top-6 left-6">
                    <span className={`text-4xl font-serif transition-colors duration-500 ${
                      activeId === service.id ? "text-[#FDF8F3]/60" : "text-[#4A2C2A]/20"
                    }`}>
                      {service.id}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-serif mb-4 transition-colors duration-500">
                    {service.title}
                  </h3>
                  <p className={`text-sm leading-relaxed transition-colors duration-500 ${
                    activeId === service.id ? "text-[#FDF8F3]/70" : "text-[#8B7E74]"
                  }`}>
                    {service.description}
                  </p>

                  {/* Learn More */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: activeId === service.id ? 1 : 0 }}
                    className="mt-6 pt-6 border-t border-current/10 flex items-center gap-3"
                  >
                    <span className="text-sm tracking-wider">LEARN MORE</span>
                    <span className="text-lg">→</span>
                  </motion.div>
                </div>

                {/* Corner Accent */}
                <motion.div
                  animate={{ 
                    rotate: activeId === service.id ? 45 : 0,
                    scale: activeId === service.id ? 1 : 0
                  }}
                  className="absolute top-0 right-0 w-16 h-16"
                >
                  <div className="absolute top-4 right-4 w-8 h-8 border border-current/20" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}