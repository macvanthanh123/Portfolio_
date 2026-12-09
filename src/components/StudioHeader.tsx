import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { NAVIGATION, PROFILE } from "../data/portfolioData";
import { ScrollProgressBeam } from "./MotionPrimitives";

export function StudioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 240) {
        setActiveId("");
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId(NAVIGATION[NAVIGATION.length - 1].id);
        return;
      }

      const triggerY = window.innerHeight * 0.36;
      let current = "";
      for (const item of NAVIGATION) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <header className={`studio-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="wrap header-inner">
        <a
          className="wordmark"
          href="#home"
          aria-label={`${PROFILE.fullName}, về đầu trang`}
        >
          {PROFILE.brand}
          <span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Điều hướng chính">
          {NAVIGATION.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={isActive ? "nav-link is-active" : "nav-link"}
                onClick={() => setActiveId(item.id)}
              >
                <span className="nav-link-text">{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="nav-active-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a className="header-cv" href={PROFILE.cvHref} download>
            <Download size={15} aria-hidden="true" />
            <span>Tải CV</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <ScrollProgressBeam />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            className="mobile-drawer wrap"
            aria-label="Điều hướng di động"
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {NAVIGATION.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={
                  activeId === item.id ? "mobile-link is-active" : "mobile-link"
                }
                onClick={() => {
                  setActiveId(item.id);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
