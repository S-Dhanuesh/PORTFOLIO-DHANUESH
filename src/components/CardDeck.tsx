import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, RotateCcw } from "lucide-react";

export interface DeckCardItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  points: string[];
  tags: string[];
}

interface CardDeckProps {
  items: DeckCardItem[];
}

export function CardDeck({ items }: CardDeckProps) {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % items.length);
  };

  const handleReset = () => {
    setIndex(0);
  };

  const ordered = [
    items[index % items.length],
    items[(index + 1) % items.length],
    items[(index + 2) % items.length],
  ].filter(Boolean);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 540,
          height: 360,
        }}
      >
        <AnimatePresence mode="popLayout">
          {ordered
            .slice()
            .reverse()
            .map((card, revIdx) => {
              const stackPos = ordered.length - 1 - revIdx;
              const isTop = stackPos === 0;
              return (
                <motion.div
                  key={card.id}
                  onClick={isTop ? handleNext : undefined}
                  initial={{ scale: 0.92, y: 24, opacity: 0 }}
                  animate={{
                    scale: 1 - stackPos * 0.04,
                    y: stackPos * 12,
                    rotate: stackPos === 0 ? 0 : stackPos % 2 === 1 ? -2 : 2,
                    opacity: 1 - stackPos * 0.15,
                    zIndex: 10 - stackPos,
                  }}
                  exit={{
                    x: 260,
                    rotate: 12,
                    opacity: 0,
                    transition: { duration: 0.3 },
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  whileHover={isTop ? { y: -4 } : undefined}
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: isTop ? "#ffffff" : "#eae0d0",
                    border: "2px solid #c8232c",
                    borderRadius: 24,
                    padding: 28,
                    cursor: isTop ? "pointer" : "default",
                    boxShadow: "0 18px 40px -12px rgba(200, 35, 44, 0.2)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 12,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.08em",
                          color: "#c8232c",
                        }}
                      >
                        {card.badge}
                      </span>
                      <span style={{ fontSize: 12, color: "#525866" }}>
                        {index + 1} / {items.length}
                      </span>
                    </div>

                    <h3 style={{ fontSize: 22, color: "#1e2430", marginBottom: 4 }}>
                      {card.title}
                    </h3>
                    <p style={{ fontSize: 14, color: "#525866", marginBottom: 14 }}>
                      {card.subtitle}
                    </p>

                    <ul
                      style={{
                        paddingLeft: 18,
                        fontSize: 14,
                        color: "#3b2820",
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                      }}
                    >
                      {card.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {card.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 12,
                          padding: "4px 10px",
                          borderRadius: 999,
                          background: "#f7f5f0",
                          border: "1px solid rgba(200, 35, 44, 0.25)",
                          color: "#1e2430",
                          fontWeight: 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <button type="button" onClick={handleReset} className="btn btn-outline">
          <RotateCcw size={16} /> Reset
        </button>
        <button type="button" onClick={handleNext} className="btn btn-primary">
          <Check size={16} /> Next Match Card <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
