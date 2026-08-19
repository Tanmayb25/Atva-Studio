"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-32">
      {/* Subtle background texture */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-[#e24826]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-16 md:flex-row md:items-center md:gap-20">
        {/* Left: title, body, separator, caption */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#c7f003] uppercase">
            Who We Are
          </p>
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-white md:text-5xl">
            YES, WE DO{" "}
            
          </h2>
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-white md:text-5xl">
            ALL FOUR.
            
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed md:text-base">
            <span>
              But that’s not the interesting part. The interesting part is what happens when 
            </span>
            <span className="text-[#c7f003]">
              {" "}they actually talk to each other.
            </span>
          </div>

          {/* Separation line */}
          <div className="my-8 h-px w-full bg-[#dfd3be]/50" />

          <p className="text-sm leading-relaxed text-white md:text-base">
            We build it, <span className="text-[#c7f003]">we run it</span>,{" "}
            you own it. Beautiful by design, built to convert —{" "}
            <span className="text-[#c7f003]">impossible to ignore</span>.
          </p>
        </motion.div>

        {/* Right: tilted, bordered image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex w-full justify-center md:w-1/2"
        >
          <div className="w-full max-w-md -rotate-3 overflow-hidden rounded-2xl border-2 border-[#c7f003] shadow-2xl shadow-black/40 transition-transform duration-500 hover:rotate-0">
            <Image
              src="/services_desktop.png"
              alt="atva services overview"
              width={6000}
              height={3375}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
