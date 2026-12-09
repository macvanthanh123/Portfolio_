import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { EXPERIENCES } from "../data/portfolioData";
import { RevealBlock, SpotlightSurface } from "./MotionPrimitives";

const EASE_STUDIO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function StudioExperience() {
  const listRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 72%", "end 65%"],
  });

  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
  });

  return (
    <section
      id="experience"
      className="experience-section section-space"
      aria-labelledby="experience-title"
    >
      <div className="wrap">
        <RevealBlock>
          <div className="section-heading">
            <h2 id="experience-title">
              Những nơi mình
              <br />
              đã làm việc.
            </h2>
            <p>
              Từ xây dựng ứng dụng đến đánh giá chất lượng.
              <br />
              Mỗi trải nghiệm là một phần trong cách mình làm AI.
            </p>
          </div>
        </RevealBlock>

        <div className="timeline-stage" ref={listRef}>
          <div className="timeline-rail" aria-hidden="true">
            <div className="timeline-track" />
            <motion.div
              className="timeline-beam"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: beamScaleY }}
            />
          </div>

          <div className="experience-list">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.company}
                className="experience-row-wrap"
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: EASE_STUDIO,
                }}
              >
                <span className="timeline-node" aria-hidden="true">
                  <span className="timeline-node-core" />
                </span>

                <SpotlightSurface as="article" className="experience-card">
                  <div className="experience-company">
                    <h3>{exp.company}</h3>
                    <p className="experience-role">{exp.role}</p>
                    <span className="experience-project">{exp.project}</span>
                  </div>

                  <div className="experience-detail">
                    <h4>{exp.intro}</h4>
                    <ul className="work-details">
                      {exp.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                    <ul className="tags" aria-label="Công nghệ">
                      {exp.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </SpotlightSurface>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
