"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

import { SITE_LOGO_ALT, SITE_LOGO_SRC } from "@/constants/brand";

const navItems = [
  { label: "Services", href: "#services" },
  { label: "Pillars", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 z-50 w-full"
      >
        <div className="h-[5px] w-full bg-[#e24525]" />
        <div className="border-b border-white/10 bg-[#000100] shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            {/* Left: Logo */}
            <motion.a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex shrink-0 flex-col items-start leading-none px-4 sm:px-6"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src={SITE_LOGO_SRC}
                alt={SITE_LOGO_ALT}
                width={120}
                height={40}
                className="h-16 w-auto"
                priority
              />
              <span className="mt-1 w-full text-[10px] uppercase tracking-[0.12em] text-[#dfd3be] text-right">
                Built. Different.
              </span>
            </motion.a>

            {/* Center: Nav Links (Desktop) */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="relative px-4 py-2 text-sm  text-white/70 transition-colors duration-200 hover:text-white group"
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 bg-[#FF5733] transition-all duration-300 group-hover:w-3/4 rounded-full" />
                </motion.a>
              ))}
            </nav>

            {/* Right: CTA Button (Desktop) + Hamburger (Mobile) */}
            <div className="flex items-center gap-4">
              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="group hidden items-stretch border border-[#dfd3be] text-sm  text-white md:inline-flex"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="flex items-center px-6 py-2.5">Contact</span>
                <span className="flex items-center justify-center border-l border-[#dfd3be] px-4 py-2.5 text-[#e24826] transition-colors duration-200 group-hover:bg-[#e24826] group-hover:text-[#dfd3be]">
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </motion.a>

              {/* Hamburger Menu Button (Mobile) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg transition-colors hover:bg-white/10"
                aria-label="Toggle menu"
              >
                <div className="w-5 h-4 flex flex-col justify-between">
                  <motion.span
                    className="block h-0.5 w-full bg-white rounded-full origin-center"
                    animate={{
                      rotate: mobileMenuOpen ? 45 : 0,
                      y: mobileMenuOpen ? 7 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                  <motion.span
                    className="block h-0.5 w-full bg-white rounded-full"
                    animate={{
                      opacity: mobileMenuOpen ? 0 : 1,
                      scaleX: mobileMenuOpen ? 0 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                  <motion.span
                    className="block h-0.5 w-full bg-white rounded-full origin-center"
                    animate={{
                      rotate: mobileMenuOpen ? -45 : 0,
                      y: mobileMenuOpen ? -7 : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-[#000100]/98 backdrop-blur-xl md:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center justify-center h-full gap-6 px-6"
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="text-2xl  text-white/80 transition-colors hover:text-[#FF5733]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="group mt-4 inline-flex items-stretch border border-[#dfd3be] text-base text-white"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                <span className="flex items-center px-8 py-3">Contact</span>
                <span className="flex items-center justify-center border-l border-[#dfd3be] px-5 py-3 text-[#e24826] transition-colors duration-200 group-hover:bg-[#e24826] group-hover:text-[#dfd3be]">
                  <ArrowRightIcon className="h-5 w-5" />
                </span>
              </motion.a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
