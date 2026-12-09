import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import {
  MagneticLink,
  RevealBlock,
  SpotlightSurface,
} from "./MotionPrimitives";

export function StudioContact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const prefersReduced = useReducedMotion();

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setCopyError(false);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      textarea.setAttribute("readonly", "");
      textarea.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      textarea.remove();
      if (ok) {
        setCopied(true);
        setCopyError(false);
        window.setTimeout(() => setCopied(false), 2500);
      } else {
        setCopyError(true);
      }
    }
  }

  return (
    <>
      <section
        id="contact"
        className="contact-section section-space"
        aria-labelledby="contact-title"
      >
        <div className="contact-grid wrap">
          <RevealBlock>
            <p className="contact-intro">Cùng trao đổi về công việc.</p>
            <h2 id="contact-title">
              Bạn đang tìm một
              <br />
              AI Engineer?
            </h2>
            <p className="contact-lead">
              Mình mong có cơ hội vận dụng những gì đã học,
              <br className="desktop-break" /> cùng đội ngũ xây dựng và cải
              thiện ứng dụng AI.
            </p>
            <MagneticLink
              className="button button-primary"
              href={`mailto:${PROFILE.email}`}
            >
              <Mail size={17} aria-hidden="true" />
              <span>Gửi email cho mình</span>
            </MagneticLink>
          </RevealBlock>

          <RevealBlock delay={0.1}>
            <SpotlightSurface className="studio-frame contact-panel">
              <span className="contact-label">Email</span>
              <div className="email-row">
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Sao chép địa chỉ email"
                  title="Sao chép email"
                  className={copied ? "copy-btn is-copied" : "copy-btn"}
                >
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={prefersReduced ? undefined : { scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.16 }}
                      >
                        <Check size={17} aria-hidden="true" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={prefersReduced ? false : { scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={prefersReduced ? undefined : { scale: 0.6, opacity: 0 }}
                        transition={{ duration: 0.16 }}
                      >
                        <Copy size={17} aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              <p className={`copy-status ${copyError ? "is-fallback" : ""}`} role="status">
                {copied
                  ? "Đã sao chép email."
                  : copyError
                    ? "Bạn có thể chọn và sao chép địa chỉ email bên trên."
                    : "\u00a0"}
              </p>

              <span className="contact-label">Kết nối</span>
              <div className="social-links">
                <a href={PROFILE.github} target="_blank" rel="noreferrer">
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>

              <a className="cv-download" href={PROFILE.cvHref} download>
                <Download size={16} aria-hidden="true" />
                <span>Tải CV tiếng Việt</span>
                <span className="cv-badge">PDF</span>
              </a>

              <p className="contact-location">
                <MapPin size={14} aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>
            </SpotlightSurface>
          </RevealBlock>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner wrap">
          <a href="#home" className="wordmark">
            {PROFILE.brand}
            <span>.</span>
          </a>
          <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
          <a href="#home" className="back-to-top">
            <span>Về đầu trang</span>
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
