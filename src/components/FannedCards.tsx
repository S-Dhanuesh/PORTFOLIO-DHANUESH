import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";

export interface FannedCardItem {
  id: string;
  rank: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  context: string;
  highlights: string[];
  outcome: string;
  expr?: "excited" | "curious" | "happy" | "neutral";
}

interface FannedCardsProps {
  items: FannedCardItem[];
}

export function FannedCards({ items }: FannedCardsProps) {
  const [activeIdx, setActiveIdx] = useState<number>(Math.floor(items.length / 2));
  const [modalIdx, setModalIdx] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (modalIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalIdx(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalIdx]);

  const selected = modalIdx !== null ? items[modalIdx] : null;

  return (
    <>
      {isMobile ? (
        <div style={{ padding: "16px 0 8px" }}>
          {/* Mobile Segmented Pill Switcher */}
          <div
            style={{
              display: "flex",
              gap: 8,
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 18,
            }}
          >
            {items.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    border: `1.5px solid ${isActive ? "#c8232c" : "var(--border)"}`,
                    background: isActive ? "#c8232c" : "var(--surface)",
                    color: isActive ? "#f7f5f0" : "var(--ink)",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  {item.rank} ♥ {item.title.split(" ")[0]}
                </button>
              );
            })}
          </div>

          {/* Single Centered Active Card */}
          <AnimatePresence mode="wait">
            {items[activeIdx] && (
              <motion.article
                key={items[activeIdx].id}
                onClick={() => setModalIdx(activeIdx)}
                initial={{ opacity: 0, y: 12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.22 }}
                style={{
                  width: "100%",
                  background: "var(--surface-elevated)",
                  color: "var(--ink)",
                  border: "2px solid #c8232c",
                  borderRadius: 20,
                  padding: 22,
                  cursor: "pointer",
                  boxShadow: "0 18px 36px -12px rgba(200, 35, 44, 0.22)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: "#c8232c" }}>
                    {items[activeIdx].rank} ♥
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "var(--ink-muted)",
                    }}
                  >
                    {items[activeIdx].badge}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: 20, color: "var(--ink)", marginBottom: 6 }}>
                    {items[activeIdx].title}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: "20px", color: "var(--ink-muted)" }}>
                    {items[activeIdx].description}
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {items[activeIdx].tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: 11,
                        padding: "4px 9px",
                        borderRadius: 999,
                        background: "var(--surface)",
                        border: "1px solid rgba(200, 35, 44, 0.25)",
                        color: "var(--ink)",
                        fontWeight: 500,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#c8232c",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  Click to explore <ArrowRight size={13} />
                </span>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div
          onMouseLeave={() => setActiveIdx(Math.floor(items.length / 2))}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 0,
            padding: "40px 16px 24px",
            flexWrap: "wrap",
          }}
        >
          {items.map((item, idx) => {
            const offset = idx - Math.floor(items.length / 2);
            const isSelected = activeIdx === idx;
            const baseRotate = offset * 9;
            const baseY = Math.abs(offset) * 14;

            return (
              <motion.article
                key={item.id}
                onClick={() => {
                  setActiveIdx(idx);
                  setModalIdx(idx);
                }}
                initial={{ opacity: 0, y: 30, rotate: baseRotate }}
                whileInView={{
                  opacity: 1,
                  y: isSelected ? -18 : baseY,
                  rotate: isSelected ? 0 : baseRotate,
                }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -22, scale: 1.04, zIndex: 30 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                style={{
                  width: 280,
                  minHeight: 340,
                  marginLeft: idx === 0 ? 0 : -28,
                  background: "var(--surface-elevated)",
                  color: "var(--ink)",
                  border: `2px solid ${isSelected ? "#c8232c" : "rgba(200, 35, 44, 0.35)"}`,
                  borderRadius: 20,
                  padding: 20,
                  cursor: "pointer",
                  position: "relative",
                  zIndex: isSelected ? 20 : 10 - Math.abs(offset),
                  boxShadow: isSelected
                    ? "0 24px 48px -12px rgba(200, 35, 44, 0.28)"
                    : "0 12px 28px -10px rgba(30, 36, 48, 0.14)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 18, fontWeight: 700, color: "#c8232c" }}>
                    {item.rank} ♥
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "var(--ink-muted)",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                <div style={{ margin: "14px 0" }}>
                  <h3 style={{ fontSize: 20, color: "var(--ink)", marginBottom: 8 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: "20px", color: "var(--ink-muted)" }}>
                    {item.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 11,
                          padding: "4px 9px",
                          borderRadius: 999,
                          background: "var(--surface)",
                          border: "1px solid rgba(200, 35, 44, 0.25)",
                          color: "var(--ink)",
                          fontWeight: 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#c8232c",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    Click to explore <ArrowRight size={13} />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* 3D Flip-and-Expand Detailed Modal */}
      <AnimatePresence>
        {selected && modalIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalIdx(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 250,
              background: "rgba(0, 0, 0, 0.52)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
            }}
          >
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.85, rotateY: 180 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.88, rotateY: -90 }}
              transition={{ type: "spring", stiffness: 210, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 740,
                maxHeight: "88vh",
                overflowY: "auto",
                background: "var(--surface-elevated)",
                color: "var(--ink)",
                border: "1px solid rgba(200, 35, 44, 0.3)",
                borderRadius: 24,
                padding: 20,
                transformPerspective: 1200,
                boxShadow: "0 30px 70px -15px rgba(0, 0, 0, 0.35)",
              }}
            >
              {/* Header Banner */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: 16,
                  marginBottom: 20,
                  paddingBottom: 16,
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <img
                    src={`/assets/character/expr-${selected.expr ?? "excited"}.png`}
                    alt="Character reaction"
                    style={{
                      width: 56,
                      height: 56,
                      objectFit: "contain",
                      borderRadius: "50%",
                      background: "#EFE6D5",
                      border: "2px solid #C82829",
                      padding: 2,
                    }}
                  />
                  <div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        color: "#C82829",
                      }}
                    >
                      {selected.badge} • {selected.rank} ♥
                    </span>
                    <h3 style={{ fontSize: 24, marginTop: 2 }}>{selected.title}</h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalIdx(null)}
                  aria-label="Close modal"
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "50%",
                    width: 36,
                    height: 36,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "var(--ink)",
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Context */}
              <div style={{ marginBottom: 20 }}>
                <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", color: "#C82829", marginBottom: 6 }}>
                  Context &amp; Challenge
                </h4>
                <p style={{ fontSize: 15, lineHeight: "24px", color: "var(--ink-muted)" }}>
                  {selected.context}
                </p>
              </div>

              {/* Highlights */}
              <div style={{ marginBottom: 20 }}>
                <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.06em", color: "#C82829", marginBottom: 8 }}>
                  What I Built &amp; Architecture
                </h4>
                <ul
                  style={{
                    paddingLeft: 20,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    fontSize: 14,
                    lineHeight: "22px",
                    color: "var(--ink)",
                  }}
                >
                  {selected.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>

              {/* Outcome */}
              <div
                style={{
                  padding: 14,
                  borderRadius: 14,
                  background: "#EFE6D5",
                  color: "#3B2820",
                  fontSize: 14,
                  marginBottom: 20,
                }}
              >
                <strong>Outcome:</strong> {selected.outcome}
              </div>

              {/* Tech Stack + Next Card */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12,
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {selected.tags.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: 12,
                        padding: "5px 11px",
                        borderRadius: 999,
                        background: "#EFE6D5",
                        color: "#3B2820",
                        fontWeight: 600,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setModalIdx((modalIdx + 1) % items.length)}
                  className="btn btn-primary"
                  style={{ fontSize: 14, padding: "8px 14px" }}
                >
                  Next Card <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
