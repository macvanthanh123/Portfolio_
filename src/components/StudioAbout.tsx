import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import portrait from "./image/Screenshot.png";
import {
  PROFILE,
  SKILL_FILTERS,
  SKILL_GROUPS,
} from "../data/portfolioData";
import { RevealBlock, SpotlightSurface } from "./MotionPrimitives";

const EASE_STUDIO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function StudioAbout() {
  const [filter, setFilter] = useState("all");
  const prefersReduced = useReducedMotion();

  const visibleGroups =
    filter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === filter);

  return (
    <section
      id="about"
      className="about-section section-space dot-grid-bg"
      aria-labelledby="about-title"
    >
      <div className="wrap about-grid">
        <RevealBlock className="about-bio-col">
          <div className="about-head">
            <h2 id="about-title">Về mình.</h2>
            <span className="about-subtitle">
              {PROFILE.fullName} · Hà Nội
            </span>
          </div>

          <div className="portrait-bracket-frame">
            <span className="bracket-corner bracket-tl" aria-hidden="true" />
            <span className="bracket-corner bracket-tr" aria-hidden="true" />
            <span className="bracket-corner bracket-bl" aria-hidden="true" />
            <span className="bracket-corner bracket-br" aria-hidden="true" />
            <div className="portrait-media-box">
              <img
                src={portrait}
                width={320}
                height={320}
                loading="lazy"
                alt="Mạc Văn Thanh cầm máy ảnh ngoài trời"
              />
            </div>
          </div>

          <p className="about-lead">
            Mình quan tâm đến cách AI hoạt động trong thực tế — và làm sao biết
            nó đang hoạt động tốt.
          </p>

          <p className="about-body">
            Mình là sinh viên năm cuối ngành Trí tuệ nhân tạo &amp; Khoa học dữ
            liệu tại {PROFILE.university}, định hướng AI Engineer. Kinh nghiệm
            của mình trải từ pipeline xử lý tài liệu, RAG và chatbot đến kiểm
            thử hồi quy và nghiên cứu Computer Vision.
          </p>

          <SpotlightSurface className="education-note">
            <span className="edu-label">Học vấn</span>
            <strong>{PROFILE.university}</strong>
            <p>{PROFILE.major}</p>
            <span className="edu-lang">{PROFILE.englishNote}</span>
          </SpotlightSurface>
        </RevealBlock>

        <RevealBlock className="skill-list" delay={0.08}>
          <div className="skill-header-row">
            <h3>Công cụ &amp; nền tảng</h3>

            <div
              className="skill-filter-bar"
              role="tablist"
              aria-label="Lọc nhóm kỹ năng"
            >
              {SKILL_FILTERS.map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={selected ? "seg-tab is-active" : "seg-tab"}
                    onClick={() => setFilter(item.id)}
                  >
                    {selected && (
                      <motion.span
                        layoutId="skill-filter-pill"
                        className="seg-tab-bg"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 400, damping: 34 }
                        }
                      />
                    )}
                    <span className="seg-tab-label">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            className="skill-groups-stack"
            layout={!prefersReduced}
          >
            <AnimatePresence mode="popLayout">
              {visibleGroups.map((group) => (
                <motion.div
                  key={group.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_STUDIO }}
                >
                  <SpotlightSurface className="skill-group-card">
                    <h4>{group.name}</h4>
                    <p className="skill-summary">{group.text}</p>
                    <ul className="tags skill-tools-tags" aria-label={group.name}>
                      {group.tools.map((tool) => (
                        <li key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </SpotlightSurface>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </RevealBlock>
      </div>
    </section>
  );
}
