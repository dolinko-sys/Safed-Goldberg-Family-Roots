/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * Hero section with antique map background, sepia tones, serif typography.
 * Light text over dark image overlay.
 */

import { IMAGES } from "@/lib/images";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroMap}
          alt="מפה עתיקה של מזרח הים התיכון ומולדביה"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <p
            className="text-amber-200/80 text-sm tracking-[0.3em] uppercase mb-6"
            style={{ fontFamily: "'Crimson Text', serif" }}
          >
            מולדביה · הים השחור · קונסטנטינופול · ארץ ישראל
          </p>

          <h1
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-amber-50 mb-6 leading-tight"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            מסלול העלייה
            <br />
            <span className="text-amber-300/90">ממולדביה לצפת</span>
          </h1>

          <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent mx-auto my-8" />

          <p
            className="text-lg sm:text-xl text-amber-100/80 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Crimson Text', serif" }}
          >
            מסע של אלפי קילומטרים, מהעיירות היהודיות במולדביה{" "}
            <br className="hidden sm:block" />
            דרך נהר הדנובה והים התיכון — אל עיר הקודש צפת
          </p>

          <p
            className="text-base text-amber-200/60 mt-4"
            style={{ fontFamily: "'Crimson Text', serif" }}
          >
            אמצע המאה ה-19 · כולל ווהלין-מולדביה
          </p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-amber-300/50 text-xs tracking-widest">
              גלול למטה
            </span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="text-amber-300/50"
            >
              <path
                d="M10 4v12m0 0l-4-4m4 4l4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative corners */}
      <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-amber-400/20" />
      <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-amber-400/20" />
      <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-amber-400/20" />
      <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-amber-400/20" />
    </section>
  );
}
