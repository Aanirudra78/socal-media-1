"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socialLinks = [
  { name: "Instagram", icon: "◈" },
  { name: "LinkedIn", icon: "◇" },
  { name: "Twitter", icon: "◎" },
  { name: "TikTok", icon: "⬡" },
];

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

const awards = [
  "LUXURY MARKETING AWARDS",
  "CREATIVE EXCELLENCE",
  "DIGITAL INNOVATION",
  "BRAND STRATEGY",
];

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <footer className="py-32 bg-[#151212] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#FDF8F3]/10 to-transparent" />
        <div className="absolute top-[30%] left-[20%] w-[500px] h-[500px] bg-[#4A2C2A]/15 rounded-full blur-[200px]" />
        <div className="absolute bottom-[20%] right-[15%] w-[400px] h-[400px] bg-[#FDF8F3]/5 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Main Footer */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          {/* Brand & Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1 }}
            className="lg:col-span-2"
          >
            <h2 className="text-7xl md:text-8xl lg:text-9xl font-serif text-[#FDF8F3] mb-10">
              LeadForge
            </h2>
            <p className="text-[#FDF8F3]/50 text-xl leading-relaxed max-w-lg mb-10">
              Crafting digital excellence for the world&apos;s most prestigious luxury brands. Where vision becomes legacy.
            </p>
            
            {/* Newsletter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-8 py-6 bg-[#FDF8F3]/5 border border-[#FDF8F3]/10 text-[#FDF8F3] placeholder-[#FDF8F3]/30 outline-none focus:border-[#FDF8F3]/30 transition-colors"
              />
              <button className="px-10 py-6 bg-[#FDF8F3] text-[#151212] text-sm tracking-[0.15em] hover:bg-[#FDF8F3]/90 transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-[10px] tracking-[0.5em] text-[#FDF8F3]/30 mb-10">NAVIGATION</p>
            <ul className="space-y-5">
              {footerLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <a 
                    href={link.href} 
                    className="text-[#FDF8F3]/60 hover:text-[#FDF8F3] transition-colors text-lg"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <p className="text-[10px] tracking-[0.5em] text-[#FDF8F3]/30 mb-10">CONNECT</p>
            <ul className="space-y-5">
              {socialLinks.map((link, i) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <a 
                    href="#" 
                    className="group flex items-center gap-4 text-[#FDF8F3]/60 hover:text-[#FDF8F3] transition-colors"
                  >
                    <span className="text-xl text-[#FDF8F3]/30 group-hover:text-[#FDF8F3]/60 transition-colors">
                      {link.icon}
                    </span>
                    <span>{link.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Awards Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="py-12 border-t border-b border-[#FDF8F3]/10 mb-16"
        >
          <p className="text-[#FDF8F3]/30 text-xs tracking-[0.5em] text-center mb-10">AWARD WINNING AGENCY</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-35">
            {awards.map((award, i) => (
              <span key={i} className="text-[#FDF8F3]/50 text-xs tracking-[0.25em]">
                {award}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <p className="text-[#FDF8F3]/30 text-sm">
            © 2024 LeadForge Agency. All rights reserved.
          </p>
          <div className="flex gap-10">
            <a href="#" className="text-[#FDF8F3]/30 text-sm hover:text-[#FDF8F3]/50 transition-colors">Privacy Policy</a>
            <a href="#" className="text-[#FDF8F3]/30 text-sm hover:text-[#FDF8F3]/50 transition-colors">Terms of Service</a>
          </div>
        </motion.div>

        {/* Back to Top */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="fixed bottom-10 right-10 w-16 h-16 bg-[#FDF8F3] text-[#151212] flex items-center justify-center hover:scale-110 hover:rotate-180 transition-all duration-500 shadow-xl"
        >
          ↑
        </motion.a>
      </div>
    </footer>
  );
}