import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, X } from "lucide-react";

interface CertItem {
  title: string;
  issuer: string;
  year: string;
  cta: string;
}

const CERTIFICATIONS: CertItem[] = [
  {
    title: "Full-Stack Development Training",
    issuer: "Matrimony.com",
    year: "2025",
    cta: "Verify Credential",
  },
  {
    title: "Completed Web Development Bootcamp",
    issuer: "Udemy",
    year: "2023",
    cta: "View Certificate",
  },
  {
    title: "Business English Preliminary Certification",
    issuer: "Cambridge Assessment English",
    year: "2022",
    cta: "View Certificate",
  },
];

const FOCUS_AREAS = [
  "Computer Science",
  "Software Engineering",
  "Full-Stack Web Development",
  "Algorithms & Data Structures",
  "Database Management Systems",
  "API & Backend Architecture",
];

export function EducationSection() {
  const [selectedCert, setSelectedCert] = useState<CertItem | null>(null);

  return (
    <section id="education">
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: 48 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              borderRadius: 999,
              background: "#FBEAEA",
              color: "#C82829",
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            <Sparkles size={13} /> Credentials
          </span>

          <h2
            className="section-title"
            style={{ fontSize: 40, lineHeight: "44px", marginBottom: 10 }}
          >
            <span style={{ color: "var(--ink)" }}>Education &amp; </span>
            <span style={{ color: "#C82829" }}>Certifications</span>
          </h2>

          <p style={{ color: "var(--ink-muted)", fontSize: 16 }}>
            Academic milestones, specialized training, and verified credentials.
          </p>
        </div>

        {/* Two-Column Card Layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 32,
            paddingTop: 16,
          }}
        >
          {/* Left Card — Education */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "relative",
              background: "var(--surface-elevated)",
              border: "1px solid #E5DCCB",
              borderRadius: 24,
              padding: 32,
              boxShadow: "0 10px 30px -12px rgba(59, 40, 32, 0.08)",
            }}
          >
            <motion.img
              src="/assets/character/icon-education-3d.png"
              alt="3D Graduation Cap"
              whileHover={{ rotate: 3, y: -4 }}
              transition={{ duration: 0.25 }}
              style={{
                position: "absolute",
                top: -32,
                right: 24,
                width: 108,
                height: 108,
                objectFit: "contain",
                filter: "drop-shadow(0 12px 20px rgba(59, 40, 32, 0.16))",
              }}
            />

            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 999,
                background: "#EFE6D5",
                color: "#3B2820",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.06em",
                marginBottom: 24,
              }}
            >
              🎓 EDUCATION
            </span>

            <h3
              style={{
                fontSize: 24,
                lineHeight: "30px",
                color: "var(--ink)",
                marginBottom: 8,
                paddingRight: 80,
              }}
            >
              Bachelor of Computer Science and Engineering
            </h3>

            <p style={{ color: "var(--ink-muted)", fontSize: 15, marginBottom: 14 }}>
              Sri Ramakrishna Engineering College
            </p>

            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                borderRadius: 999,
                background: "#FBEAEA",
                color: "#9E2223",
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 24,
              }}
            >
              Coimbatore, India • 2021 – 2025
            </span>

            <div style={{ marginBottom: 4 }}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "var(--ink)",
                  marginBottom: 10,
                }}
              >
                Core Focus Areas
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 999,
                      background: "var(--bg)",
                      border: "1px solid #E5DCCB",
                      fontSize: 12,
                      fontWeight: 500,
                      color: "var(--ink)",
                    }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Card — Certifications */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "relative",
              background: "var(--surface-elevated)",
              border: "1px solid #E5DCCB",
              borderRadius: 24,
              padding: 32,
              boxShadow: "0 10px 30px -12px rgba(59, 40, 32, 0.08)",
            }}
          >
            <motion.img
              src="/assets/character/icon-certification-3d.png"
              alt="3D Certification Medal"
              whileHover={{ rotate: 3, y: -4 }}
              transition={{ duration: 0.25 }}
              style={{
                position: "absolute",
                top: -32,
                right: 24,
                width: 108,
                height: 108,
                objectFit: "contain",
                filter: "drop-shadow(0 12px 20px rgba(59, 40, 32, 0.16))",
              }}
            />

            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 999,
                background: "#EFE6D5",
                color: "#3B2820",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.06em",
                marginBottom: 24,
              }}
            >
              📜 CERTIFICATIONS
            </span>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 8 }}>
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  style={{
                    borderRadius: 16,
                    border: "1px solid #E5DCCB",
                    background: "var(--bg)",
                    padding: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <div>
                    <strong style={{ fontSize: 15, display: "block", color: "var(--ink)" }}>
                      {cert.title}
                    </strong>
                    <span style={{ fontSize: 13, color: "var(--ink-muted)" }}>
                      {cert.issuer} • {cert.year}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "7px 12px",
                      borderRadius: 10,
                      border: "1px solid #E5DCCB",
                      background: "var(--surface-elevated)",
                      color: "var(--ink)",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {cert.cta} <ArrowUpRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(30, 36, 48, 0.55)",
              backdropFilter: "blur(6px)",
              zIndex: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 440,
                background: "var(--surface-elevated)",
                border: "1px solid #E5DCCB",
                borderRadius: 20,
                padding: 28,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "#C82829", textTransform: "uppercase" }}>
                  Verified Credential
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--ink)" }}
                >
                  <X size={18} />
                </button>
              </div>
              <h3 style={{ fontSize: 20, marginBottom: 6 }}>{selectedCert.title}</h3>
              <p style={{ color: "var(--ink-muted)", fontSize: 14 }}>
                Issued by {selectedCert.issuer} ({selectedCert.year})
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
