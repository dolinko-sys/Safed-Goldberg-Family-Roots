/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * Horizontal/vertical timeline of key historical events.
 */

import { useInView } from "@/hooks/useInView";
import { timelineEvents } from "@/lib/data";
import { motion } from "framer-motion";

export function Timeline() {
  const { ref, isInView } = useInView(0.1);

  return (
    <div ref={ref} className="relative">
      {/* Vertical line */}
      <div className="absolute right-6 sm:right-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold via-sepia to-gold" />

      <div className="space-y-6">
        {timelineEvents.map((event, index) => {
          const isHighlight = event.event.includes("משפחתך");
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-4 pr-12 sm:pr-16 relative"
            >
              {/* Dot on timeline */}
              <div
                className={`absolute right-[18px] sm:right-[26px] top-1.5 w-3 h-3 rounded-full border-2 ${
                  isHighlight
                    ? "bg-brick border-brick pulse-gold"
                    : "bg-parchment border-gold"
                }`}
              />

              {/* Year badge */}
              <div
                className={`flex-shrink-0 w-16 text-left ${
                  isHighlight ? "text-brick font-bold" : "text-gold-dark"
                }`}
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "0.9rem",
                }}
              >
                {event.year}
              </div>

              {/* Event description */}
              <div
                className={`flex-1 text-sm sm:text-base ${
                  isHighlight
                    ? "text-ink font-semibold bg-brick/5 p-3 rounded-sm border border-brick/20 -mr-2"
                    : "text-sepia-dark"
                }`}
                style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
              >
                {event.event}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
