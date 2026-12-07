const app = document.getElementById("app");
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";
const aiBaseUrl = import.meta.env.VITE_AI_BASE_URL || "http://localhost:8000/api/ai";

app.innerHTML = `
  <main style="font-family: system-ui, sans-serif; max-width: 720px; margin: 48px auto; padding: 0 16px;">
    <h1>Hệ Thống Quản Lý ĐATN Tích Hợp Mô Phỏng &amp; Đánh Giá Bảo Vệ (LLM &amp; RAG)</h1>
    <p>Khung giao diện nền (Sprint 1 — WBS 1.1.2) cho nhóm <code>nhom01-66httt1</code>.</p>
    <ul>
      <li><strong>Core Web API:</strong> <code>${apiBaseUrl}</code></li>
      <li><strong>AI / RAG Service:</strong> <code>${aiBaseUrl}</code></li>
    </ul>
  </main>
`;
