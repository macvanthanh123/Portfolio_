import { useEffect, useState } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { SplineViewer } from "./components/SplineViewer";
import { StudioHeader } from "./components/StudioHeader";
import { StudioHero } from "./components/StudioHero";
import { TechMarquee } from "./components/TechMarquee";
import { StudioExperience } from "./components/StudioExperience";
import { StudioProjects } from "./components/StudioProjects";
import { StudioAbout } from "./components/StudioAbout";
import { StudioContact } from "./components/StudioContact";
import { SPLINE_SCENE_URL } from "./data/portfolioData";
import "./styles/portfolio-studio.css";

export default function App() {
  const prefersReduced = useReducedMotion();
  const [sceneEnabled, setSceneEnabled] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const { scrollY } = useScroll();
  // Match idoharti.com hero scroll-out: smoothly fade and slightly scale back on scroll
  // so Spline never ghosts behind downstream dark sections.
  const sceneOpacity = useTransform(scrollY, [0, 560], [1, 0]);
  const sceneScale = useTransform(scrollY, [0, 560], [1, 0.94]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setSceneEnabled(!preference.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-studio">
        <motion.div
          className="scene-background"
          aria-hidden="true"
          style={
            prefersReduced
              ? undefined
              : { opacity: sceneOpacity, scale: sceneScale }
          }
        >
          {sceneEnabled ? (
            <SplineViewer
              sceneUrl={SPLINE_SCENE_URL}
              className="scene-viewer"
            />
          ) : (
            <div className="scene-static">
              <span />
              <span />
              <span />
            </div>
          )}
          <div className="scene-shade" />
        </motion.div>

        <a href="#main" className="skip-link">
          Đến nội dung chính
        </a>

        <StudioHeader />

        <main id="main">
          <StudioHero
            sceneEnabled={sceneEnabled}
            onToggleScene={() => setSceneEnabled((prev) => !prev)}
          />
          <TechMarquee />
          <StudioExperience />
          <StudioProjects />
          <StudioAbout />
          <StudioContact />
        </main>
      </div>
    </MotionConfig>
  );
}
