import { useEffect, useRef, useState } from "react";

interface SplineViewerProps {
  sceneUrl: string;
  className?: string;
}

const viewerScript =
  "https://unpkg.com/@splinetool/viewer@1.9.28/build/spline-viewer.js";

// The pinned viewer exposes its runtime after the load-complete event.
interface PortfolioViewer extends HTMLElement {
  _spline?: {
    play(): void;
    stop(): void;
    requestRender(): void;
    _renderer?: { setPixelRatio(ratio: number): void; getPixelRatio(): number };
    _resize(force: boolean): void;
  };
}

export function SplineViewer({ sceneUrl, className = "" }: SplineViewerProps) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    setFailed(false);
    const viewer = document.createElement("spline-viewer") as PortfolioViewer;
    viewer.setAttribute("url", sceneUrl);
    viewer.setAttribute("background", "transparent");
    viewer.setAttribute("events-target", "global");
    viewer.setAttribute("aria-hidden", "true");
    viewer.style.cssText = "display:block;width:100%;height:100%;";
    let ready = false;
    let idleTimer = 0;
    function pause() {
      window.clearTimeout(idleTimer);
      if (ready) viewer._spline?.stop();
    }
    function wake() {
      if (!ready || document.hidden || window.scrollY >= 560) return;
      window.clearTimeout(idleTimer);
      viewer._spline?.play();
      viewer._spline?.requestRender();
      idleTimer = window.setTimeout(pause, 650);
    }
    function onPointer(event: PointerEvent) {
      if (document.hidden || window.scrollY >= 560) return;
      const rect = viewer.getBoundingClientRect();
      if (event.clientX >= rect.left && event.clientX <= rect.right &&
          event.clientY >= rect.top && event.clientY <= rect.bottom) wake();
    }
    function onVisibleChange() {
      if (document.hidden || window.scrollY >= 560) pause();
      else wake();
    }
    function updateResolution() {
      const runtime = viewer._spline;
      const renderer = runtime?._renderer;
      if (!ready || !runtime || !renderer || !viewer.offsetWidth) return;
      // The camera uses a 1440px layout even when CSS scales it down on phones.
      const scale = viewer.getBoundingClientRect().width / viewer.offsetWidth;
      const ratio = Math.min(1, Math.max(0.35, scale * window.devicePixelRatio));
      if (renderer.getPixelRatio() !== ratio) {
        renderer.setPixelRatio(ratio);
        runtime._resize(true);
      }
      onVisibleChange();
    }
    function onLoaded() {
      ready = true;
      updateResolution();
    }
    viewer.addEventListener("load-complete", onLoaded);
    window.addEventListener("pointerdown", onPointer, { capture: true, passive: true });
    window.addEventListener("pointermove", onPointer, { capture: true, passive: true });
    window.addEventListener("scroll", pause, { passive: true });
    window.addEventListener("resize", updateResolution);
    document.addEventListener("visibilitychange", onVisibleChange);
    target.appendChild(viewer);

    let script = document.querySelector<HTMLScriptElement>(
      "script[data-portfolio-spline]",
    );
    const onError = () => {
      if (script) script.dataset.failed = "true";
      setFailed(true);
    };
    if (script?.dataset.failed === "true") setFailed(true);
    if (!customElements.get("spline-viewer") && !script) {
      script = document.createElement("script");
      script.type = "module";
      script.src = viewerScript;
      script.dataset.portfolioSpline = "true";
      script.addEventListener("error", onError);
      document.head.appendChild(script);
    } else {
      script?.addEventListener("error", onError);
    }
    return () => {
      pause();
      viewer.removeEventListener("load-complete", onLoaded);
      window.removeEventListener("pointerdown", onPointer, true);
      window.removeEventListener("pointermove", onPointer, true);
      window.removeEventListener("scroll", pause);
      window.removeEventListener("resize", updateResolution);
      document.removeEventListener("visibilitychange", onVisibleChange);
      script?.removeEventListener("error", onError);
      viewer.remove();
    };
  }, [sceneUrl]);

  return (
    <div className={className} ref={container}>
      {failed && (
        <p className="scene-error" role="status">
          Nền 3D chưa tải được. Tải lại trang để thử, hoặc chọn tắt nền 3D.
        </p>
      )}
    </div>
  );
}
