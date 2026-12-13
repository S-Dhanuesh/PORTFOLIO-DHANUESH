import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { MagneticButton } from "./MagneticButton";

type Pose = "center" | "left" | "right";

const HEAD_IMAGES: Record<Pose, string> = {
  center: "/assets/character/hero-head-center.png",
  left: "/assets/character/hero-head-left.png",
  right: "/assets/character/hero-head-right.png",
};

export function InteractiveHero() {
  const [pose, setPose] = useState<Pose>("center");
  const headWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) {
      const order: Pose[] = ["center", "left", "center", "right"];
      let idx = 0;
      const timer = window.setInterval(() => {
        idx = (idx + 1) % order.length;
        setPose(order[idx]);
      }, 3500);
      return () => window.clearInterval(timer);
    }

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth) * 2 - 1;
      targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;

      if (headWrapperRef.current) {
        headWrapperRef.current.style.transform = `translate3d(${currentX * 6}px, ${currentY * 4}px, 0) rotate(${currentX * 3.5}deg)`;
      }

      if (currentX < -0.18) setPose((p) => (p === "left" ? p : "left"));
      else if (currentX > 0.18) setPose((p) => (p === "right" ? p : "right"));
      else setPose((p) => (p === "center" ? p : "center"));

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="top"
      style={{
        minHeight: "calc(100vh - 72px)",
        display: "flex",
        alignItems: "center",
        background: "var(--bg)",
        color: "var(--ink)",
        padding: "48px 0",
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          gap: 32,
        }}
      >
        {/* Left: Intro & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="hero-heading" style={{ fontSize: 48, marginBottom: 14 }}>
            Hi, I&apos;m Dhanuesh
          </h1>
          <p
            style={{
              fontSize: 18,
              lineHeight: "28px",
              color: "var(--ink-muted)",
              maxWidth: 340,
              marginBottom: 24,
            }}
          >
            I build scalable APIs, and craft interfaces that feel effortless.
          </p>
          <a href="#experience" className="btn btn-primary">
            Explore my work <ArrowRight size={16} />
          </a>
        </motion.div>

        {/* Center: Big Head-Tracking Character */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const isLeft = e.clientX - rect.left < rect.width / 2;
            setPose(isLeft ? "left" : "right");
          }}
          style={{
            position: "relative",
            width: 430,
            height: 640,
            cursor: "pointer",
          }}
        >
          {/* Moving Head Layer (z-0) */}
          <div
            ref={headWrapperRef}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              transformOrigin: "50% 45%",
              willChange: "transform",
            }}
          >
            {(["center", "left", "right"] as Pose[]).map((key) => (
              <img
                key={key}
                src={HEAD_IMAGES[key]}
                alt={`Dhanuesh S head ${key}`}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  opacity: key === "center" ? 1 : pose === key ? 1 : 0,
                  transition: "opacity 160ms cubic-bezier(0.22, 1, 0.36, 1)",
                  willChange: "opacity",
                  backfaceVisibility: "hidden",
                  pointerEvents: "none",
                }}
              />
            ))}
          </div>

          {/* Stationary Body & Laptop Layer (z-10) */}
          <img
            src="/assets/character/hero-body-laptop.png"
            alt="Dhanuesh S at laptop"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              zIndex: 10,
              pointerEvents: "none",
              filter: "drop-shadow(0 18px 28px rgba(200, 40, 41, 0.14))",
            }}
          />
        </div>

        {/* Right: Clean Info */}
        <div
          style={{
            textAlign: "right",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            color: "var(--ink-muted)",
            fontSize: 14,
          }}
        >
          <strong style={{ color: "var(--ink)", fontSize: 15 }}>Matrimony.com</strong>
          <span>Software Engineer</span>
          <span>Node.js • GraphQL • Angular • React</span>
          <span>B.E. CSE 2025</span>
        </div>
      </div>
    </section>
  );
}
