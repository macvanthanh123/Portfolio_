import trainingResults from "../../image_yolo/results.png";
import prCurve from "../../image_yolo/BoxPR_curve.png";
import validationPreds from "../../image_yolo/val_batch0_pred.jpg";
import evaluationOverview from "../../image_yolo/evaluation/Ảnh ChatGPT 11_53_11 27 thg 11, 2026.png";
import evaluationWorkflow from "../../image_yolo/evaluation/Ảnh ChatGPT 11_53_45 27 thg 11, 2026.png";

export const BASE_URL = import.meta.env.BASE_URL;
export const SPLINE_SCENE_URL =
  "https://prod.spline.design/XZAsVt2CuWd7dyBL/scene.splinecode";

export const PROFILE = {
  brand: "thanh",
  fullName: "Mạc Văn Thanh",
  greeting: "Xin chào, mình là Thanh.",
  role: "AI Engineer",
  level: "Fresher",
  heroSummary:
    "Mình xây dựng ứng dụng RAG, AI Agent và chatbot; kiểm thử chất lượng AI và huấn luyện mô hình thị giác máy tính.",
  location: "Mễ Trì, Hà Nội",
  university: "Đại học Phenikaa",
  major: "Trí tuệ nhân tạo & Khoa học dữ liệu",
  englishNote: "Tiếng Anh: giao tiếp cơ bản",
  email: "macvanthanh200@gmail.com",
  github: "https://github.com/macvanthanh123",
  linkedin: "https://www.linkedin.com/in/m%E1%BA%A1c-thanh-825a93319/",
  cvHref: `${BASE_URL}cv-mac-van-thanh.pdf`,
};

export interface NavItem {
  id: string;
  label: string;
}

export const NAVIGATION: NavItem[] = [
  { id: "experience", label: "Kinh nghiệm" },
  { id: "projects", label: "Dự án" },
  { id: "about", label: "Về tôi" },
  { id: "contact", label: "Liên hệ" },
];

export const TECH_MARQUEE: string[] = [
  "PyTorch",
  "FastAPI",
  "RAG Architecture",
  "LLM-as-a-Judge",
  "YOLOv8",
  "PostgreSQL",
  "Gemini API",
  "Dify",
  "Flowise AI",
  "OpenCV",
  "Docker",
  "MCP",
];

export interface ExperienceEntry {
  company: string;
  role: string;
  project: string;
  intro: string;
  details: string[];
  stack: string[];
}

export const EXPERIENCES: ExperienceEntry[] = [
  {
    company: "VinSmart Future",
    role: "AI Engineer Intern",
    project: "AI Evaluation Platform",
    intro: "Đánh giá chất lượng ứng dụng AI một cách có hệ thống.",
    details: [
      "Phát triển nền tảng tự động kiểm thử Chatbot, RAG và AI Agent bằng LLM-as-a-Judge.",
      "Triển khai quản lý Golden Dataset và các chỉ số đánh giá tùy chỉnh để đo lường chất lượng, phát hiện lỗi.",
      "Xây dựng kiểm thử hồi quy và theo dõi hiệu năng giữa các phiên bản mô hình.",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "LLM", "MCP"],
  },
  {
    company: "Authentic Education Hub",
    role: "AI Engineer Fresher",
    project: "Expert System",
    intro: "Từ tài liệu thô đến ứng dụng RAG và chatbot.",
    details: [
      "Xây dựng pipeline trích xuất tài liệu, chia đoạn và lưu vector embedding; nghiên cứu thuật toán truy xuất cho RAG.",
      "Tích hợp Flowise AI, Dify và phát triển API kết nối backend cho các luồng hội thoại chatbot.",
      "Thiết kế giao diện quản trị Streamlit, đóng gói bằng Docker; gán nhãn dữ liệu và huấn luyện mô hình YOLO.",
    ],
    stack: ["RAG", "Dify", "Flowise AI", "Streamlit", "Docker", "YOLO"],
  },
  {
    company: "IDSAI Lab",
    role: "AI Engineer Intern",
    project: "Đại học Phenikaa",
    intro: "Nghiên cứu phân loại ảnh nội soi trên GastroVision.",
    details: [
      "Nghiên cứu bài toán phân loại 27 lớp trên bộ dữ liệu GastroVision gồm 8.000 ảnh nội soi.",
      "Xây dựng pipeline tiền xử lý, tăng cường dữ liệu, huấn luyện và đánh giá bằng PyTorch; kết hợp Focal Loss và Cross-Entropy để xử lý mất cân bằng dữ liệu.",
      "Phát triển công cụ quản lý thực nghiệm, trực quan hóa kết quả, giải thích dự đoán và phân tích lỗi mô hình.",
    ],
    stack: ["PyTorch", "CUDA", "OpenCV", "scikit-learn", "Pandas", "NumPy"],
  },
];

