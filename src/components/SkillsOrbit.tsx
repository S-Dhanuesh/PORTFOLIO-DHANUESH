import { useState } from "react";
import { motion } from "framer-motion";

interface SkillsOrbitProps {
  skills: string[];
  onHoverSkill?: (hovering: boolean) => void;
}

export function SkillsOrbit({ skills, onHoverSkill }: SkillsOrbitProps) {
  const [spinDeg, setSpinDeg] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Cap to 8 per ring (45deg apart) so chips never collide
  const innerSkills = skills.slice(0, 8);
  const outerSkills = skills.slice(8, 16);

  return (
    <div
      className="skills-orbit-wrap"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 760,
        height: 640,
        margin: "24px auto 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Outer Orbit Ring (continuous rotation) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          width: 540,
          height: 540,
          borderRadius: "50%",
          border: "1px dashed rgba(200, 35, 44, 0.25)",
          pointerEvents: "none",
        }}
      >
        {outerSkills.map((skill, idx) => {
          const angle = (idx / outerSkills.length) * 360;
          return (
            <div
              key={skill}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translate(270px) rotate(-${angle}deg)`,
                pointerEvents: "auto",
              }}
            >
              <div style={{ transform: "translate(-50%, -50%)" }}>
                <motion.span
                  animate={{ rotate: -360 }}
                  transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
                  whileHover={{ scale: 1.15 }}
                  onClick={() => setSelectedSkill(skill)}
                  onMouseEnter={() => onHoverSkill?.(true)}
                  onMouseLeave={() => onHoverSkill?.(false)}
                  className="skill-pill"
                  style={{
                    display: "inline-block",
                    margin: 0,
                    cursor: "pointer",
                    boxShadow: "0 6px 16px rgba(30, 36, 48, 0.08)",
                  }}
                >
                  {skill}
                </motion.span>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Inner Orbit Ring (counter-rotation) */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          width: 380,
          height: 380,
          borderRadius: "50%",
          border: "1px dashed rgba(200, 35, 44, 0.2)",
          pointerEvents: "none",
        }}
      >
        {innerSkills.map((skill, idx) => {
          const angle = (idx / innerSkills.length) * 360;
          return (
            <div
              key={skill}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `rotate(${angle}deg) translate(190px) rotate(-${angle}deg)`,
                pointerEvents: "auto",
              }}
            >
              <div style={{ transform: "translate(-50%, -50%)" }}>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  whileHover={{ scale: 1.15 }}
                  onClick={() => setSelectedSkill(skill)}
                  onMouseEnter={() => onHoverSkill?.(true)}
                  onMouseLeave={() => onHoverSkill?.(false)}
                  className="skill-pill"
                  style={{
                    display: "inline-block",
                    margin: 0,
                    background: "#c8232c",
                    color: "#f7f5f0",
                    borderColor: "#c8232c",
                    cursor: "pointer",
                    boxShadow: "0 6px 16px rgba(200, 35, 44, 0.2)",
                  }}
                >
                  {skill}
                </motion.span>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Center Spinnable Character (pose-front.png) */}
      <motion.div
        onClick={() => setSpinDeg((d) => d + 360)}
        onPan={(_, info) => setSpinDeg((d) => d + info.delta.x * 0.8)}
        animate={{ rotateY: spinDeg }}
        transition={{ type: "spring", stiffness: 120, damping: 18 }}
        style={{
          transformPerspective: 900,
          cursor: "grab",
          zIndex: 10,
          userSelect: "none",
          touchAction: "pan-y",
        }}
        title="Drag or click to spin"
      >
        <img
          src="/assets/character/pose-front.png"
          alt="Dhanuesh S front pose"
          style={{
            height: 310,
            width: "auto",
            objectFit: "contain",
            pointerEvents: "none",
            filter: "drop-shadow(0 18px 28px rgba(30, 36, 48, 0.16))",
          }}
        />
      </motion.div>

      {selectedSkill && (
        <div
          style={{
            position: "absolute",
            bottom: 8,
            left: "50%",
            transform: "translateX(-50%)",
            padding: "8px 16px",
            borderRadius: 999,
            background: "var(--surface-elevated)",
            border: "1px solid #c8232c",
            fontSize: 13,
            fontWeight: 600,
            color: "var(--ink)",
            zIndex: 20,
            whiteSpace: "nowrap",
          }}
        >
          {selectedSkill} • Used in production
        </div>
      )}
    </div>
  );
}
