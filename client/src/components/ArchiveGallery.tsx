/*
 * Design: Cartographic Antiquarian — "מגילת מסע"
 * Archive gallery displaying historical family documents.
 * Each document shown as an antique-framed card with caption and context.
 * Clicking opens a lightbox for full-size viewing.
 */

import { useInView } from "@/hooks/useInView";
import { X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useEffect } from "react";

interface ArchiveDocument {
  id: string;
  imageUrl: string;
  title: string;
  year: string;
  source: string;
  description: string;
  familyConnection: string;
}

const archiveDocuments: ArchiveDocument[] = [
  {
    id: "census-1855",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663262105215/ZjNrfhAHdiMLZDDn.jpg",
    title: "מפקד מונטיפיורי ~1855",
    year: "~1855",
    source: "ארכיון מונטיפיורי",
    description:
      "עמוד ממפקד מונטיפיורי של כולל ווהלין בצפת, בו ככל הנראה מופיעים יצחק ומרים — הוריה של שפרינצה. המפקד מתעד את תושבי הקהילה האשכנזית בצפת כולל מקום לידה, גיל, מועד הגעה ומספר ילדים.",
    familyConnection: "יצחק ומרים — הורי שפרינצה",
  },
  {
    id: "montefiore-1875-yoel",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663262105215/OcbqlysjbIEwlfpl.jpg",
    title: "מפקד מונטיפיורי 1875 — יואל גולדברג",
    year: "1875",
    source: "ארכיון מונטיפיורי",
    description:
      "עמוד 26 ממפקד כולל ווהלין בצפת. מתעד את משפחת יואל בן שלמה ואסתר, שהגיעו מבוטושאן. המפקד כולל פרטים על בני המשפחה, גילאיהם ומקום מוצאם.",
    familyConnection: "יואל בן שלמה ואסתר — משפחת גולדברג",
  },
  {
    id: "montefiore-1875-alter",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663262105215/IUQlkpUnazyLCpHh.jpg",
    title: "מפקד מונטיפיורי 1875 — אלטר וויק",
    year: "1875",
    source: "ארכיון מונטיפיורי",
    description:
      "עמוד 91 ממפקד כולל ווהלין בצפת. מתעד את משפחת אלטר וויק (ווביק) וחנה, ובנם יצחק משה. המשפחה הגיעה משטפנשט, מולדביה.",
    familyConnection: "אלטר, חנה ויצחק משה וויק — משפחת וויק",
  },
  {
    id: "montefiore-1875-shprintza",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663262105215/HcFXeAOTRXLhcHDd.jpg",
    title: "מפקד מונטיפיורי 1875 — שפרינצה היתומה",
    year: "1875",
    source: "ארכיון מונטיפיורי",
    description:
      'רשימת היתומות מכולל ווהלין בצפת. שפרינצה בת יצחק מופיעה ברשימה — עדות לכך שאביה יצחק נפטר לפני שנת 1875. המסמך דו-לשוני (עברית ואנגלית) ומתעד את היתומות של הקהילה.',
    familyConnection: "שפרינצה בת יצחק — יתומה, לימים אשת משה יצחק וויק",
  },
  {
    id: "nufus-1911",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663262105215/iVunFqYCgQBlhVeA.jpg",
    title: "ספר נפוס עות׳מאני 1911–1915",
    year: "1911–1915",
    source: "ספר נפוס, צפת אשכנזים",
    description:
      "עמוד 22 מספר הנפוס (מרשם אוכלוסין עות׳מאני) של האשכנזים בצפת. כולל רישומים ממוספרים של בני משפחת וויק וגולדברג, עם מספרי זיהוי, שמות ופרטים נוספים.",
    familyConnection: "בני משפחת וויק וגולדברג",
  },
  {
    id: "census-1931",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663262105215/QKExWPfwPPBvBrVK.jpg",
    title: "מפקד 1931 — משפחת גולדברג",
    year: "1931",
    source: "מפקד האוכלוסין המנדטורי",
    description:
      "עמוד 84 ממפקד 1931 בצפת. רישום מספר 527 מתעד את יהושע לייב גולדברג בן 60 ואשתו מרים בת 42 (לבית וויק), יחד עם צאצאיהם. מסמך מרכזי המאשר את איחוד שני הקווים המשפחתיים.",
    familyConnection: "יהושע לייב גולדברג ומרים לבית וויק וצאצאיהם",
  },
  {
    id: "voters-1932",
    imageUrl:
      "https://files.manuscdn.com/user_upload_by_module/session_file/310519663262105215/EWNpsZjcKCUmMgPk.jpg",
    title: "רשימת בוחרים 1932",
    year: "1932",
    source: "רשימת בוחרים, צפת",
    description:
      "עמוד 3 מרשימת הבוחרים בצפת, 1932. כולל רישומים של בני משפחת וואביק (וויק) עם שמות פרטיים ושם האב. מתעד את הדור הבא של המשפחה כאזרחים בוגרים בצפת תחת המנדט הבריטי.",
    familyConnection: "בני משפחת וויק — הדור הבא",
  },
];

