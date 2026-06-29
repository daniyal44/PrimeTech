import React from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Github, Linkedin, Instagram, Twitter } from "lucide-react";
import { FadeIn } from "./FadeIn";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] text-[#D7E2EA] px-6 md:px-10 py-20 border-t border-[#D7E2EA]/10 relative z-10"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Call to Action */}
        <FadeIn delay={0.1} y={30} className="text-center w-full">
          <span className="text-[#D7E2EA] opacity-60 uppercase text-sm sm:text-base tracking-widest font-light select-none">
            Have a project in mind?
          </span>
          <h2 className="hero-heading font-black uppercase text-[clamp(2.5rem,9vw,100px)] leading-none mt-4 mb-8 select-none">
            Let&apos;s Work Together
          </h2>
        </FadeIn>

        {/* Email Pill Button */}
        <FadeIn delay={0.25} y={30}>
          <motion.a
            href="mailto:info@digitaldive.net"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest text-sm sm:text-lg px-8 py-4 sm:px-12 sm:py-5 rounded-full transition-colors duration-200"
          >
            <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            info@digitaldive.net
            <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.a>
        </FadeIn>

        {/* Social Links and Copyright */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 border-t border-[#D7E2EA]/10 mt-20 pt-8">
          {/* Social Icons */}
          <FadeIn delay={0.35} y={20} className="flex gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/20 rounded-full hover:text-white transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/20 rounded-full hover:text-white transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/20 rounded-full hover:text-white transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[#D7E2EA]/5 hover:bg-[#D7E2EA]/10 border border-[#D7E2EA]/20 rounded-full hover:text-white transition-colors duration-200"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </FadeIn>

          {/* Copyright */}
          <FadeIn delay={0.4} y={20} className="text-center md:text-left">
            <p className="text-xs sm:text-sm uppercase tracking-wider opacity-40 select-none">
              &copy; {new Date().getFullYear()} PRIME TECH. All rights reserved.
            </p>
          </FadeIn>

          {/* Back to Top */}
          <FadeIn delay={0.45} y={20}>
            <button
              onClick={scrollToTop}
              className="text-xs sm:text-sm uppercase tracking-widest font-medium border-b border-transparent hover:border-[#D7E2EA] pb-1 transition-all duration-200"
            >
              Back to Top &uarr;
            </button>
          </FadeIn>
        </div>
      </div>
    </footer>
  );
};
