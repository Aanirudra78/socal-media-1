"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";

export default function LeadGen() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="py-40 md:py-60 bg-[#FDF8F3] relative overflow-hidden">
      {/* Background */}
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#E8DDD4]/70 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[#4A2C2A]/5 blur-3xl" />
      </motion.div>

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2 }}
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-[1px] bg-[#4A2C2A]/30" />
              <span className="text-xs tracking-[0.6em] text-[#8B7E74]">GET IN TOUCH</span>
            </div>
            
            <h2 className="text-6xl md:text-7xl lg:text-8xl font-serif text-[#4A2C2A] leading-[0.88] mb-10">
              Ready To
              <span className="block italic text-[#4A2C2A]/40">Elevate</span>
              <span className="block">Your Brand?</span>
            </h2>
            
            <p className="text-[#8B7E74] text-xl leading-relaxed mb-16 max-w-lg">
              Book a free consultation call and discover how we can transform your digital presence into something extraordinary.
            </p>

            {/* Hero Image Card */}
            <div className="relative h-[450px] mb-16 overflow-hidden rounded-lg shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80"
                alt="Team collaboration"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A2C2A]/80 via-[#4A2C2A]/30 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <p className="text-[#FDF8F3] font-serif text-4xl mb-2">Free Strategy Session</p>
                <p className="text-[#FDF8F3]/70 text-lg">30-minute deep dive call</p>
              </div>

              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute top-6 right-6 px-6 py-3 bg-[#FDF8F3]"
              >
                <p className="text-[#4A2C2A] font-medium text-sm">FREE</p>
              </motion.div>
            </div>

            {/* Contact Options */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 }}
                className="flex items-center gap-5 p-8 bg-[#F5EDE4]"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-[#4A2C2A]/5">
                  <span className="text-[#4A2C2A] text-2xl">✦</span>
                </div>
                <div>
                  <p className="text-[#4A2C2A] font-medium text-lg">Strategy Session</p>
                  <p className="text-[#8B7E74] text-sm">30-min call</p>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9 }}
                className="flex items-center gap-5 p-8 bg-[#F5EDE4]"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-[#4A2C2A]/5">
                  <span className="text-[#4A2C2A] text-2xl">↗</span>
                </div>
                <div>
                  <p className="text-[#4A2C2A] font-medium text-lg">WhatsApp</p>
                  <p className="text-[#8B7E74] text-sm">+1 (555) 000-0000</p>
                </div>
              </motion.div>
            </div>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-6"
            >
              <a href="#" className="inline-flex items-center gap-4 px-12 py-6 bg-[#4A2C2A] text-[#FDF8F3] text-sm tracking-[0.2em] hover:bg-[#3D2424] transition-colors">
                SCHEDULE CALL
                <span className="text-lg">→</span>
              </a>
              <a href="#" className="inline-flex items-center gap-4 px-12 py-6 border border-[#4A2C2A]/20 text-[#4A2C2A] text-sm tracking-[0.2em] hover:border-[#4A2C2A]/40 transition-colors">
                WHATSAPP
              </a>
            </motion.div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative"
          >
            {/* Decorative */}
            <div className="absolute -inset-8 bg-gradient-to-br from-[#4A2C2A]/5 to-[#E8DDD4]/40 rounded-2xl" />
            
            <div className="relative p-10 md:p-14 bg-[#FDF8F3]">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="text-8xl text-[#4A2C2A]/10 mb-8">✦</div>
                  <h3 className="text-4xl font-serif text-[#4A2C2A] mb-6">Thank You!</h3>
                  <p className="text-[#8B7E74] text-lg">We will be in touch within 24 hours.</p>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-3xl font-serif text-[#4A2C2A] mb-12">Send us a message</h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-10">
                    {[
                      { name: "name", label: "YOUR NAME", placeholder: "John Doe", type: "text" },
                      { name: "email", label: "EMAIL ADDRESS", placeholder: "john@company.com", type: "email" },
                      { name: "company", label: "COMPANY NAME", placeholder: "Your Company", type: "text" },
                    ].map((field, i) => (
                      <motion.div
                        key={field.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <label className="block text-xs text-[#8B7E74] mb-4 tracking-[0.2em]">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={formData[field.name as keyof typeof formData]}
                          onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                          onFocus={() => setFocused(field.name)}
                          onBlur={() => setFocused(null)}
                          className={`w-full px-8 py-6 bg-[#F5EDE4] border-2 transition-all duration-300 outline-none ${
                            focused === field.name 
                              ? "border-[#4A2C2A]" 
                              : "border-[#4A2C2A]/10 focus:border-[#4A2C2A]/30"
                          }`}
                        />
                      </motion.div>
                    ))}
                    
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.8 }}
                    >
                      <label className="block text-xs text-[#8B7E74] mb-4 tracking-[0.2em]">
                        TELL US ABOUT YOUR BRAND
                      </label>
                      <textarea
                        placeholder="Share your vision..."
                        rows={6}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        onFocus={() => setFocused("message")}
                        onBlur={() => setFocused(null)}
                        className={`w-full px-8 py-6 bg-[#F5EDE4] border-2 transition-all duration-300 outline-none resize-none ${
                          focused === "message" 
                            ? "border-[#4A2C2A]" 
                            : "border-[#4A2C2A]/10 focus:border-[#4A2C2A]/30"
                        }`}
                      />
                    </motion.div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full py-6 bg-[#4A2C2A] text-[#FDF8F3] text-sm tracking-[0.2em] hover:bg-[#3D2424] transition-all"
                    >
                      SEND MESSAGE
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}