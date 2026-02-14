/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * Main page composing all sections: Hero, Route Map, Journey Stations, Context, Timeline.
 * Parchment background, sepia tones, serif typography throughout.
 */

import { ContextSection } from "@/components/ContextSection";
import { HeroSection } from "@/components/HeroSection";
import { JourneyStationCard } from "@/components/JourneyStationCard";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { FamilyTree } from "@/components/FamilyTree";
import { OrnamentalDivider } from "@/components/OrnamentalDivider";
import { Timeline } from "@/components/Timeline";
import { useInView } from "@/hooks/useInView";
import { historicalContextSections, journeyStations } from "@/lib/data";
import { motion } from "framer-motion";

function SectionTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) {
  const { ref, isInView } = useInView(0.2);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h2
        className="text-3xl sm:text-4xl font-bold text-ink"
        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
      >
        {children}
      </h2>
      {subtitle && (
        <p
          className="text-base text-sepia mt-3 max-w-xl mx-auto"
          style={{ fontFamily: "'Crimson Text', serif" }}
        >
          {subtitle}
        </p>
      )}
      <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-5" />
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <HeroSection />

      {/* Introduction */}
      <section className="py-16 sm:py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-lg sm:text-xl leading-[2] text-sepia-dark"
            style={{ fontFamily: "'Frank Ruhl Libre', serif", fontWeight: 400 }}
          >
            באמצע המאה ה-19, משפחות יהודיות ממולדביה — מערי בוטושאן, שטפנשט
            ויאש — יצאו למסע ארוך ומפרך אל ארץ ישראל. הם נסעו ביבשה עד לנמל
            גלאץ על הדנובה, הפליגו דרך הים השחור לקונסטנטינופול, המשיכו בים
            התיכון עד לנמל עכו, ומשם עלו ברגל אל עיר הקודש צפת. שם הצטרפו
            לכולל ווהלין-מולדביה, שדאג לקליטתם ולפרנסתם.
          </motion.p>
        </div>
      </section>

      <OrnamentalDivider symbol="❦" />

      {/* Journey Stations */}
      <section className="py-12 sm:py-20 px-4">
        <SectionTitle subtitle="כל תחנה במסע הארוך ממולדביה לצפת">
          תחנות המסע
        </SectionTitle>
        <div className="max-w-5xl mx-auto timeline-line">
          <div className="space-y-16 sm:space-y-24">
            {journeyStations.map((station, index) => (
              <JourneyStationCard
                key={station.id}
                station={station}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <OrnamentalDivider symbol="✦" />

      {/* Family Tree */}
      <section className="py-12 sm:py-20 px-4">
        <SectionTitle subtitle="שלושה קווים משפחתיים ממולדביה שהתאחדו בצפת">
          העץ המשפחתי
        </SectionTitle>
        <div className="max-w-5xl mx-auto">
          <FamilyTree />
        </div>
      </section>

      <OrnamentalDivider symbol="✦" />

      {/* Archive Gallery */}
      <section className="py-12 sm:py-20 px-4">
        <SectionTitle subtitle="תעודות ומסמכים מקוריים המתעדים את סיפור המשפחה">
          הארכיון המשפחתי
        </SectionTitle>
        <div className="max-w-5xl mx-auto">
          <ArchiveGallery />
        </div>
      </section>

      <OrnamentalDivider symbol="❦" />

      {/* Historical Context */}
      <section className="py-12 sm:py-20 px-4">
        <SectionTitle subtitle="ההקשר ההיסטורי שבו התרחשה העלייה">
          הקונטקסט ההיסטורי
        </SectionTitle>
        <div className="max-w-4xl mx-auto grid gap-8 sm:grid-cols-2">
          {historicalContextSections.map((section, index) => (
            <ContextSection key={index} section={section} index={index} />
          ))}
        </div>
      </section>

      <OrnamentalDivider symbol="❦" />

      {/* Timeline */}
      <section className="py-12 sm:py-20 px-4">
        <SectionTitle subtitle="אירועים מרכזיים שעיצבו את גל העלייה">
          ציר זמן
        </SectionTitle>
        <div className="max-w-2xl mx-auto parchment-bg ornate-border p-6 sm:p-8 rounded-sm">
          <Timeline />
        </div>
      </section>

      <OrnamentalDivider symbol="✦" />

      {/* Summary / Colophon */}
      <section className="py-16 sm:py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p
              className="text-lg sm:text-xl leading-[2] text-sepia-dark mb-8"
              style={{
                fontFamily: "'Frank Ruhl Libre', serif",
                fontWeight: 400,
              }}
            >
              המסע ממולדביה לצפת היה מסע של אמונה, תקווה ומסירות נפש. משפחות
              שלמות עזבו את כל מה שהכירו — את העיירה, את הקהילה, את השפה — ויצאו
              למסע של אלפי קילומטרים אל ארץ שרובם לא ראו מעולם. הם הגיעו לצפת
              שעדיין התאוששה מרעידת האדמה של 1837, והצטרפו לקהילה שנבנתה מחדש
              מתוך חזון של חיים בארץ הקודש.
            </p>
            <div className="w-16 h-px bg-gold mx-auto mb-6" />
            <p
              className="text-sm text-muted-foreground"
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              מסמך זה נוצר על בסיס מחקר היסטורי ממקורות מגוונים, כולל מפקד
              מונטיפיורי (1839), ארכיוני כוללות, ומחקרים אקדמיים.
              <br />
              המידע המוצג הוא משוער ומבוסס על דפוסים היסטוריים כלליים.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border/50">
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs text-muted-foreground"
            style={{ fontFamily: "'Crimson Text', serif" }}
          >
            מסלול העלייה ממולדביה לצפת · אמצע המאה ה-19 · כולל ווהלין-מולדביה
          </p>
        </div>
      </footer>
    </div>
  );
}
