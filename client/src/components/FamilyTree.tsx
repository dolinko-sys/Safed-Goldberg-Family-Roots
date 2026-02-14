/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * Visual family tree showing three family lines converging in Safed.
 * Styled as an antique genealogical chart with parchment cards and connecting lines.
 *
 * Family structure:
 *
 * LINE 1 (Wik/וויק — from Stefanesti):
 *   Alter (b.~1830, Stefanesti) + Chana → arrived Safed 1867
 *     └─ Moshe Yitzchak Wik (b.1861, Stefanesti)
 *
 * LINE 2 (from Iasi):
 *   Yitzchak (b.~1836, Iasi) + Miriam (b.~1838) → arrived Safed ~1843
 *     └─ Shprintze (b.1861, Safed)
 *
 * MARRIAGE: Moshe Yitzchak Wik + Shprintze
 *     └─ Miriam (b.~1894)
 *
 * LINE 3 (Goldberg — from Botosani):
 *   Shlomo (b.~1805)
 *     └─ Yoel (b.~1853, Botosani?) + Esther → arrived Safed ~1871
 *       └─ Yehoshua Leib Goldberg (b. Safed)
 *
 * MARRIAGE: Yehoshua Leib Goldberg + Miriam Wik
 */

import { useInView } from "@/hooks/useInView";
import { motion } from "framer-motion";

interface FamilyMember {
  name: string;
  birthYear?: string;
  birthPlace?: string;
  deathYear?: string;
  notes?: string;
  aliyahYear?: string;
  origin?: string;
}

interface FamilyCouple {
  husband: FamilyMember;
  wife: FamilyMember;
  aliyahYear?: string;
  origin?: string;
  children?: string[];
}

function PersonCard({
  person,
  variant = "normal",
  delay = 0,
}: {
  person: FamilyMember;
  variant?: "normal" | "highlight" | "ancestor";
  delay?: number;
}) {
  const { ref, isInView } = useInView(0.1);

  const variantStyles = {
    normal: "bg-parchment-light border-sepia/30",
    highlight: "bg-gold/5 border-gold/50 shadow-md",
    ancestor: "bg-sepia/5 border-sepia/25",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className={`border rounded-sm p-3 sm:p-4 text-center ${variantStyles[variant]}`}
    >
      <p
        className="text-base sm:text-lg font-bold text-ink"
        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
      >
        {person.name}
      </p>
      {person.birthYear && (
        <p
          className="text-xs sm:text-sm text-sepia mt-1"
          style={{ fontFamily: "'Crimson Text', serif" }}
        >
          {person.birthPlace
            ? `נולד/ה ~${person.birthYear}, ${person.birthPlace}`
            : `נולד/ה ~${person.birthYear}`}
        </p>
      )}
      {person.notes && (
        <p
          className="text-xs text-muted-foreground mt-1 italic"
          style={{ fontFamily: "'Crimson Text', serif" }}
        >
          {person.notes}
        </p>
      )}
    </motion.div>
  );
}

function CoupleCard({
  couple,
  delay = 0,
  variant = "normal",
}: {
  couple: FamilyCouple;
  delay?: number;
  variant?: "normal" | "highlight" | "ancestor";
}) {
  const { ref, isInView } = useInView(0.1);

  const borderColor =
    variant === "highlight"
      ? "border-gold/50"
      : variant === "ancestor"
        ? "border-sepia/25"
        : "border-sepia/30";

  const bgColor =
    variant === "highlight"
      ? "bg-gold/5"
      : variant === "ancestor"
        ? "bg-sepia/5"
        : "bg-parchment-light";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className={`border rounded-sm p-3 sm:p-4 text-center ${borderColor} ${bgColor}`}
    >
      <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
        <div>
          <p
            className="text-base sm:text-lg font-bold text-ink"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            {couple.husband.name}
          </p>
          {couple.husband.birthYear && (
            <p
              className="text-xs text-sepia"
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              {couple.husband.birthPlace
                ? `~${couple.husband.birthYear}, ${couple.husband.birthPlace}`
                : `~${couple.husband.birthYear}`}
            </p>
          )}
        </div>
        <span
          className="text-gold text-lg"
          style={{ fontFamily: "serif" }}
        >
          ∞
        </span>
        <div>
          <p
            className="text-base sm:text-lg font-bold text-ink"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            {couple.wife.name}
          </p>
          {couple.wife.birthYear && (
            <p
              className="text-xs text-sepia"
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              {couple.wife.birthPlace
                ? `~${couple.wife.birthYear}, ${couple.wife.birthPlace}`
                : `~${couple.wife.birthYear}`}
            </p>
          )}
        </div>
      </div>
      {couple.aliyahYear && (
        <div className="mt-2 flex items-center justify-center gap-1">
          <span className="text-xs text-brick" style={{ fontFamily: "'Crimson Text', serif" }}>
            ✦ עלו לצפת {couple.aliyahYear}
            {couple.origin ? ` מ${couple.origin}` : ""}
          </span>
        </div>
      )}
    </motion.div>
  );
}

