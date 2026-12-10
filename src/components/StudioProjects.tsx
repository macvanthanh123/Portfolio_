import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Database,
  ExternalLink,
  FileText,
  Github,
  Layers,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";
import {
  EVALUATION_SLIDES,
  PROFILE,
  RAG_NODES,
  YOLO_METRICS,
  YOLO_VIEWS,
} from "../data/portfolioData";
import {
  RevealBlock,
  SpotlightSurface,
} from "./MotionPrimitives";

const EASE_STUDIO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface LightboxPayload {
  src: string;
  alt: string;
  caption: string;
}

const RAG_ICONS = [FileText, Layers, Database, Sparkles];

export function StudioProjects() {
  const prefersReduced = useReducedMotion();
  const [evalIndex, setEvalIndex] = useState(0);
  const [yoloIndex, setYoloIndex] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);
  const [ragStep, setRagStep] = useState<number>(0);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  const activeEval = EVALUATION_SLIDES[evalIndex];
  const activeYolo = YOLO_VIEWS[yoloIndex];
  const activeRagNode = RAG_NODES[ragStep];

  // Preload tab images so switching charts/diagrams feels instant
  useEffect(() => {
    const urls = [
      ...EVALUATION_SLIDES.map((s) => s.image),
      ...YOLO_VIEWS.map((v) => v.image),
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (lightbox) lightboxRef.current?.showModal();
  }, [lightbox]);

  return (
    <section
      id="projects"
      className="projects-section section-space dot-grid-bg"
      aria-labelledby="projects-title"
    >
      <div className="wrap">
        <RevealBlock>
          <div className="section-heading">
            <h2 id="projects-title">
              Dự án mình
              <br />
              đã thực hiện.
            </h2>
            <p>Đánh giá ứng dụng AI, nhận diện lửa và khói, tra cứu luật thuế.</p>
          </div>
        </RevealBlock>

        {/* Project 1: AI Evaluation Platform */}
        <RevealBlock className="project-block">
          <SpotlightSurface as="article" className="project-showcase">
            <div className="project project-evaluation">
              <div className="project-copy">
                <div className="project-meta-row">
                  <span className="project-pill">AI Evaluation</span>
                  <span className="project-org">VinSmart Future</span>
                </div>
                <h3>Đánh giá chất lượng ứng dụng AI.</h3>
                <p>
                  Tham gia phát triển nền tảng tự động kiểm thử Chatbot, RAG và
                  AI Agent trong vai trò AI Engineer Intern.
                </p>
                <p>
                  Phần việc của mình gồm quản lý Golden Dataset, triển khai chỉ
                  số đánh giá tùy chỉnh với LLM-as-a-Judge, kiểm thử hồi quy và
                  theo dõi hiệu năng giữa các phiên bản mô hình.
                </p>
                <ul className="tags" aria-label="Công nghệ">
                  {[
                    "Python",
                    "FastAPI",
                    "PostgreSQL",
                    "Docker",
                    "LLM-as-a-Judge",
                  ].map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="studio-frame eval-frame">
                <div className="frame-toolbar">
                  <div
                    className="segmented-tabs"
                    role="tablist"
                    aria-label="Chọn sơ đồ đánh giá AI"
                  >
                    {EVALUATION_SLIDES.map((slide, idx) => {
                      const selected = idx === evalIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          className={selected ? "seg-tab is-active" : "seg-tab"}
                          onClick={() => setEvalIndex(idx)}
                        >
                          {selected && (
                            <motion.span
                              layoutId="eval-slide-tab"
                              className="seg-tab-bg"
                              transition={
                                prefersReduced
                                  ? { duration: 0 }
                                  : {
                                      type: "spring",
                                      stiffness: 420,
                                      damping: 34,
                                    }
                              }
                            />
                          )}
                          <span className="seg-tab-label">{slide.tabLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="eval-stage">
                  <AnimatePresence mode="wait">
                    <motion.figure
                      key={activeEval.id}
                      className="eval-slide-figure"
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.16, ease: EASE_STUDIO }}
                    >
                      <img
                        className="project-preview"
                        src={activeEval.image}
                        alt={activeEval.alt}
                        width={activeEval.width}
                        height={activeEval.height}
                      />
                      <figcaption className="frame-caption">
                        <span>{activeEval.caption}</span>
                        <button
                          type="button"
                          className="frame-zoom-btn"
                          aria-label={`Phóng to ảnh: ${activeEval.caption}`}
                          onClick={() => setLightbox({
                            src: activeEval.image,
                            alt: activeEval.alt,
                            caption: activeEval.caption,
                          })}
                        >
                          <Maximize2 size={14} aria-hidden="true" />
                          Phóng to
                        </button>
                      </figcaption>
                    </motion.figure>
                  </AnimatePresence>
                  <p className="evaluation-note">
                    Slide minh họa quy trình; không phải báo cáo kết quả thực nghiệm.
                  </p>
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </RevealBlock>

        {/* Project 2: Fire & Smoke Detection (YOLO Telemetry Studio) */}
        <RevealBlock className="project-block">
          <SpotlightSurface as="article" className="project-showcase">
            <div className="project project-vision">
              <div className="studio-frame vision-frame">
                <div className="frame-toolbar">
                  <div
                    className="segmented-tabs"
                    role="tablist"
                    aria-label="Chọn biểu đồ huấn luyện YOLO"
                  >
                    {YOLO_VIEWS.map((view, idx) => {
                      const selected = idx === yoloIndex;
                      return (
                        <button
                          key={view.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          className={selected ? "seg-tab is-active" : "seg-tab"}
                          onClick={() => setYoloIndex(idx)}
                        >
                          {selected && (
                            <motion.span
                              layoutId="yolo-view-tab"
                              className="seg-tab-bg"
                              transition={
                                prefersReduced
                                  ? { duration: 0 }
                                  : {
                                      type: "spring",
                                      stiffness: 420,
                                      damping: 34,
                                    }
                              }
                            />
                          )}
                          <span className="seg-tab-label">{view.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="frame-meta-label">YOLOv8 · 50 epochs</span>
                </div>

                <div className="vision-chart-wrap">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeYolo.id}
                      className="vision-chart-panel"
                      initial={prefersReduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReduced ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.16, ease: EASE_STUDIO }}
                    >
                      <img className="project-preview" src={activeYolo.image} alt={activeYolo.alt} />
                      <div className="frame-caption">
                        <span>{activeYolo.caption}</span>
                        <button
                          type="button"
                          className="frame-zoom-btn"
                          aria-label={`Phóng to ảnh: ${activeYolo.caption}`}
                          onClick={() => setLightbox({
                            src: activeYolo.image,
                            alt: activeYolo.alt,
                            caption: activeYolo.caption,
                          })}
                        >
                          <Maximize2 size={14} aria-hidden="true" />
                          Phóng to
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="project-metrics">
                  {YOLO_METRICS.map((metric) => (
                    <div key={metric.label} className="metric-cell">
                      <strong className="tabular-nums">
                        {metric.prefix}{metric.target.toFixed(metric.decimals).replace(".", ",")}{metric.suffix}
                      </strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="project-copy">
                <div className="project-meta-row">
                  <span className="project-pill">Computer Vision</span>
                  <span className="project-org">YOLOv8</span>
                </div>
                <h3>Nhận diện lửa &amp; khói.</h3>
                <p>
                  Xây dựng pipeline xử lý dữ liệu và fine-tune YOLO để phát hiện
                  lửa, khói trong hình ảnh và video.
                </p>
                <p>
                  Đánh giá bằng Precision, Recall, F1-score và Confusion Matrix;
                  phân tích lỗi nhận diện để cải thiện mô hình.
                </p>
                <ul className="tags" aria-label="Công nghệ">
                  {["Python", "PyTorch", "YOLO", "OpenCV", "Roboflow"].map(
                    (tag) => (
                      <li key={tag}>{tag}</li>
                    ),
                  )}
                </ul>
                <a
                  href={YOLO_VIEWS[0].image}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link project-action-link"
                >
                  <span>Xem kết quả huấn luyện</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </SpotlightSurface>
        </RevealBlock>

        {/* Project 3: Chatbot luật thuế Việt Nam · RAG Architecture */}
        <RevealBlock className="project-block">
          <SpotlightSurface as="article" className="project-showcase">
            <div className="project project-rag">
              <div className="project-copy">
                <div className="project-meta-row">
                  <span className="project-pill">RAG System</span>
                  <span className="project-org">VietLawBot</span>
                </div>
                <h3>
                  Chatbot luật thuế
                  <br />
                  Việt Nam.
                </h3>
                <p>
                  Phát triển chatbot hỏi đáp dựa trên văn bản pháp luật, kết hợp
                  tìm kiếm vector với Gemini LLM.
                </p>
                <p>
                  Tự động hóa tải lên và xử lý tài liệu phục vụ tra cứu luật
                  thuế; kết nối backend FastAPI với giao diện Streamlit và
                  React.
                </p>
                <ul className="tags" aria-label="Công nghệ">
                  {[
                    "FastAPI",
                    "PostgreSQL",
                    "Gemini API",
                    "Embeddings",
                    "Docker",
                    "React",
                    "Streamlit",
                  ].map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a
                  href={`${PROFILE.github}/VietLawBot`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link project-action-link"
                >
                  <Github size={17} aria-hidden="true" />
                  <span>Xem mã nguồn</span>
                </a>
              </div>

              <div className="studio-frame rag-frame">
                <div className="frame-toolbar">
                  <span className="frame-heading-label">
                    Kiến trúc luồng xử lý RAG
                  </span>
                  <span className="frame-meta-label">
                    Chọn từng bước để xem chi tiết
                  </span>
                </div>

                <div
                  className="rag-pipeline-grid"
                  role="region"
                  aria-label="Sơ đồ kiến trúc RAG"
                >
                  {RAG_NODES.map((node, idx) => {
                    const Icon = RAG_ICONS[idx];
                    const isActive = idx === ragStep;
                    const isPassed = idx < ragStep;
                    return (
                      <div key={node.id} className="rag-node-slot">
                        <motion.button
                          type="button"
                          className={`rag-node ${isActive ? "is-active" : ""} ${
                            isPassed ? "is-passed" : ""
                          }`}
                          onClick={() => setRagStep(idx)}
                          whileHover={prefersReduced ? undefined : { y: -2 }}
                          whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                          aria-pressed={isActive}
                        >
                          <div className="rag-node-head">
                            <span className="rag-node-icon" aria-hidden="true">
                              <Icon size={16} />
                            </span>
                            <span className="rag-node-step">0{idx + 1}</span>
                          </div>
                          <strong>{node.title}</strong>
                          <span>{node.subtitle}</span>
                        </motion.button>

                        {idx < RAG_NODES.length - 1 && (
                          <div className="rag-link-wire" aria-hidden="true">
                            <div className="rag-wire-base" />
                            <motion.div
                              className="rag-wire-fill"
                              initial={false}
                              animate={{
                                scaleX: idx < ragStep ? 1 : 0,
                              }}
                              transition={{ duration: 0.3, ease: EASE_STUDIO }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="rag-telemetry-bar" role="status">
                  <span className="rag-telemetry-badge">
                    Bước 0{ragStep + 1}/0{RAG_NODES.length}
                  </span>
                  <p>{activeRagNode.statusDetail}</p>
                </div>
              </div>
            </div>
          </SpotlightSurface>
        </RevealBlock>
      </div>

      {lightbox && (
        <dialog
          ref={lightboxRef}
          className="studio-lightbox"
          aria-labelledby="lightbox-caption"
          onClose={() => setLightbox(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
        >
          <div className="studio-lightbox-card">
            <div className="studio-lightbox-head">
              <p id="lightbox-caption">{lightbox.caption}</p>
              <form method="dialog">
                <button
                  type="submit"
                  className="lightbox-close-btn"
                  aria-label="Đóng cửa sổ xem ảnh"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </form>
            </div>
            <div className="studio-lightbox-media">
              <img src={lightbox.src} alt={lightbox.alt} />
            </div>
          </div>
        </dialog>
      )}
    </section>
  );
}
