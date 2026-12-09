import { useEffect, useRef, useState } from "react";

interface SplineViewerProps {
  sceneUrl: string;
  className?: string;
}

const viewerScript =
  "https://unpkg.com/@splinetool/viewer@1.9.28/build/spline-viewer.js";

export function SplineViewer({ sceneUrl, className = "" }: SplineViewerProps) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const target = container.current;
    if (!target) return;
    setFailed(false);
    const viewer = document.createElement("spline-viewer");
    viewer.setAttribute("url", sceneUrl);
    viewer.setAttribute("background", "transparent");
    viewer.setAttribute("events-target", "global");
    viewer.setAttribute("aria-hidden", "true");
    viewer.style.cssText = "display:block;width:100%;height:100%;";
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
