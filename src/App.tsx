import { useEffect, useRef, useState, FormEvent } from "react";
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Award,
  Briefcase,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  Moon,
  Send,
  Server,
  Sun,
  Wrench,
  X,
} from "lucide-react";
import { EducationSection } from "./components/EducationSection";
import { FannedCards } from "./components/FannedCards";
import { InteractiveHero } from "./components/InteractiveHero";
import { SkillsOrbit } from "./components/SkillsOrbit";
import { MagneticButton } from "./components/MagneticButton";
import { TaglineReveal } from "./components/TaglineReveal";
import {
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "./data/portfolioData";

const EASE_BASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_BASE },
  },
};

const skillIcons = {
  Frontend: Layers,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

export function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [skillExpr, setSkillExpr] = useState<"neutral" | "curious" | "excited" | "happy">("neutral");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>("");
  const matrimonyCards = [
    {
      id: "payments-platform",
      rank: "I",
      badge: "Intern • Jul–Sep 2025",
      title: "Payments Platform",
      description:
        "RESTful APIs for the Payment Orchestration Platform with event-driven Apache Kafka workflows.",
      tags: ["Node.js", "PostgreSQL", "Kafka", "Jest"],
      expr: "excited" as const,
      context:
        "High-volume payment orchestration required reliable asynchronous processing and strict fault tolerance across multiple payment gateways.",
      highlights: [
        "Developed and maintained RESTful APIs for the Payment Orchestration Platform using Node.js and PostgreSQL.",
        "Implemented event-driven, asynchronous workflows using Apache Kafka to decouple payment state updates.",
        "Authored unit test cases using Jest, improving code coverage and production stability.",
      ],
      outcome:
        "Collaborated with cross-functional teams to identify edge-case bottlenecks and reduce payment failures.",
    },
    {
      id: "bharat-matrimony",
      rank: "II",
      badge: "Software Engineer",
      title: "BharatMatrimony",
      description:
        "Scalable GraphQL APIs and ORM data layers powering core matchmaking workflows.",
      tags: ["GraphQL", "NestJS", "TypeORM", "Prisma", "MySQL"],
      expr: "happy" as const,
      context:
        "Large-scale consumer matchmaking needed strongly-typed, low-latency GraphQL schemas backed by optimized relational queries.",
      highlights: [
        "Designed, developed, and maintained GraphQL APIs using Node.js and NestJS for BharatMatrimony.com.",
        "Built and optimized backend data layers using PostgreSQL, MySQL, TypeORM, and Prisma.",
        "Contributed to production backend feature development, bug fixes, and performance optimizations across multiple modules.",
      ],
      outcome:
        "Delivered reliable, maintainable API modules supporting millions of active matchmaking workflows.",
    },
    {
      id: "community-matrimony",
      rank: "III",
      badge: "Software Engineer",
      title: "Community Matrimony",
      description:
        "Responsive Angular & Ionic UI screens integrated with backend GraphQL services.",
      tags: ["Angular", "Ionic", "TypeScript", "GraphQL"],
      expr: "neutral" as const,
      context:
        "Community Matrimony platforms required pixel-accurate, cross-platform UI screens that seamlessly consumed backend GraphQL APIs.",
      highlights: [
        "Converted Figma designs into responsive Angular and Ionic UI screens with clean component architecture.",
        "Integrated frontend modules with Node.js GraphQL APIs for real-time profile and match updates.",
        "Collaborated with backend and QA teams using Git and SonarQube to maintain high code quality.",
      ],
      outcome:
        "Shipped responsive, production-ready user flows across web and mobile-hybrid views.",
    },
  ];

  const projectCards = PROJECTS.map((p, idx) => ({
    id: p.id,
    rank: idx === 0 ? "I" : idx === 1 ? "II" : "III",
    badge: `Project 0${idx + 1}`,
    title: p.title,
    description: p.description,
    tags: p.tags,
    expr: "curious" as const,
    context: p.description,
    highlights: [
      `Engineered with ${p.tags.join(", ")} using clean modular architecture.`,
      "Focused on responsive layout, type safety, and maintainable code.",
    ],
    outcome: "Production-ready full-stack / frontend implementation.",
  }));
  const [contactExpr, setContactExpr] = useState<"neutral" | "curious" | "happy">("neutral");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 750);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.cyclingRoles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sectionIds = ["skills", "experience", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setTilt({ x, y });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSending(true);
    setSendError("");
    setSubmitted(false);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          _subject: "New Portfolio Contact Message",
        }),
      });
      if (!res.ok) throw new Error("Failed to send message");
      setSubmitted(true);
      setContactExpr("happy");
      form.reset();
    } catch {
      setContactExpr("curious");
      setSendError("Could not send message. Please try emailing directly.");
    } finally {
      window.clearTimeout(timeoutId);
      setSending(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className="grain-overlay" aria-hidden="true" />

      {/* Custom Animated Preloader */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: EASE_BASE } }}
          >
            <motion.div
              className="preloader-word"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_BASE }}
            >
              Dhanuesh S.
            </motion.div>
            <span style={{ fontSize: 14, opacity: 0.75 }}>Software Engineer</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Pill Header */}
      <div className="nav-wrapper">
        <header className="navbar">
          <a href="#top" className="brand" style={{ color: "#c8232c", fontWeight: 700 }}>
            Dhanuesh S
          </a>
          <nav className="nav-links" aria-label="Primary Navigation">
            <a
              href="#skills"
              className={activeNav === "skills" ? "active" : ""}
              onClick={() => setActiveNav("skills")}
            >
              Skills
            </a>
            <a
              href="#experience"
              className={activeNav === "experience" ? "active" : ""}
              onClick={() => setActiveNav("experience")}
            >
              Experience
            </a>
            <a
              href="#education"
              className={activeNav === "education" ? "active" : ""}
              onClick={() => setActiveNav("education")}
            >
              Credentials
            </a>
            <a
              href="#contact"
              className={activeNav === "contact" ? "active" : ""}
              onClick={() => setActiveNav("contact")}
            >
              Contact
            </a>
            <a href="/resume/Dhanuesh_Resume.pdf" download="Dhanuesh_Resume.pdf">
              Resume
            </a>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              aria-label="Toggle color theme"
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              type="button"
              className="theme-toggle mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </header>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: EASE_BASE }}
              className="mobile-menu-panel"
            >
              <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
              <a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a>
              <a href="#education" onClick={() => setMobileMenuOpen(false)}>Credentials</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <a
                href="/resume.pdf"
                download="Dhanuesh_S_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                style={{ color: "#c8232c", fontWeight: 700 }}
              >
                Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <main id="main-content">
        <InteractiveHero />

        {/* Mandatory Tagline Reveal Section (B11) */}
        <TaglineReveal text="Scalable backend systems paired with thoughtful interfaces that feel clear, fast, and reliable." />

        {/* Skills Playground */}
        <section id="skills" style={{ position: "relative" }}>
          <div className="container">
            <div>
              <span className="eyebrow">Technology Playground</span>
              <h2 className="section-title">Tools and craft</h2>
            </div>

            <SkillsOrbit
              skills={SKILLS.flatMap((g) => g.items)}
              onHoverSkill={(hovering) => setSkillExpr(hovering ? "excited" : "neutral")}
            />

            <div style={{ marginTop: 40, borderTop: "1px solid var(--border)" }}>
              {SKILLS.map((group) => {
                const Icon = skillIcons[group.category];
                return (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, ease: EASE_BASE }}
                    onMouseEnter={() => setSkillExpr("excited")}
                    onMouseLeave={() => setSkillExpr("neutral")}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "200px 1fr",
                      gap: 24,
                      alignItems: "center",
                      padding: "24px 0",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Icon size={18} color="#c8232c" />
                      <h3 style={{ fontSize: 18 }}>{group.category}</h3>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {group.items.map((item) => (
                        <motion.span
                          key={item}
                          whileHover={{ scale: 1.06, y: -2 }}
                          className="skill-pill"
                          style={{ margin: 0 }}
                        >
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Matrimony.com Experience & Fanned Cards */}
        <section id="experience">
          <div className="container">
            <span className="eyebrow">Experience</span>
            <h2 className="section-title">Matrimony.com</h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 16,
                marginBottom: 24,
              }}
            >
              {EXPERIENCE.map((exp) => (
                <div
                  key={`${exp.role}-${exp.period}`}
                  style={{
                    padding: 20,
                    borderRadius: 16,
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap", marginBottom: 6 }}>
                    <strong style={{ fontSize: 17 }}>{exp.role}</strong>
                    <span className="skill-pill" style={{ margin: 0 }}>{exp.period}</span>
                  </div>
                  <p style={{ fontSize: 14, color: "var(--ink-muted)" }}>
                    {exp.company} • {exp.location}
                  </p>
                </div>
              ))}
            </div>

            <FannedCards items={matrimonyCards} />
          </div>
        </section>

        {/* Projects Fanned Cards (commented out for now)
        <section id="projects">
          <div className="container">
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">Projects</h2>
            <FannedCards items={projectCards} />
          </div>
        </section>
        */}

        <EducationSection />

        {/* Contact */}
        <section id="contact">
          <div className="container">
            <motion.div
              className="contact-panel"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
            >
              <div>
                <span className="eyebrow" style={{ color: "#f7f5f0", opacity: 0.85 }}>
                  Contact
                </span>
                <h2
                  className="section-title"
                  style={{ color: "#f8f7f2", marginBottom: 16 }}
                >
                  Have an idea? Let&apos;s build something together.
                </h2>
                <p style={{ opacity: 0.85, marginBottom: 24 }}>
                  Reach out for software engineering roles, collaborations, or a quick chat.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="btn btn-lime"
                  >
                    <Mail size={16} /> Email me
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-lime"
                  >
                    <GitBranch size={16} /> GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-lime"
                  >
                    <Briefcase size={16} /> LinkedIn
                  </a>
                </div>
              </div>

              <form
                style={{ display: "flex", flexDirection: "column", gap: 12 }}
                onSubmit={handleSubmit}
                onInvalid={() => setContactExpr("curious")}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
                  <img
                    src={`/assets/character/expr-${contactExpr}.png`}
                    alt="Contact status expression"
                    style={{ height: 64, width: "auto", objectFit: "contain" }}
                  />
                  <span style={{ fontSize: 14, opacity: 0.85 }}>
                    {contactExpr === "happy"
                      ? "Message sent!"
                      : contactExpr === "curious"
                        ? "Please fill in all fields."
                        : "Ready to hear your idea."}
                  </span>
                </div>
                <input
                  className="input"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                />
                <input
                  className="input"
                  type="email"
                  name="email"
                  placeholder="Your email"
                  required
                />
                <textarea
                  className="textarea"
                  name="message"
                  placeholder="Tell me about your project"
                  required
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="btn btn-lime"
                  style={{ width: "fit-content", opacity: sending ? 0.7 : 1 }}
                >
                  {sending ? "Sending..." : "Send message"} <Send size={16} />
                </button>
                {submitted && (
                  <p style={{ color: "#f7f5f0", fontSize: 14 }}>
                    Message sent! Thank you for reaching out.
                  </p>
                )}
                {sendError && (
                  <p style={{ color: "#f7f5f0", fontSize: 14 }}>
                    {sendError}
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Floating Assistant Quick-Actions Menu */}
      <AnimatePresence>
        {assistantOpen && (
          <>
            <div
              onClick={() => {
                setAssistantOpen(false);
                setSkillExpr("neutral");
              }}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 79,
              }}
              aria-hidden="true"
            />
            <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: EASE_BASE }}
            style={{
              position: "fixed",
              bottom: 108,
              right: 24,
              zIndex: 80,
              background: "color-mix(in srgb, var(--surface-elevated) 88%, transparent)",
              backdropFilter: "blur(18px)",
              border: "1px solid var(--border)",
              borderRadius: 20,
              padding: 16,
              display: "flex",
              flexDirection: "column",
              gap: 6,
              minWidth: 210,
              boxShadow: "0 24px 48px -12px rgba(30, 36, 48, 0.22)",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                color: "var(--ink-muted)",
                padding: "0 8px 6px",
              }}
            >
              Quick Connect
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 14,
                fontWeight: 500,
                padding: "10px 12px",
                borderRadius: 12,
                color: "var(--ink)",
                background: "var(--surface)",
              }}
            >
              <Mail size={15} color="#c8232c" /> Email me
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 14,
                fontWeight: 500,
                padding: "10px 12px",
                borderRadius: 12,
                color: "var(--ink)",
                background: "var(--surface)",
              }}
            >
              <Briefcase size={15} color="#c8232c" /> LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 14,
                fontWeight: 500,
                padding: "10px 12px",
                borderRadius: 12,
                color: "var(--ink)",
                background: "var(--surface)",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              {theme === "light" ? (
                <>
                  <Moon size={15} color="#c8232c" /> Dark Mode
                </>
              ) : (
                <>
                  <Sun size={15} color="#c8232c" /> Light Mode
                </>
              )}
            </button>
            <a
              href="/resume/Dhanuesh_Resume.pdf"
              download="Dhanuesh_Resume.pdf"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 14,
                fontWeight: 600,
                padding: "10px 12px",
                borderRadius: 12,
                color: "#f7f5f0",
                background: "#c8232c",
                marginTop: 4,
              }}
            >
              <Download size={15} /> Download Resume
            </a>
          </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Assistant Reaction Widget */}
      <motion.button
        type="button"
        onClick={() => {
          setSkillExpr(assistantOpen ? "neutral" : "happy");
          setAssistantOpen((prev) => !prev);
        }}
        animate={{
          scale: skillExpr === "excited" || skillExpr === "curious" ? 1.08 : [1, 1.03, 1],
          y: skillExpr === "happy" ? [0, -10, 0] : 0,
        }}
        transition={{ duration: skillExpr === "neutral" ? 2.8 : 0.35, repeat: skillExpr === "neutral" ? Infinity : 0 }}
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 80,
          width: 72,
          height: 72,
          borderRadius: "50%",
          border: "2.5px solid #C82829",
          background: "#F5EFE6",
          boxShadow: "0 12px 28px rgba(59, 40, 32, 0.22)",
          cursor: "pointer",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 4,
        }}
        aria-label="Interactive character assistant"
      >
        <img
          src={`/assets/character/expr-${skillExpr}.png`}
          alt="Assistant expression"
          style={{ height: "100%", width: "auto", objectFit: "contain" }}
        />
      </motion.button>

      <footer className="container footer">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}.
        </span>
        <a
          href="#top"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 600 }}
        >
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </MotionConfig>
  );
}

export default App;