function ConnectorLine({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center py-1">
      <div className="w-px h-6 bg-sepia/30" />
      {label && (
        <span
          className="text-[10px] text-sepia/60 my-0.5"
          style={{ fontFamily: "'Crimson Text', serif" }}
        >
          {label}
        </span>
      )}
      <div className="w-px h-6 bg-sepia/30" />
      <div className="w-0 h-0 border-l-[4px] border-r-[4px] border-t-[5px] border-l-transparent border-r-transparent border-t-sepia/30" />
    </div>
  );
}

function MarriageConnector() {
  return (
    <div className="flex items-center justify-center py-3">
      <div className="flex-1 h-px bg-sepia/20" />
      <div className="px-3">
        <span className="text-gold text-sm" style={{ fontFamily: "serif" }}>
          נישואין
        </span>
      </div>
      <div className="flex-1 h-px bg-sepia/20" />
    </div>
  );
}

function FamilyBranch({
  title,
  origin,
  children,
  delay = 0,
}: {
  title: string;
  origin: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const { ref, isInView } = useInView(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center"
    >
      <div className="mb-3 text-center">
        <p
          className="text-sm font-semibold text-brick"
          style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
        >
          {title}
        </p>
        <p
          className="text-xs text-sepia/70"
          style={{ fontFamily: "'Crimson Text', serif" }}
        >
          {origin}
        </p>
      </div>
      {children}
    </motion.div>
  );
}

export function FamilyTree() {
  return (
    <div className="space-y-12">
      {/* Generation 1: Three family lines */}
      <div>
        <p
          className="text-center text-sm text-muted-foreground mb-6"
          style={{ fontFamily: "'Crimson Text', serif" }}
        >
          הדור המייסד — שלושה קווים משפחתיים שהתאחדו בצפת
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {/* Branch 1: Alter & Chana — Stefanesti */}
          <FamilyBranch title="משפחת אלטר וחנה" origin="משטפנשט, מולדביה · לימים וויק" delay={0}>
            <CoupleCard
              variant="ancestor"
              couple={{
                husband: {
                  name: "אלטר",
                  birthYear: "1830",
                  birthPlace: "שטפנשט",
                },
                wife: {
                  name: "חנה",
                },
                aliyahYear: "~1867",
                origin: "שטפנשט",
              }}
              delay={0.1}
            />
            <ConnectorLine />
            <PersonCard
              person={{
                name: "משה יצחק וויק",
                birthYear: "1861",
                birthPlace: "שטפנשט",
              }}
              variant="highlight"
              delay={0.2}
            />
          </FamilyBranch>

          {/* Branch 2: Yitzchak & Miriam — Iasi */}
          <FamilyBranch title="משפחת יצחק ומרים" origin="מיאש, מולדביה" delay={0.15}>
            <CoupleCard
              variant="ancestor"
              couple={{
                husband: {
                  name: "יצחק",
                  birthYear: "1836",
                  birthPlace: "יאש",
                },
                wife: {
                  name: "מרים",
                  birthYear: "1838",
                },
                aliyahYear: "~1843",
                origin: "יאש",
              }}
              delay={0.25}
            />
            <ConnectorLine />
            <PersonCard
              person={{
                name: "שפרינצה",
                birthYear: "1861",
                birthPlace: "צפת",
              }}
              variant="highlight"
              delay={0.35}
            />
          </FamilyBranch>

          {/* Branch 3: Shlomo → Yoel — Botosani */}
          <FamilyBranch title="משפחת יואל ואסתר" origin="מבוטושאן, מולדביה · לימים גולדברג" delay={0.3}>
            <PersonCard
              person={{
                name: "שלמה",
                birthYear: "1805",
                notes: "הדור הקודם",
              }}
              variant="ancestor"
              delay={0.35}
            />
            <ConnectorLine />
            <CoupleCard
              variant="ancestor"
              couple={{
                husband: {
                  name: "יואל",
                  birthYear: "1853",
                  birthPlace: "בוטושאן?",
                },
                wife: {
                  name: "אסתר",
                },
                aliyahYear: "~1871",
                origin: "בוטושאן",
              }}
              delay={0.4}
            />
            <ConnectorLine />
            <PersonCard
              person={{
                name: "יהושע לייב גולדברג",
                birthPlace: "צפת",
              }}
              variant="highlight"
              delay={0.5}
            />
          </FamilyBranch>
        </div>
      </div>

      {/* Marriage line: Moshe Yitzchak Wik + Shprintze */}
      <div>
        <MarriageConnector />
        <div className="max-w-md mx-auto">
          <CoupleCard
            variant="highlight"
            couple={{
              husband: {
                name: "משה יצחק וויק",
                birthYear: "1861",
                birthPlace: "שטפנשט",
              },
              wife: {
                name: "שפרינצה",
                birthYear: "1861",
                birthPlace: "צפת",
              },
            }}
            delay={0.1}
          />
          <ConnectorLine label="בין ילדיהם" />
          <PersonCard
            person={{
              name: "מרים וויק",
              birthYear: "1894",
              birthPlace: "צפת",
            }}
            variant="highlight"
            delay={0.2}
          />
        </div>
      </div>

      {/* Final marriage: Yehoshua Leib Goldberg + Miriam Wik */}
      <div>
        <MarriageConnector />
        <div className="max-w-lg mx-auto">
          <CoupleCard
            variant="highlight"
            couple={{
              husband: {
                name: "יהושע לייב גולדברג",
                birthPlace: "צפת",
                notes: "הפרש של כ-18 שנה",
              },
              wife: {
                name: "מרים וויק",
                birthYear: "1894",
                birthPlace: "צפת",
              },
            }}
            delay={0.1}
          />
          <div className="mt-4 text-center">
            <p
              className="text-sm text-sepia-dark italic"
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              שלושה קווים משפחתיים — משטפנשט, מיאש ומבוטושאן —
              <br />
              שהתאחדו בצפת לאחר עלייה של שלושה דורות
            </p>
            <p
              className="text-xs text-muted-foreground mt-3 max-w-md mx-auto"
              style={{ fontFamily: "'Crimson Text', serif" }}
            >
              שמות המשפחה וויק וגולדברג התגבשו רק בדורות מאוחרים יותר. במפקדי מונטיפיורי מהמאה ה-19 היהודים האשכנזים בצפת נרשמו לרוב ללא שם משפחה קבוע. שמות משפחה התגבשו בהדרגה בתקופה העות׳מאנית המאוחרת ובתקופת המנדט הבריטי.
            </p>
          </div>
        </div>
      </div>

      {/* Migration summary */}
      <div className="parchment-bg ornate-border p-5 sm:p-6 rounded-sm max-w-2xl mx-auto">
        <h4
          className="text-lg font-bold text-ink mb-3 text-center"
          style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
        >
          גלי העלייה של המשפחה
        </h4>
        <div className="space-y-3">
          {[
            {
              year: "~1843",
              family: "משפחת יצחק ומרים",
              from: "יאש",
              detail: "יצחק ומרים — ככל הנראה בעקבות רעידת האדמה של 1837 והצורך באיכלוס מחדש של צפת",
            },
            {
              year: "~1867",
              family: "משפחת אלטר וחנה",
              from: "שטפנשט",
              detail: "אלטר וחנה עם ילדיהם, כולל משה יצחק בן ה-6 — בתקופת פריחת שושלת שטפנשט",
            },
            {
              year: "~1871",
              family: "משפחת יואל ואסתר",
              from: "בוטושאן",
              detail: "יואל ואסתר — בתקופת הגבלות מתגברות על יהודים ברומניה",
            },
          ].map((wave, i) => (
            <div key={i} className="flex items-start gap-3">
              <span
                className="flex-shrink-0 text-sm font-bold text-brick w-12 text-left"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {wave.year}
              </span>
              <div className="flex-1">
                <p
                  className="text-sm font-semibold text-ink"
                  style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                >
                  {wave.family}
                  <span className="font-normal text-sepia"> — מ{wave.from}</span>
                </p>
                <p
                  className="text-xs text-sepia-dark mt-0.5"
                  style={{ fontFamily: "'Crimson Text', serif" }}
                >
                  {wave.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
