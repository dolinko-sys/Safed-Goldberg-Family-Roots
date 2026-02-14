/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * SVG route map showing the journey path with animated drawing.
 */

import { useInView } from "@/hooks/useInView";
import { motion } from "framer-motion";

const stations = [
  { x: 520, y: 80, label: "שטפנשט", labelX: 530, labelY: 65 },
  { x: 490, y: 120, label: "יאש", labelX: 500, labelY: 108 },
  { x: 530, y: 200, label: "גלאץ", labelX: 545, labelY: 195 },
  { x: 560, y: 280, label: "הים השחור", labelX: 575, labelY: 275 },
  { x: 470, y: 350, label: "קונסטנטינופול", labelX: 380, labelY: 345 },
  { x: 350, y: 400, label: "הים התיכון", labelX: 270, labelY: 395 },
  { x: 580, y: 430, label: "עכו", labelX: 595, labelY: 425 },
  { x: 575, y: 460, label: "צפת ✡", labelX: 590, labelY: 460 },
];

const routePath =
  "M 520 80 C 510 100, 495 110, 490 120 C 485 140, 510 170, 530 200 C 545 230, 560 255, 560 280 C 555 310, 510 335, 470 350 C 430 365, 380 385, 350 400 C 400 415, 520 425, 580 430 C 582 440, 578 450, 575 460";

