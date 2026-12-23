"use client";

import { motion } from "framer-motion";

import { COLUMNS, CURTAIN_EASE } from "@/components/site/motion";

const LAG = 0.13;

/**
 * Four columns that rise to cover the screen and drop to clear it. An orange set runs just ahead
 * of the black one, so every page change flashes the brand color. Follows the parent's
 * "open" and "closed" variants.
 */
export default function Curtain() {
  return ["#e24826", "#000100"].map((color, layer) => (
    <div key={color} aria-hidden className="absolute inset-0 flex">
      {COLUMNS.map((column) => {
        const timing = (order: number) => ({
          duration: 0.75,
          ease: CURTAIN_EASE,
          delay: column * 0.07 + order * LAG,
        });
        return (
          <motion.div
            key={column}
            className="-mr-px h-full flex-1 origin-bottom"
            style={{ backgroundColor: color }}
            variants={{
              open: { scaleY: 1, transition: timing(layer) },
              closed: { scaleY: 0, transition: timing(1 - layer) },
            }}
          />
        );
      })}
    </div>
  ));
}
