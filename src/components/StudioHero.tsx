import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Mail, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { MagneticLink } from "./MotionPrimitives";

const EASE_HERO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface StudioHeroProps {
  sceneEnabled: boolean;
  onToggleScene: () => void;
}

export function StudioHero({ sceneEnabled, onToggleScene }: StudioHeroProps) {
  const prefersReduced = useReducedMotion();

  const enter = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: EASE_HERO },
        };

  return (
    <section
      className="hero wrap"
      id="home"
      aria-labelledby="hero-title"
    >
      <div className="hero-stage-spacer" aria-hidden="true" />

      <div className="hero-copy">
        <motion.p className="hero-greeting" {...enter(0.05)}>
          {PROFILE.greeting}
        </motion.p>

        <h1 id="hero-title" className="hero-title">
          <span className="hero-line-clip">
            <motion.span
              className="hero-line-inner"
              initial={prefersReduced ? false : { y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EASE_HERO }}
            >
              Mạc Văn
            </motion.span>
          </span>
          <span className="hero-line-clip">
            <motion.span
              className="hero-line-inner"
              initial={prefersReduced ? false : { y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE_HERO }}
            >
              Thanh<span>.</span>
            </motion.span>
          </span>
        </h1>

        <motion.p className="hero-role" {...enter(0.36)}>
          {PROFILE.role} <span>/</span> {PROFILE.level}
        </motion.p>

        <motion.p className="hero-description" {...enter(0.45)}>
          {PROFILE.heroSummary}
        </motion.p>

        <motion.div className="hero-actions" {...enter(0.54)}>
          <MagneticLink className="button button-primary" href="#projects">
            <span>Xem dự án của mình</span>
            <ArrowRight size={16} aria-hidden="true" />
          </MagneticLink>

          <a className="text-link hero-mail-link" href={`mailto:${PROFILE.email}`}>
            <Mail size={16} aria-hidden="true" />
            <span>Kết nối với mình</span>
          </a>
        </motion.div>

        <motion.p className="hero-location" {...enter(0.62)}>
          <MapPin size={14} aria-hidden="true" />
          <span>{PROFILE.location}</span>
          <span className="dot-sep" aria-hidden="true">
            ·
          </span>
          <span>{PROFILE.university}</span>
        </motion.p>
      </div>

      <motion.div
        className="scene-controls"
        {...(prefersReduced
          ? {}
          : {
              initial: { opacity: 0, y: 14 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.65, delay: 0.66, ease: EASE_HERO },
            })}
      >
        <button
          type="button"
          className="scene-toggle"
          onClick={onToggleScene}
          aria-pressed={sceneEnabled}
        >
          <span
            className={`scene-toggle-dot ${sceneEnabled ? "is-on" : ""}`}
            aria-hidden="true"
          />
          <Sparkles size={14} aria-hidden="true" />
          <span>{sceneEnabled ? "Tắt nền 3D" : "Bật nền 3D"}</span>
        </button>
        <p>
          {sceneEnabled
            ? "Kéo hoặc di chuột để tương tác với không gian 3D."
            : "Đang dùng nền tĩnh."}
        </p>
      </motion.div>

      <motion.a
        className="scroll-link"
        href="#experience"
        {...(prefersReduced
          ? {}
          : {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { duration: 0.7, delay: 0.75 },
            })}
      >
        <motion.span
          className="scroll-chevron"
          animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
          transition={{
            duration: 2.1,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={16} aria-hidden="true" />
        </motion.span>
        <span>Khám phá hồ sơ</span>
      </motion.a>
    </section>
  );
}