export function RouteSVG() {
  const { ref, isInView } = useInView(0.2);

  return (
    <div ref={ref} className="w-full overflow-hidden">
      <svg
        viewBox="0 0 700 520"
        className="w-full max-w-3xl mx-auto"
        style={{ filter: "sepia(10%)" }}
      >
        {/* Background regions */}
        <defs>
          <linearGradient id="seaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.75 0.06 230)" stopOpacity="0.15" />
            <stop offset="100%" stopColor="oklch(0.65 0.08 230)" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="landGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="oklch(0.88 0.04 75)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="oklch(0.82 0.05 70)" stopOpacity="0.5" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Simplified land masses */}
        {/* Balkans / Romania */}
        <path
          d="M 350 30 C 400 25, 550 40, 600 60 C 620 80, 630 120, 620 160 C 600 200, 570 230, 540 260 C 520 270, 500 275, 480 280 C 460 285, 430 290, 410 300 C 390 310, 380 320, 400 340 L 350 360 L 300 340 L 280 300 L 300 250 L 320 200 L 340 150 L 350 100 Z"
          fill="url(#landGrad)"
          stroke="oklch(0.7 0.06 70)"
          strokeWidth="1"
          opacity="0.6"
        />

        {/* Anatolia */}
        <path
          d="M 420 300 C 460 290, 520 285, 580 290 C 620 295, 660 310, 690 330 L 690 400 C 670 390, 640 385, 610 390 C 590 395, 570 400, 560 410 L 500 400 L 450 370 L 420 340 Z"
          fill="url(#landGrad)"
          stroke="oklch(0.7 0.06 70)"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Palestine coast */}
        <path
          d="M 590 400 C 600 420, 605 440, 610 470 C 612 490, 610 510, 605 520 L 620 520 L 625 470 L 620 420 L 610 400 Z"
          fill="url(#landGrad)"
          stroke="oklch(0.7 0.06 70)"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Sea areas */}
        <ellipse
          cx="570"
          cy="280"
          rx="60"
          ry="40"
          fill="url(#seaGrad)"
          opacity="0.3"
        />
        <text
          x="555"
          y="290"
          fill="oklch(0.5 0.06 230)"
          fontSize="10"
          fontFamily="'Playfair Display', serif"
          fontStyle="italic"
          opacity="0.6"
        >
          הים השחור
        </text>

        <ellipse
          cx="380"
          cy="420"
          rx="100"
          ry="50"
          fill="url(#seaGrad)"
          opacity="0.2"
        />
        <text
          x="340"
          y="445"
          fill="oklch(0.5 0.06 230)"
          fontSize="10"
          fontFamily="'Playfair Display', serif"
          fontStyle="italic"
          opacity="0.6"
        >
          הים התיכון
        </text>

        {/* Region labels */}
        <text
          x="460"
          y="55"
          fill="oklch(0.5 0.06 60)"
          fontSize="12"
          fontFamily="'Frank Ruhl Libre', serif"
          fontWeight="600"
          opacity="0.5"
        >
          מולדביה
        </text>

        <text
          x="580"
          y="360"
          fill="oklch(0.5 0.06 60)"
          fontSize="11"
          fontFamily="'Frank Ruhl Libre', serif"
          opacity="0.4"
        >
          אנטוליה
        </text>

        <text
          x="615"
          y="450"
          fill="oklch(0.5 0.06 60)"
          fontSize="10"
          fontFamily="'Frank Ruhl Libre', serif"
          opacity="0.4"
        >
          א"י
        </text>

        {/* Danube river hint */}
        <path
          d="M 350 160 C 380 170, 420 175, 460 180 C 490 185, 510 190, 530 200"
          fill="none"
          stroke="oklch(0.6 0.06 230)"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.4"
        />
        <text
          x="420"
          y="172"
          fill="oklch(0.5 0.06 230)"
          fontSize="8"
          fontFamily="'Playfair Display', serif"
          fontStyle="italic"
          opacity="0.5"
        >
          הדנובה
        </text>

        {/* Animated route path */}
        <motion.path
          d={routePath}
          fill="none"
          stroke="oklch(0.5 0.12 30)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 4"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          filter="url(#glow)"
        />

        {/* Route glow */}
        <motion.path
          d={routePath}
          fill="none"
          stroke="oklch(0.7 0.12 80)"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 3, ease: "easeInOut", delay: 0.2 }}
          opacity="0.5"
        />

        {/* Station dots and labels */}
        {stations.map((station, i) => (
          <motion.g
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }
            }
            transition={{
              duration: 0.4,
              delay: (i / stations.length) * 3 + 0.5,
            }}
          >
            {/* Outer glow */}
            <circle
              cx={station.x}
              cy={station.y}
              r={i === 0 || i === stations.length - 1 ? 8 : 5}
              fill={
                i === 0
                  ? "oklch(0.5 0.12 30)"
                  : i === stations.length - 1
                  ? "oklch(0.55 0.1 75)"
                  : "oklch(0.55 0.08 60)"
              }
              opacity="0.3"
            />
            {/* Inner dot */}
            <circle
              cx={station.x}
              cy={station.y}
              r={i === 0 || i === stations.length - 1 ? 5 : 3.5}
              fill={
                i === 0
                  ? "oklch(0.5 0.12 30)"
                  : i === stations.length - 1
                  ? "oklch(0.7 0.12 80)"
                  : "oklch(0.55 0.08 60)"
              }
              stroke="oklch(0.93 0.03 80)"
              strokeWidth="1.5"
            />
            {/* Label */}
            <text
              x={station.labelX}
              y={station.labelY}
              fill="oklch(0.3 0.05 55)"
              fontSize={i === 0 || i === stations.length - 1 ? "12" : "10"}
              fontFamily="'Frank Ruhl Libre', serif"
              fontWeight={i === 0 || i === stations.length - 1 ? "700" : "500"}
            >
              {station.label}
            </text>
          </motion.g>
        ))}

        {/* Compass rose hint */}
        <g transform="translate(60, 80)" opacity="0.3">
          <circle
            cx="0"
            cy="0"
            r="20"
            fill="none"
            stroke="oklch(0.6 0.06 70)"
            strokeWidth="0.5"
          />
          <line
            x1="0"
            y1="-18"
            x2="0"
            y2="18"
            stroke="oklch(0.6 0.06 70)"
            strokeWidth="0.5"
          />
          <line
            x1="-18"
            y1="0"
            x2="18"
            y2="0"
            stroke="oklch(0.6 0.06 70)"
            strokeWidth="0.5"
          />
          <text
            x="-3"
            y="-22"
            fill="oklch(0.5 0.06 60)"
            fontSize="8"
            fontFamily="'Playfair Display', serif"
          >
            N
          </text>
        </g>
      </svg>
    </div>
  );
}
