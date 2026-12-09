import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

const EASE_STUDIO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress-beam"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 22,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: EASE_STUDIO }}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}

export function SpotlightSurface({
  children,
  className = "",
  as = "div",
}: SpotlightSurfaceProps) {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const spotlightBg = useMotionTemplate`radial-gradient(480px circle at ${mouseX}px ${mouseY}px, rgba(141, 168, 255, 0.11), rgba(223, 107, 255, 0.04) 42%, transparent 72%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  function handlePointerLeave() {
    mouseX.set(-999);
    mouseY.set(-999);
  }

  const Component = as === "article" ? motion.article : motion.div;

  return (
    <Component
      className={`spotlight-surface ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {!prefersReduced && (
        <motion.div
          className="spotlight-sheen"
          style={{ background: spotlightBg }}
          aria-hidden="true"
        />
      )}
      {children}
    </Component>
  );
}

interface CountUpMetricProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export function CountUpMetric({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
}: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    prefersReduced ? target : 0,
  );

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReduced, target]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace(".", ",")
      : Math.round(display).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface MagneticLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
  download?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export function MagneticLink({
  href,
  className = "",
  children,
  onClick,
  download,
  target,
  rel,
  ariaLabel,
}: MagneticLinkProps) {
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  function handleMove(e: React.PointerEvent<HTMLAnchorElement>) {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
    x.set(offsetX);
    y.set(offsetY);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      className={className}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      onClick={onClick}
      download={download}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
    >
      {children}
    </motion.a>
  );
}