export interface EvaluationSlide {
  id: string;
  tabLabel: string;
  image: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export const EVALUATION_SLIDES: EvaluationSlide[] = [
  {
    id: "overview",
    tabLabel: "Tổng quan Eval",
    image: evaluationOverview,
    alt: "Sơ đồ xác định tiêu chí chất lượng, chấm theo tiêu chuẩn của con người và kiểm chứng lại kết quả AI",
    caption: "Từ tiêu chí chất lượng đến đánh giá và kiểm chứng lại.",
    width: 1023,
    height: 573,
  },
  {
    id: "workflow",
    tabLabel: "Quy trình 5 bước",
    image: evaluationWorkflow,
    alt: "Quy trình Eval gồm thiết lập, chuẩn bị dataset, xây dựng evaluators, đánh giá offline và online",
    caption: "Dataset và evaluators trong quy trình đánh giá offline, online.",
    width: 1031,
    height: 551,
  },
];

export interface YoloView {
  id: string;
  label: string;
  image: string;
  alt: string;
  caption: string;
}

export const YOLO_VIEWS: YoloView[] = [
  {
    id: "curves",
    label: "Training Curves",
    image: trainingResults,
    alt: "Biểu đồ loss, precision, recall và mAP qua 50 epochs huấn luyện YOLO",
    caption: "Loss, Precision, Recall và mAP qua 50 epochs huấn luyện.",
  },
  {
    id: "pr",
    label: "PR Curve",
    image: prCurve,
    alt: "Đường cong Precision-Recall đạt 0.911 mAP@0.5 (fire 0.945, smoke 0.877)",
    caption: "Precision-Recall Curve: Fire 0.945 · Smoke 0.877 · All 0.911 mAP@0.5.",
  },
  {
    id: "detections",
    label: "Detections",
    image: validationPreds,
    alt: "Kết quả dự đoán phát hiện lửa và khói trên tập validation",
    caption: "Mẫu dự đoán trực quan trên tập ảnh validation.",
  },
];

export const YOLO_METRICS = [
  {
    prefix: "",
    target: 91.1,
    decimals: 1,
    suffix: "%",
    label: "mAP@50 · validation",
  },
  {
    prefix: "≈",
    target: 66,
    decimals: 0,
    suffix: "%",
    label: "mAP@50–95 · validation",
  },
  {
    prefix: "",
    target: 50,
    decimals: 0,
    suffix: "",
    label: "epochs huấn luyện",
  },
];

export interface RagNode {
  id: string;
  title: string;
  subtitle: string;
  statusDetail: string;
}

export const RAG_NODES: RagNode[] = [
  {
    id: "source",
    title: "Văn bản luật thuế",
    subtitle: "Nguồn dữ liệu pháp lý",
    statusDetail: "Trích xuất nội dung từ văn bản luật, nghị định và thông tư thuế.",
  },
  {
    id: "chunk",
    title: "Chia đoạn & embedding",
    subtitle: "Xử lý & chuẩn hóa ngữ nghĩa",
    statusDetail: "Tách điều khoản thành các đoạn có ngữ cảnh và sinh vector embedding.",
  },
  {
    id: "search",
    title: "Tìm kiếm vector",
    subtitle: "PostgreSQL · Truy xuất ngữ nghĩa",
    statusDetail: "Đối chiếu câu hỏi người dùng để truy xuất các đoạn luật liên quan nhất.",
  },
  {
    id: "gemini",
    title: "Gemini LLM",
    subtitle: "Tổng hợp câu trả lời có căn cứ",
    statusDetail: "Tạo phản hồi ngắn gọn, bám sát tài liệu pháp lý vừa truy xuất.",
  },
];

export interface SkillGroup {
  id: string;
  category: string;
  name: string;
  text: string;
  tools: string[];
}

export const SKILL_FILTERS = [
  { id: "all", label: "Tất cả" },
  { id: "ai", label: "AI & ML" },
  { id: "llm", label: "LLM & Agent" },
  { id: "backend", label: "Backend & Data" },
  { id: "ops", label: "Phân tích & MLOps" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai",
    category: "ai",
    name: "AI & Machine Learning",
    text: "Machine Learning, Deep Learning, NLP, Computer Vision, CNN",
    tools: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Hugging Face"],
  },
  {
    id: "llm",
    category: "llm",
    name: "LLM & ứng dụng",
    text: "RAG, AI Agent, chatbot, LLM-as-a-Judge, kiểm thử hồi quy",
    tools: ["Dify", "Flowise AI", "Gemini API", "MCP"],
  },
  {
    id: "backend",
    category: "backend",
    name: "Backend & dữ liệu",
    text: "Python, FastAPI, Java, C/C++, SQL",
    tools: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"],
  },
  {
    id: "ops",
    category: "ops",
    name: "Phân tích & triển khai",
    text: "Pandas, NumPy, Matplotlib, Seaborn",
    tools: ["Docker", "Git", "CI/CD với GitHub Actions"],
  },
];