function DocumentCard({
  doc,
  index,
  onOpen,
}: {
  doc: ArchiveDocument;
  index: number;
  onOpen: (doc: ArchiveDocument) => void;
}) {
  const { ref, isInView } = useInView(0.1);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
      onClick={() => onOpen(doc)}
    >
      <div className="parchment-bg ornate-border rounded-sm overflow-hidden transition-shadow duration-300 hover:shadow-lg hover:shadow-sepia/20">
        {/* Image container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-sepia/5">
          <img
            src={doc.imageUrl}
            alt={doc.title}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-300 flex items-center justify-center">
            <ZoomIn className="text-parchment opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
          </div>
          {/* Year badge */}
          <div className="absolute top-2 right-2 bg-ink/70 text-parchment text-xs px-2 py-1 rounded-sm backdrop-blur-sm">
            <span style={{ fontFamily: "'Playfair Display', serif" }}>
              {doc.year}
            </span>
          </div>
        </div>

        {/* Caption */}
        <div className="p-4">
          <h4
            className="text-sm font-bold text-ink mb-1"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            {doc.title}
          </h4>
          <p
            className="text-xs text-sepia mb-2"
            style={{ fontFamily: "'Crimson Text', serif" }}
          >
            {doc.source}
          </p>
          <p
            className="text-xs text-brick font-medium"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            {doc.familyConnection}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function Lightbox({
  doc,
  onClose,
}: {
  doc: ArchiveDocument;
  onClose: () => void;
}) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-ink/85 backdrop-blur-sm" />

      {/* Content */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative max-w-5xl w-full max-h-[90vh] flex flex-col bg-parchment rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 left-3 z-10 w-8 h-8 flex items-center justify-center bg-ink/60 hover:bg-ink/80 text-parchment rounded-full transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image */}
        <div className="flex-1 overflow-auto p-2 bg-sepia/5">
          <img
            src={doc.imageUrl}
            alt={doc.title}
            className="w-full h-auto"
          />
        </div>

        {/* Caption bar */}
        <div className="p-4 sm:p-5 border-t border-sepia/20 bg-parchment">
          <h3
            className="text-lg font-bold text-ink mb-1"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            {doc.title}
          </h3>
          <p
            className="text-sm text-sepia-dark mb-2 leading-relaxed"
            style={{ fontFamily: "'Crimson Text', serif" }}
          >
            {doc.description}
          </p>
          <p
            className="text-xs text-brick font-medium"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            קשר משפחתי: {doc.familyConnection}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ArchiveGallery() {
  const [selectedDoc, setSelectedDoc] = useState<ArchiveDocument | null>(null);

  const handleOpen = useCallback((doc: ArchiveDocument) => {
    setSelectedDoc(doc);
    document.body.style.overflow = "hidden";
  }, []);

  const handleClose = useCallback(() => {
    setSelectedDoc(null);
    document.body.style.overflow = "";
  }, []);

  return (
    <div>
      <p
        className="text-center text-sm text-muted-foreground mb-8"
        style={{ fontFamily: "'Crimson Text', serif" }}
      >
        לחצו על תעודה לצפייה מוגדלת ולקריאת הפירוט המלא
      </p>

      {/* Grid of documents */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {archiveDocuments.map((doc, index) => (
          <DocumentCard
            key={doc.id}
            doc={doc}
            index={index}
            onOpen={handleOpen}
          />
        ))}
      </div>

      {/* Timeline bar under the grid */}
      <div className="mt-10 parchment-bg ornate-border p-4 sm:p-5 rounded-sm">
        <div className="flex items-center justify-center gap-2 sm:gap-4 flex-wrap">
          {["~1855", "1875", "1911", "1931", "1932"].map((year, i) => (
            <div key={year} className="flex items-center gap-2 sm:gap-4">
              <span
                className="text-sm font-bold text-brick"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {year}
              </span>
              {i < 4 && (
                <div className="w-6 sm:w-10 h-px bg-sepia/30" />
              )}
            </div>
          ))}
        </div>
        <p
          className="text-center text-xs text-sepia mt-3"
          style={{ fontFamily: "'Crimson Text', serif" }}
        >
          שבעה מסמכים המשתרעים על פני כ-80 שנה — מתעדים את סיפור המשפחה מהעלייה
          ועד לדור הבא
        </p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedDoc && (
          <Lightbox doc={selectedDoc} onClose={handleClose} />
        )}
      </AnimatePresence>
    </div>
  );
}
