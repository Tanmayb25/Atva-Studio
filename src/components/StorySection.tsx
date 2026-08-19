"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type StorySectionProps = {
  children: React.ReactNode;
  className?: string;
};

export default function StorySection({ children, className }: StorySectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.985, 1.005]);
  // Fade in as the block enters; stay visible through exit so content never “blinks out” mid-scroll
  const opacity = useTransform(scrollYProgress, [0, 0.14, 1], [0, 1, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                opacity,
                y,
                scale,
              }
        }
        className="relative z-10"
      >
        {children}
      </motion.div>
    </div>
  );
}
