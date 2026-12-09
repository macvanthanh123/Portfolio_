import { useEffect, useState } from "react";
import { ArrowRight, Check, Database, FileText, Play, Route } from "lucide-react";
import "./automation.css";

const workflows = [
  {
    name: "Kiểm thử ứng dụng AI",
    icon: Database,
    description: "Dùng bộ câu hỏi chuẩn để đánh giá phản hồi và so sánh các phiên bản mô hình.",
    steps: [
      ["Nạp Golden Dataset", "Đọc câu hỏi và câu trả lời tham chiếu."],
      ["Chạy ứng dụng AI", "Thu thập phản hồi cho từng câu hỏi."],
      ["Chấm theo tiêu chí", "Dùng LLM-as-a-Judge để đánh giá phản hồi."],
      ["Đối chiếu phiên bản", "Đánh dấu các trường hợp cần kiểm tra hồi quy."],
    ],
    result: "Báo cáo minh họa đã tổng hợp phản hồi, điểm đánh giá và các trường hợp cần xem lại.",
  },
  {
    name: "Xử lý tài liệu RAG",
    icon: FileText,
    description: "Từ tài liệu nguồn đến các đoạn có thể tìm kiếm bằng vector.",
    steps: [
      ["Nhận tài liệu", "Đọc tệp và trích xuất nội dung văn bản."],
      ["Chia đoạn", "Tách văn bản thành các đoạn và lưu thông tin nguồn."],
      ["Tạo embedding", "Chuyển từng đoạn thành vector."],
      ["Lập chỉ mục", "Lưu vector để chatbot có thể truy xuất."],
    ],
    result: "Chỉ mục minh họa đã sẵn sàng cho bước truy xuất tài liệu của chatbot.",
  },
];

export function AutomationSection() {
  const [selected, setSelected] = useState(0);
  const [completed, setCompleted] = useState(0);
  const [running, setRunning] = useState(false);
  const workflow = workflows[selected];
  const total = workflow.steps.length;
  const finished = completed === total;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setCompleted(completed + 1);
      if (completed + 1 === total) setRunning(false);
    }, 560);
    return () => window.clearTimeout(timer);
  }, [completed, running, total]);

  return (
    <section id="automation" className="automation-section section-space" aria-labelledby="automation-title">
      <div className="wrap">
        <div className="section-heading">
          <h2 id="automation-title">AI Automation</h2>
          <p>Chạy mô phỏng để khám phá cách mình tự động hóa kiểm thử AI và xử lý tài liệu.</p>
        </div>
        <div className="automation-panel">
          <div className="automation-picker" role="group" aria-label="Chọn quy trình">
            {workflows.map(({ name, icon: Icon }, index) => (
              <button
                type="button"
                key={name}
                aria-pressed={index === selected}
                onClick={() => {
                  if (index === selected) return;
                  setSelected(index);
                  setCompleted(0);
                  setRunning(false);
                }}
              >
                <Icon size={19} aria-hidden="true" />
                {name}
                <ArrowRight className="automation-picker-arrow" size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="automation-content">
            <div className="automation-run-header">
              <div>
                <h3>{workflow.name}</h3>
                <p>{workflow.description}</p>
              </div>
              <button
                type="button"
                className="button button-primary automation-run"
                disabled={running}
                onClick={() => {
                  setCompleted(0);
                  setRunning(true);
                }}
              >
                <Play size={15} aria-hidden="true" />
                {running ? "Đang chạy…" : finished ? "Chạy lại" : "Chạy mô phỏng"}
              </button>
            </div>
            <ol className="automation-steps" aria-label="Các bước xử lý">
              {workflow.steps.map(([name, detail], index) => {
                const done = index < completed;
                const active = running && index === completed;
                return (
                  <li key={name} data-state={done ? "done" : active ? "active" : "waiting"} aria-current={active ? "step" : undefined}>
                    <span className="automation-marker" aria-hidden="true">
                      {done ? <Check size={16} /> : index + 1}
                    </span>
                    <div>
                      <strong>{name}</strong>
                      <p>{detail}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="automation-status" role="status">
              <Route size={18} aria-hidden="true" />
              <div>
                <strong>{finished ? "Hoàn tất mô phỏng" : running ? `Đang xử lý bước ${completed + 1}/${total}` : "Sẵn sàng mô phỏng"}</strong>
                {finished && <p>{workflow.result}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
