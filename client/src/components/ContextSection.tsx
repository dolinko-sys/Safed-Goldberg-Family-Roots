/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * Historical context sections with parchment cards and ornate styling.
 */

import { useInView } from "@/hooks/useInView";
import type { HistoricalContext } from "@/lib/data";
import { motion } from "framer-motion";

interface Props {
  section: HistoricalContext;
  index: number;
}

export function ContextSection({ section, index }: Props) {
  const { ref, isInView } = useInView(0.15);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="parchment-bg ornate-border p-6 sm:p-8 rounded-sm"
    >
      <h3
        className="text-xl sm:text-2xl font-bold text-ink mb-4"
        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
      >
        {section.title}
      </h3>
      <p
        className="text-base leading-[1.9] text-sepia-dark"
        style={{ fontFamily: "'Frank Ruhl Libre', serif", fontWeight: 400 }}
      >
        {section.content}
      </p>
    </motion.div>
  );
}
