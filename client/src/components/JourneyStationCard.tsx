/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * Each station card with ornate border, sepia image, and detailed description.
 * Alternating layout: image left/right on desktop.
 */

import { useInView } from "@/hooks/useInView";
import type { JourneyStation } from "@/lib/data";
import { motion } from "framer-motion";

interface Props {
  station: JourneyStation;
  index: number;
}

export function JourneyStationCard({ station, index }: Props) {
  const { ref, isInView } = useInView(0.15);
  const isEven = index % 2 === 0;

  const typeColors: Record<string, string> = {
    origin: "bg-brick/10 border-brick/40",
    transit: "bg-sepia/10 border-sepia/40",
    sea: "bg-sea/10 border-sea/40",
    destination: "bg-gold-dark/10 border-gold-dark/40",
  };

  const typeBadgeColors: Record<string, string> = {
    origin: "bg-brick/20 text-brick",
    transit: "bg-sepia/20 text-sepia-dark",
    sea: "bg-sea/20 text-sea",
    destination: "bg-gold-dark/20 text-gold-dark",
  };

  const typeLabels: Record<string, string> = {
    origin: "נקודת מוצא",
    transit: "תחנת מעבר",
    sea: "מסע ימי",
    destination: "יעד סופי",
  };

  return (
    <div ref={ref} className="relative">
      {/* Timeline dot */}
      <div className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 z-10">
        <div
          className={`w-5 h-5 rounded-full border-3 border-gold bg-parchment shadow-lg ${
            station.type === "destination" ? "pulse-gold" : ""
          }`}
        />
      </div>

      {/* Mobile timeline dot */}
      <div className="md:hidden absolute right-8 top-0 z-10">
        <div className="w-4 h-4 rounded-full border-2 border-gold bg-parchment shadow-md" />
      </div>

      <motion.div
        initial={{ opacity: 0, x: isEven ? 40 : -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`md:grid md:grid-cols-2 md:gap-12 items-center ${
          isEven ? "" : "md:direction-ltr"
        }`}
      >
        {/* Image side */}
        <div
          className={`${isEven ? "md:order-1" : "md:order-2"} mb-6 md:mb-0`}
        >
          <div className="ornate-border overflow-hidden">
            <div className="relative">
              <img
                src={station.image}
                alt={station.nameHe}
                className="w-full h-56 sm:h-72 object-cover"
                style={{ filter: "sepia(15%) contrast(1.05)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="absolute bottom-3 right-3">
                <span className="text-3xl">{station.icon}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content side */}
        <div
          className={`${
            isEven ? "md:order-2 md:pr-8" : "md:order-1 md:pl-8"
          } pr-12 md:pr-0`}
        >
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`text-xs px-3 py-1 rounded-sm ${typeBadgeColors[station.type]}`}
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              {typeLabels[station.type]}
            </span>
            <span
              className="text-xs text-muted-foreground"
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              {station.year}
            </span>
          </div>

          <h3
            className="text-2xl sm:text-3xl font-bold text-ink mb-1"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            {station.nameHe}
          </h3>
          <p
            className="text-sm text-sepia mb-4 italic"
            style={{ fontFamily: "'Crimson Text', serif" }}
          >
            {station.nameEn}
          </p>

          <p
            className="text-base leading-relaxed text-sepia-dark mb-5"
            style={{ fontFamily: "'Frank Ruhl Libre', serif", fontWeight: 400 }}
          >
            {station.description}
          </p>

          <div
            className={`p-4 rounded-sm ${typeColors[station.type]} border`}
          >
            <ul className="space-y-2">
              {station.details.map((detail, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-sepia-dark"
                  style={{ fontFamily: "'Crimson Text', serif" }}
                >
                  <span className="text-gold mt-0.5 flex-shrink-0">◆</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
