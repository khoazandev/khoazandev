export interface LocalizedText {
  en: string;
  vi: string;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectFeature {
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ArchitectureStep {
  node: string;
  detail: LocalizedText;
}

export interface StackEntry {
  layer: LocalizedText;
  tech: string;
  reason: LocalizedText;
}

export interface CommandSnippet {
  title: LocalizedText;
  code: string;
  note?: LocalizedText;
}

export interface UsageStep {
  title: LocalizedText;
  desc: LocalizedText;
}

export interface ProjectDetail {
  slug: string;
  title: string;
  featured: boolean;
  category: LocalizedText;
  status: LocalizedText;
  role: LocalizedText;
  tagline: LocalizedText;
  cardDesc: LocalizedText;
  cardHighlights: LocalizedText[];
  tech: string[];
  searchTitle: LocalizedText;
  searchSubtitle: LocalizedText;
  accent: string;
  preview?: string;
  github?: string;
  secondaryGithub?: {
    url: string;
    label: LocalizedText;
  };
  live?: string;
  release?: string;
  releaseLabel?: LocalizedText;
  releaseShort?: string;
  metrics: ProjectMetric[];
  problem: LocalizedText;
  solution: LocalizedText;
  features: ProjectFeature[];
  architectureFlow: ArchitectureStep[];
  stack: StackEntry[];
  engineeringHighlights: LocalizedText[];
  prerequisites: LocalizedText[];
  commands: CommandSnippet[];
  walkthrough: UsageStep[];
  tips: LocalizedText[];
}

export const PROJECT_FILTER_TECHS = [
  "All",
  "Next.js",
  "React.js",
  "TypeScript",
  "Zustand",
  "TailwindCSS",
  "Gemini AI SDK",
  "Electron",
  "Rust",
  "Node.js",
  "FastAPI",
  "Spring Boot",
] as const;

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: "smarthire",
    title: "SmartHire – Recruitment Platform",
    featured: true,
    category: {
      en: "Flagship Web App · ATS",
      vi: "Dự án Trọng điểm · ATS",
    },
    status: {
      en: "Live Demo Ready",
      vi: "Có Live Demo",
    },
    role: {
      en: "Frontend Developer (Team of 5) · Dec 2024 – Jun 2025",
      vi: "Frontend Developer (Nhóm 5 người) · 12/2024 – 06/2025",
    },
    tagline: {
      en: "Glassmorphic Applicant Tracking System connecting Job Seekers and Employers with Kanban pipelines and an AI CV Studio.",
      vi: "Nền tảng tuyển dụng & quản lý ứng viên hiện đại kết nối ứng viên và nhà tuyển dụng với Kanban kéo-thả và AI CV Studio.",
    },
    cardDesc: {
      en: "Online recruitment & applicant management platform featuring pixel-perfect Figma-to-Next.js interfaces, drag-and-drop Kanban pipeline tracking, and a live-preview CV Builder.",
      vi: "Nền tảng Tuyển dụng & Quản lý Ứng viên trực tuyến: xây dựng toàn bộ giao diện ứng viên & nhà tuyển dụng từ Figma, bảng Kanban kéo-thả và module CV Builder xem trước trực tiếp.",
    },
    cardHighlights: [
      {
        en: "Drag-and-drop Kanban & Live CV Builder (React Hook Form + Zod)",
        vi: "Bảng Kanban kéo-thả & CV Builder (React Hook Form + Zod)",
      },
      {
        en: "Global state with Zustand & Role-Based Route Guards",
        vi: "Quản lý state bằng Zustand & phân quyền Role-Based Route Guards",
      },
      {
        en: "13+ RESTful APIs via Axios with auto JWT refresh interceptors",
        vi: "Tích hợp 13+ RESTful APIs qua Axios interceptors tự làm mới JWT",
      },
    ],
    tech: ["Next.js", "TypeScript", "Zustand", "TailwindCSS", "Axios", "React Hook Form", "Zod"],
    searchTitle: {
      en: "SmartHire – Recruitment Platform",
      vi: "SmartHire – Nền tảng Tuyển dụng & Ứng tuyển",
    },
    searchSubtitle: {
      en: "Next.js · TypeScript · Zustand · Kanban · CV Builder",
      vi: "Next.js · TypeScript · Zustand · Bảng Kanban · CV Builder",
    },
    accent: "linear-gradient(135deg, rgba(0, 255, 136, 0.16), rgba(59, 130, 246, 0.14))",
    preview: "/khoazandev/project-smarthire.png",
    github: "https://github.com/khoazandev/smart-hire-web",
    secondaryGithub: {
      url: "https://github.com/khoazandev/smart-hire-backend",
      label: { en: "Backend Repo", vi: "Repo Backend" },
    },
    live: "https://khoazandev.github.io/smart-hire-web/",
    release: "https://github.com/khoazandev/smart-hire-web/releases/latest",
    releaseLabel: { en: "Release v1.0.0", vi: "Bản phát hành v1.0.0" },
    releaseShort: "v1.0",
    metrics: [
      { value: "13+ APIs", label: { en: "REST Endpoints Integrated", vi: "REST API đã tích hợp" } },
      { value: "Team of 5", label: { en: "Agile Engineering Squad", vi: "Quy mô nhóm phát triển" } },
      { value: "Kanban + CV", label: { en: "Interactive HR Studio", vi: "Kanban & CV Studio trực tiếp" } },
      { value: "JWT Refresh", label: { en: "Auto Token Rotation", vi: "Tự động làm mới Token" } },
    ],
    problem: {
      en: "Traditional job portals separate job discovery, CV formatting, and recruiter pipeline tracking into fragmented tools, causing slow screening and inconsistent candidate profiles.",
      vi: "Các cổng việc làm truyền thống tách rời phần tạo CV, ứng tuyển và bảng theo dõi ứng viên của HR, khiến quá trình sàng lọc chậm và hồ sơ thiếu đồng bộ.",
    },
    solution: {
      en: "Engineered a unified Next.js App Router portal separating public discovery, authentication, and role-protected dashboards, pairing a live-preview Zod-validated CV Studio with a drag-and-drop recruiter Kanban board.",
      vi: "Xây dựng cổng Next.js App Router thống nhất phân tách route public, xác thực và dashboard phân quyền, kết hợp CV Studio xem trước trực tiếp (Zod) cùng bảng Kanban kéo-thả cho HR.",
    },
    features: [
      {
        title: { en: "Interactive Employer Kanban", vi: "Bảng Kanban tuyển dụng kéo-thả" },
        desc: {
          en: "Drag and drop candidates smoothly across hiring stages (New → Interview → Hired) with embedded HR analytics.",
          vi: "Kéo-thả ứng viên mượt mà qua các vòng (Mới → Phỏng vấn → Trúng tuyển) kèm biểu đồ KPI tuyển dụng.",
        },
      },
      {
        title: { en: "Live-Preview CV Studio", vi: "CV Builder xem trước trực tiếp" },
        desc: {
          en: "Dynamic layout templates, React Hook Form + Zod schema validation, and PDF upload parsing into structured CV fields.",
          vi: "Nhiều mẫu CV tùy biến, kiểm tra form bằng React Hook Form + Zod và bóc tách dữ liệu từ PDF tải lên.",
        },
      },
      {
        title: { en: "Role-Based Route Groups", vi: "Phân tách Route theo vai trò" },
        desc: {
          en: "Structured Next.js route groups ((main), (auth), (dashboard)) isolating Candidate and Employer workspaces.",
          vi: "Tổ chức App Router theo nhóm ((main), (auth), (dashboard)) tách biệt hoàn toàn không gian Ứng viên và HR.",
        },
      },
      {
        title: { en: "Resilient JWT Auth Layer", vi: "Lớp xác thực JWT tự động làm mới" },
        desc: {
          en: "Zustand auth store backed by Axios interceptors for transparent access-token refresh and GitHub OAuth2 sign-in.",
          vi: "Zustand kết hợp Axios interceptors tự động gia hạn access token ngầm và hỗ trợ đăng nhập GitHub OAuth2.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "Next.js App Router",
        detail: { en: "(main) · (auth) · (dashboard) Route Groups", vi: "Nhóm route (main) · (auth) · (dashboard)" },
      },
      {
        node: "Zustand + Zod",
        detail: { en: "Auth Store & CV Form Validation", vi: "Quản lý Auth State & kiểm tra CV" },
      },
      {
        node: "Axios Interceptor",
        detail: { en: "Bearer JWT + Auto Refresh Queue", vi: "Gắn JWT & hàng đợi làm mới Token" },
      },
      {
        node: "Spring Boot API",
        detail: { en: "13+ Endpoints · Kanban · AI CV Parser", vi: "13+ API · Kanban · AI đọc CV" },
      },
    ],
    stack: [
      {
        layer: { en: "Framework", vi: "Framework" },
        tech: "Next.js (App Router) · TypeScript",
        reason: {
          en: "Clean route group isolation and Turbopack fast refresh across 5 team members.",
          vi: "Tách nhóm route rõ ràng và build/HMR tốc độ cao cho cả nhóm 5 người.",
        },
      },
      {
        layer: { en: "State & Forms", vi: "State & Form" },
        tech: "Zustand · React Hook Form · Zod",
        reason: {
          en: "Lightweight store hydration for tokens alongside strict runtime schema validation in CV Studio.",
          vi: "Lưu state gọn nhẹ cho token xác thực và kiểm tra dữ liệu chặt chẽ ở CV Studio.",
        },
      },
      {
        layer: { en: "Networking & UI", vi: "API & Giao diện" },
        tech: "Axios Interceptors · TailwindCSS",
        reason: {
          en: "Centralized 401 token-refresh recovery and consistent glassmorphism tokens from Figma.",
          vi: "Tập trung xử lý 401 refresh token một chỗ và chuyển đổi giao diện chuẩn Figma.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Implemented domain-driven features (auth, cv, employer, onboarding) with shared lib/interceptors so 5 engineers shipped concurrently without merge conflicts.",
        vi: "Tổ chức mã nguồn theo domain (auth, cv, employer, onboarding) kèm shared interceptors giúp 5 thành viên code song song ít xung đột.",
      },
      {
        en: "Built multi-stage standalone Docker support for lean production images alongside GitHub Pages static showcase deployment.",
        vi: "Cấu hình Docker multi-stage standalone cho bản production gọn nhẹ và triển khai bản demo tĩnh trên GitHub Pages.",
      },
    ],
    prerequisites: [
      { en: "Node.js 18+ & npm", vi: "Node.js 18+ & npm" },
      { en: "Optional: SmartHire Spring Boot API on port 8080", vi: "Tùy chọn: SmartHire Backend chạy tại cổng 8080" },
      { en: "Optional: Docker & Docker Compose", vi: "Tùy chọn: Docker & Docker Compose" },
    ],
    commands: [
      {
        title: { en: "Clone & Run Locally (Turbopack)", vi: "Clone & Chạy local (Turbopack)" },
        code: `git clone https://github.com/khoazandev/smart-hire-web.git
cd smart-hire-web
npm install --ignore-scripts
cp .env.docker.example .env.local
npm run dev`,
        note: {
          en: "Point NEXT_PUBLIC_API_URL in .env.local to http://localhost:8080 when running with smart-hire-backend.",
          vi: "Cấu hình NEXT_PUBLIC_API_URL=http://localhost:8080 trong .env.local nếu kết nối với smart-hire-backend.",
        },
      },
      {
        title: { en: "Run Production Container with Docker", vi: "Chạy bằng Docker Production" },
        code: `docker-compose up -d --build`,
      },
    ],
    walkthrough: [
      {
        title: { en: "Open Live Demo or Localhost", vi: "Mở Live Demo hoặc chạy Local" },
        desc: {
          en: "Visit the deployed GitHub Pages showcase or http://localhost:3000 to browse the landing page and job feed.",
          vi: "Truy cập bản demo GitHub Pages hoặc http://localhost:3000 để xem trang chủ và danh sách việc làm.",
        },
      },
      {
        title: { en: "Build or Parse a Resume (Candidate)", vi: "Tạo hoặc tải lên CV (Ứng viên)" },
        desc: {
          en: "Open Resume Studio to fill structured CV sections with instant live preview or upload a PDF for AI parsing.",
          vi: "Vào Resume Studio để nhập thông tin xem trước trực tiếp hoặc upload PDF cho hệ thống bóc tách tự động.",
        },
      },
      {
        title: { en: "Apply & Track Progress", vi: "Ứng tuyển & Theo dõi trạng thái" },
        desc: {
          en: "Submit applications directly from job cards and monitor real-time stage updates inside the candidate dashboard.",
          vi: "Nộp hồ sơ ngay trên tin tuyển dụng và theo dõi tiến trình xử lý trong dashboard ứng viên.",
        },
      },
      {
        title: { en: "Manage Kanban Pipeline (Employer)", vi: "Quản lý Kanban (Nhà tuyển dụng)" },
        desc: {
          en: "Switch to the Employer Dashboard to inspect KPI charts, open applicant drawers, and drag candidates across hiring stages.",
          vi: "Ở Dashboard HR, xem biểu đồ KPI, mở hồ sơ chi tiết và kéo-thả ứng viên qua từng giai đoạn tuyển dụng.",
        },
      },
    ],
    tips: [
      {
        en: "Pair this frontend with the SmartHire Enterprise Backend API repo for full PostgreSQL persistence and GitHub OAuth2 login.",
        vi: "Kết hợp cùng repo SmartHire Enterprise Backend API để chạy đầy đủ cơ sở dữ liệu PostgreSQL và GitHub OAuth2.",
      },
      {
        en: "Set NEXT_PUBLIC_GITHUB_CLIENT_ID in .env.local if testing OAuth2 authentication locally.",
        vi: "Điền NEXT_PUBLIC_GITHUB_CLIENT_ID trong .env.local khi kiểm thử luồng đăng nhập OAuth2 ở máy local.",
      },
    ],
  },
  {
    slug: "ielts-web",
    title: "IELTS Mock Test & AI Platform",
    featured: true,
    category: {
      en: "Flagship Web App · EdTech AI",
      vi: "Dự án Trọng điểm · EdTech AI",
    },
    status: {
      en: "Live Demo Ready",
      vi: "Có Live Demo",
    },
    role: {
      en: "Frontend Developer (Solo) · Aug 2024 – Nov 2024",
      vi: "Frontend Developer (Dự án cá nhân) · 08/2024 – 11/2024",
    },
    tagline: {
      en: "Computer-delivered IELTS simulation platform covering Listening, Reading, Writing, and Speaking with Gemini AI rubric grading.",
      vi: "Nền tảng thi thử IELTS trên máy tính đầy đủ 4 kỹ năng Nghe – Đọc – Viết – Nói kèm chấm điểm và phản hồi từ Google Gemini AI.",
    },
    cardDesc: {
      en: "Computer-delivered IELTS simulation SPA with an independent split-pane layout, browser Speaking recorder with real-time waveform visualizer, and AI Writing evaluation.",
      vi: "Ứng dụng SPA giao diện split-pane mô phỏng bài thi IELTS trên máy tính thực tế, thu âm bài thi Speaking kèm sóng âm và tích hợp AI chấm điểm Writing.",
    },
    cardHighlights: [
      {
        en: "Browser Speaking recording via MediaRecorder API & waveform",
        vi: "Thu âm Speaking bằng MediaRecorder API kèm visualizer sóng âm",
      },
      {
        en: "Async Writing Band Score JSON grading via Google Gemini AI SDK",
        vi: "Tích hợp Google Gemini AI SDK chấm điểm Writing trả về JSON",
      },
      {
        en: "Resolved audio memory leaks & unit-tested scoring with Vitest",
        vi: "Xử lý triệt để memory leak audio & viết unit test với Vitest",
      },
    ],
    tech: ["React.js", "TypeScript", "Vite", "Zustand", "TailwindCSS", "Vitest", "Gemini AI SDK", "MediaRecorder API"],
    searchTitle: {
      en: "IELTS Mock Test & AI Platform",
      vi: "IELTS Mock Test & AI Platform – Thi thử & Chấm điểm AI",
    },
    searchSubtitle: {
      en: "React.js · Vite · Gemini AI SDK · MediaRecorder API",
      vi: "React.js · Vite · Gemini AI SDK · Thu âm Speaking & Sóng âm",
    },
    accent: "linear-gradient(135deg, rgba(59, 130, 246, 0.16), rgba(168, 85, 247, 0.14))",
    preview: "/khoazandev/project-ielts.png",
    github: "https://github.com/khoazandev/IELTS_WEB",
    live: "https://khoazandev.github.io/IELTS_WEB/",
    release: "https://github.com/khoazandev/IELTS_WEB/releases/latest",
    releaseLabel: { en: "Release v1.1.0", vi: "Bản phát hành v1.1.0" },
    releaseShort: "v1.1",
    metrics: [
      { value: "4 Skills", label: { en: "Full IELTS Exam Simulation", vi: "Đầy đủ 4 kỹ năng IELTS" } },
      { value: "Gemini AI", label: { en: "Structured JSON Rubric Grading", vi: "Chấm điểm JSON theo tiêu chí" } },
      { value: "MediaRecorder", label: { en: "Live Audio Waveform Capture", vi: "Thu âm & vẽ sóng âm trực tiếp" } },
      { value: "Vitest", label: { en: "Scoring Unit Tests", vi: "Unit Test logic chấm điểm" } },
    ],
    problem: {
      en: "IELTS candidates practicing online rarely get an authentic computer-delivered split-pane layout paired with immediate, rubric-aligned feedback for Writing and Speaking.",
      vi: "Người học IELTS thường thiếu môi trường thi mô phỏng giao diện chia đôi (split-pane) giống thi thật kèm chấm chữa Writing/Speaking tức thì theo thang tiêu chí chuẩn.",
    },
    solution: {
      en: "Built a responsive React + Vite exam SPA featuring synchronized audio/reading panes, zero-leak browser Speaking recording via MediaRecorder, and structured JSON Gemini AI evaluation backed by Express + Prisma.",
      vi: "Phát triển ứng dụng thi thử React + Vite có màn hình split-pane, thu âm Speaking qua MediaRecorder không rò rỉ bộ nhớ và chấm điểm Writing/Speaking bằng Gemini AI kết hợp Express + Prisma.",
    },
    features: [
      {
        title: { en: "Split-Pane Exam Workspace", vi: "Giao diện Split-Pane chuẩn thi máy" },
        desc: {
          en: "Independent scrollable passage and question panels mirroring the real computer-delivered IELTS Reading & Listening test.",
          vi: "Hai khung đề đọc và câu hỏi cuộn độc lập, tái hiện chính xác bố cục phòng thi IELTS trên máy tính.",
        },
      },
      {
        title: { en: "Waveform Speaking Recorder", vi: "Thu âm Speaking kèm sóng âm" },
        desc: {
          en: "Uses MediaRecorder API (getUserMedia) with live audio visualization and clean useEffect track/URL disposal.",
          vi: "Sử dụng MediaRecorder API hiển thị sóng âm thời gian thực và dọn dẹp track/object URL triệt để bằng useEffect.",
        },
      },
      {
        title: { en: "Gemini AI Band Evaluation", vi: "Chấm Band Score bằng Gemini AI" },
        desc: {
          en: "Assesses essays across Task Response, Coherence, Lexical Resource, and Grammar with structured JSON feedback.",
          vi: "Đánh giá bài viết theo 4 tiêu chí IELTS (Task Response, Coherence, Lexical, Grammar) trả về JSON chi tiết.",
        },
      },
      {
        title: { en: "Admin PDF Importer & Analytics", vi: "Import đề PDF & Thống kê học tập" },
        desc: {
          en: "Includes progress charts, question bookmarks, achievement badges, and PDF test parsing inside the Admin panel.",
          vi: "Có biểu đồ tiến độ theo kỹ năng, bookmark câu hỏi, huy hiệu và công cụ Admin import đề thi từ file PDF.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "React 18 + Vite SPA",
        detail: { en: "Split-Pane Exam UI & Zustand Store", vi: "Giao diện thi Split-Pane & Zustand" },
      },
      {
        node: "MediaRecorder API",
        detail: { en: "Browser Audio Capture + Waveform", vi: "Thu âm trình duyệt + Sóng âm" },
      },
      {
        node: "Express + Prisma ORM",
        detail: { en: "JWT Auth, Attempts & MySQL Storage", vi: "Xác thực JWT, lưu bài thi MySQL" },
      },
      {
        node: "Gemini AI + R2",
        detail: { en: "Rubric JSON Grading & Audio Bucket", vi: "Chấm điểm Gemini AI & lưu audio R2" },
      },
    ],
    stack: [
      {
        layer: { en: "Frontend", vi: "Frontend" },
        tech: "React 18 · Vite · TailwindCSS · Zustand",
        reason: {
          en: "Fast client state transitions between test sections without losing timers or unsaved answers.",
          vi: "Chuyển đổi mượt giữa các phần thi mà không làm gián đoạn bộ đếm giờ hoặc mất đáp án.",
        },
      },
      {
        layer: { en: "Audio & Testing", vi: "Audio & Kiểm thử" },
        tech: "MediaRecorder API · Vitest",
        reason: {
          en: "Native browser microphone capture with automated unit tests verifying band-score calculations.",
          vi: "Thu âm trực tiếp không cần plugin ngoài kèm unit test tự động cho logic quy đổi điểm Band.",
        },
      },
      {
        layer: { en: "Backend & AI", vi: "Backend & AI" },
        tech: "Node.js · Express · Prisma (MySQL) · Gemini AI · Cloudflare R2",
        reason: {
          en: "Type-safe Prisma queries paired with S3-compatible R2 audio storage and Gemini prompt grading.",
          vi: "Truy vấn Prisma an toàn kết hợp lưu trữ audio R2 và chấm bài tự động qua Gemini AI.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Eliminated browser audio memory leaks by revoking Blob URLs and stopping MediaStream tracks in dedicated React cleanup hooks.",
        vi: "Xử lý triệt để lỗi rò rỉ bộ nhớ audio bằng cách thu hồi Blob URL và dừng MediaStream tracks đúng chu kỳ React.",
      },
      {
        en: "Designed deterministic band-score rounding utilities covered by Vitest unit tests before adding AI rubric evaluation.",
        vi: "Tách riêng module tính điểm Band và phủ unit test bằng Vitest giúp đảm bảo độ chính xác trước khi nối AI.",
      },
    ],
    prerequisites: [
      { en: "Node.js 18+ & npm", vi: "Node.js 18+ & npm" },
      { en: "MySQL Server + Google Gemini API Key (for full backend)", vi: "MySQL + Gemini API Key (khi chạy kèm backend đầy đủ)" },
      { en: "Optional: Cloudflare R2 bucket for audio uploads", vi: "Tùy chọn: Cloudflare R2 để lưu file thu âm Speaking" },
    ],
    commands: [
      {
        title: { en: "1. Clone & Start Backend (Express + Prisma)", vi: "1. Clone & Khởi chạy Backend (Express + Prisma)" },
        code: `git clone https://github.com/khoazandev/IELTS_WEB.git
cd IELTS_WEB/backend
npm install
cp .env.example .env
npx prisma generate && npx prisma db push
npm run dev`,
        note: {
          en: "Update backend/.env with your MySQL URL, Gemini API key, and R2 keys. Runs on http://localhost:5000.",
          vi: "Cập nhật MySQL URL, Gemini API key và R2 trong backend/.env. Server chạy tại http://localhost:5000.",
        },
      },
      {
        title: { en: "2. Start Frontend SPA (Vite)", vi: "2. Chạy Frontend SPA (Vite)" },
        code: `cd ../frontend
npm install
npm run dev`,
        note: {
          en: "Opens at http://localhost:5173.",
          vi: "Truy cập giao diện tại http://localhost:5173.",
        },
      },
    ],
    walkthrough: [
      {
        title: { en: "Select a Skill Mode", vi: "Chọn kỹ năng luyện thi" },
        desc: {
          en: "Open the Live Demo or localhost:5173 and choose Listening, Reading, Writing, or Speaking practice.",
          vi: "Mở Live Demo hoặc localhost:5173 rồi chọn một trong 4 kỹ năng Listening, Reading, Writing, Speaking.",
        },
      },
      {
        title: { en: "Take Timed Split-Pane Tests", vi: "Làm bài thi trên giao diện Split-Pane" },
        desc: {
          en: "Read passages on the left, answer questions on the right, and bookmark tricky items for later review.",
          vi: "Đọc đoạn văn bên trái, điền đáp án bên phải và gắn cờ đánh dấu câu hỏi khó để xem lại sau.",
        },
      },
      {
        title: { en: "Record Speaking or Submit Writing", vi: "Thu âm Speaking hoặc nộp bài Writing" },
        desc: {
          en: "Grant mic access to capture Speaking responses with real-time waveform bars, or submit essays for Gemini AI feedback.",
          vi: "Cấp quyền micro để thu âm kèm sóng âm trực quan, hoặc nộp bài Writing để nhận nhận xét chi tiết từ Gemini AI.",
        },
      },
      {
        title: { en: "Inspect Progress & Admin Panel", vi: "Theo dõi tiến độ & Quản trị" },
        desc: {
          en: "Review score trends and earned badges, or sign in as Admin to import IELTS PDF papers into tests.",
          vi: "Xem biểu đồ band điểm theo thời gian hoặc dùng trang Admin để import đề thi mới từ file PDF.",
        },
      },
    ],
    tips: [
      {
        en: "Use headphones during Speaking tests to avoid echo feedback in the browser waveform visualizer.",
        vi: "Nên đeo tai nghe khi làm bài Speaking để âm thanh thu vào micro sạch và hiển thị sóng âm chính xác hơn.",
      },
      {
        en: "The Live Demo lets you explore the exam UI immediately in the browser without configuring a local MySQL database.",
        vi: "Có thể bấm Live Demo để trải nghiệm ngay giao diện phòng thi trên trình duyệt mà không cần cài MySQL.",
      },
    ],
  },
  {
    slug: "procon-2026",
    title: "HEXUDON – Procon 2026 Rust Solver",
    featured: false,
    category: {
      en: "Competitive Systems · Pure Rust Solver",
      vi: "Hệ thống & Thuật toán · Rust thuần",
    },
    status: {
      en: "MIT Open Source · 192 Tests",
      vi: "Mã nguồn mở MIT · 192 Tests",
    },
    role: {
      en: "Systems & Algorithm Dev · Nov – Dec 2026",
      vi: "Systems & Algorithm Dev · 11 – 12/2026",
    },
    tagline: {
      en: "Zero-dependency pure Rust solver for Procon Vietnam 2026 / NAPROCK 18 (HEXUDON) featuring multi-day matheuristics, 2-PC TCP clustering, and live match automation.",
      vi: "Bộ giải Rust thuần (không crate ngoài) cho đề thi đối kháng HEXUDON – Procon Việt Nam 2026 / NAPROCK 18 với matheuristic đa ngày, cụm 2 máy TCP và tự động hóa ngày thi.",
    },
    cardDesc: {
      en: "Pure Rust (zero external crates) fleet-routing solver for Procon Vietnam 2026 / NAPROCK 18 with ALNS/SA, Chokudai beam search, 2-day lookahead, and 2-PC LAN clustering.",
      vi: "Bộ giải Rust thuần (không crate ngoài) cho Procon Việt Nam 2026 / NAPROCK 18 với ALNS/SA, tìm kiếm chùm Chokudai, xem trước 2 ngày và cụm 2 máy qua LAN TCP.",
    },
    cardHighlights: [
      {
        en: "Zero external crates (~74K LOC, 83 modules, 192 unit tests)",
        vi: "Rust std thuần không crate ngoài (~74K dòng, 83 module, 192 test)",
      },
      {
        en: "ALNS/SA, Held-Karp VRP, Chokudai beam & 2-day robust lookahead",
        vi: "ALNS/SA, Held-Karp VRP, Chokudai beam & xem trước 2 ngày chống kẹt",
      },
      {
        en: "2-PC TCP LAN cluster, 2-phase live client & 7/7 crash-free games",
        vi: "Cụm 2 máy LAN TCP, client nộp 2 pha & 7/7 ván thi thật không crash",
      },
    ],
    tech: ["Rust", "Multi-threading", "TCP Cluster", "ALNS / SA", "PowerShell", "Python"],
    searchTitle: {
      en: "HEXUDON – Procon 2026 Rust Solver",
      vi: "HEXUDON – Bộ giải Rust Procon 2026 / NAPROCK 18",
    },
    searchSubtitle: {
      en: "Pure Rust (0 Crates) · ALNS/SA · 2-PC TCP Cluster · Procon VN 2026",
      vi: "Rust thuần (0 crate) · ALNS/SA · Cụm 2 máy TCP · Procon VN 2026",
    },
    accent: "linear-gradient(135deg, rgba(245, 158, 11, 0.16), rgba(239, 68, 68, 0.12))",
    github: "https://github.com/khoazandev/Procon-2026",
    metrics: [
      { value: "0 Crates", label: { en: "Pure Rust std (~74K LOC)", vi: "Rust std thuần (~74K dòng)" } },
      { value: "192 Tests", label: { en: "Verified Rust Unit Suite", vi: "Bộ Unit Test Rust đạt chuẩn" } },
      { value: "2-PC Cluster", label: { en: "Binary TCP LAN Workers", vi: "Cụm 2 máy TCP qua LAN" } },
      { value: "7/7 Stable", label: { en: "Crash-Free Live Matches", vi: "Ván thi thật ổn định 0 crash" } },
    ],
    problem: {
      en: "In the Procon Vietnam 2026 / NAPROCK 18 HEXUDON head-to-head task, teams coordinate patrol (udon-collecting) and refuel agents on a congested hex grid under tight per-day deadlines — maximizing distinct match brands, daily brands, total udon servings, and response speed without dropping a single brand.",
      vi: "Trong đề đối kháng HEXUDON của Procon Việt Nam 2026 / NAPROCK 18, đội thi phải điều phối xe tuần tra (thu udon) và xe tiếp nhiên liệu trên lưới lục giác có tắc đường động dưới hạn thời gian chặt mỗi ngày — tối ưu lần lượt thương hiệu cả trận, thương hiệu theo ngày, tổng udon và thời gian phản hồi.",
    },
    solution: {
      en: "Engineered a zero-dependency pure Rust solver (~74K LOC across 83 modules) combining role-race fleet allocation, multi-island ALNS/SA, Held-Karp bitmask VRP, Chokudai beam search, exact set-packing stitching, and robust 3-scenario 2-day lookahead — backed by a 2-PC TCP worker cluster, a 2-phase live client, and offline LAN contest scripts.",
      vi: "Xây dựng bộ giải Rust thuần không dùng crate ngoài (~74K dòng, 83 module) kết hợp đua vai đội xe, ALNS/SA đa đảo, Held-Karp bitmask VRP, tìm kiếm chùm Chokudai, ghép cột tối ưu và xem trước 2 ngày 3 kịch bản — đi kèm cụm worker 2 máy qua TCP, client live nộp 2 pha và bộ script thi đấu LAN.",
    },
    features: [
      {
        title: { en: "Multi-Stage Matheuristic & Role Race", vi: "Matheuristic Đa tầng & Đua vai Đội xe" },
        desc: {
          en: "Parallel role-race with fuel-horizon feasibility checks, Blitz/Balanced/Eco seeds, 16-thread island ALNS/SA, Held-Karp VRP, Chokudai beam column generation, and ExactSetPackingStitcher.",
          vi: "Đua vai song song kèm kiểm tra khả thi nhiên liệu toàn trận, khởi tạo Blitz/Balanced/Eco, ALNS/SA đa đảo 16 luồng, Held-Karp VRP, sinh cột Chokudai beam và bộ ghép ExactSetPackingStitcher.",
        },
      },
      {
        title: { en: "Robust 2-Day Lookahead & Udon Refit", vi: "Xem trước 2 ngày Chống kẹt & Udon Refit" },
        desc: {
          en: "Evaluates end-of-day states across forecast, congested worst-case, and step-slack scenarios to protect next-day brands, plus terminal udon refit (+61 udon across 4-team VN maps with 0 brand loss).",
          vi: "Đánh giá trạng thái cuối ngày trên 3 kịch bản (dự báo, tắc nghẽn xấu nhất, biên bước đi) để bảo toàn thương hiệu ngày sau, kết hợp udon refit (+61 udon trên 4 bản đồ VN, 0 mất thương hiệu).",
        },
      },
      {
        title: { en: "2-PC LAN TCP Cluster & Engine Guard", vi: "Cụm 2 máy LAN TCP & Bộ bảo vệ Thương hiệu" },
        desc: {
          en: "Custom binary TCP protocol (port 9737, FNV-1a checksum) streaming day broadcasts, remote Chokudai beam columns, and next-day oracles (+3.2 daily brands on final_m1, +105 udon on VN benchmarks) plus optional external engine routing with brand-guard fallback.",
          vi: "Giao thức nhị phân TCP tự thiết kế (cổng 9737, checksum FNV-1a) phát trạng thái ngày, nhận cột tuyến và điểm oracle từ máy 2 (+3,2 thương hiệu ngày trên final_m1, +105 udon đề VN), kèm phân tuyến engine ngoài có bộ bảo vệ thương hiệu.",
        },
      },
      {
        title: { en: "2-Phase Live Client, Arena & A/B Bench Gate", vi: "Client Nộp 2 pha, Đấu trường & Cổng A/B" },
        desc: {
          en: "Submits a <5 ms Blitz baseline immediately while solving in parallel with safe retry backoff and 220 ms poll-rate floors, alongside a built-in JP/VN local server, A/B benchmark gate, and one-click LAN contest scripts.",
          vi: "Nộp ngay phương án Blitz <5 ms ở Phase 1 trong khi luồng chính tiếp tục tối ưu song song với retry an toàn và sàn thăm dò 220 ms, kèm server giả lập JP/VN cục bộ, cổng benchmark A/B và script ngày thi.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "Role Race & Seeds",
        detail: { en: "Fuel Horizon · Blitz / Balanced / Eco (<5 ms)", vi: "Chọn vai & kiểm tra xăng · Seed <5 ms" },
      },
      {
        node: "Matheuristic Core",
        detail: { en: "16-Thread ALNS/SA · HK-VRP · Chokudai Beam", vi: "ALNS/SA 16 luồng · HK-VRP · Chokudai Beam" },
      },
      {
        node: "2-PC TCP Cluster",
        detail: { en: "Remote Beam Columns & Next-Day Oracles", vi: "Cột tuyến & Oracle ngày sau từ Máy 2" },
      },
      {
        node: "2-Day Robust + Live",
        detail: { en: "Udon Refit · Brand Guard · 2-Phase Submit", vi: "Udon Refit · Bảo vệ thương hiệu · Nộp 2 pha" },
      },
    ],
    stack: [
      {
        layer: { en: "Core Solver & Concurrency", vi: "Nhân giải thuật & Song song" },
        tech: "Rust (Edition 2021, Pure std) · std::thread::scope · Fat LTO",
        reason: {
          en: "Zero third-party crate dependencies for deterministic offline builds, maximum throughput with target-cpu=native and fat LTO, and multi-threaded search up to 16 threads.",
          vi: "Không phụ thuộc bất kỳ crate ngoài nào giúp build ngoại tuyến hoàn toàn ổn định, đạt hiệu năng tối đa với fat LTO + target-cpu=native và tìm kiếm đa luồng 16 thread.",
        },
      },
      {
        layer: { en: "Cluster & Live Protocol", vi: "Cụm 2 máy & Giao thức Live" },
        tech: "Raw TCP Binary Framing (FNV-1a) · HTTP/HTTPS Match Clients",
        reason: {
          en: "Low-overhead LAN binary framing (4 MiB max payload) for 2-PC prewarming and remote columns, paired with dual JP/VN server clients honoring strict deadlines and rate limits.",
          vi: "Đóng khung nhị phân LAN siêu nhẹ cho cụm 2 máy và hai client JP/VN tuân thủ chặt hạn chót nộp bài cùng giới hạn tần suất gọi API.",
        },
      },
      {
        layer: { en: "Benchmarking & Contest Ops", vi: "Benchmark & Vận hành Ngày thi" },
        tech: "PowerShell · Bash · Python (stdlib) · Multi-Agent Workflow",
        reason: {
          en: "Reproducible A/B gate scripts (gate.sh, gatesum.py), local live smoke harness, one-click LAN contest scripts (THI.bat), and disciplined LLM-assisted research guardrails.",
          vi: "Bộ script đo A/B tái lập được (gate.sh, gatesum.py), bài test live cục bộ, bộ chạy ngày thi LAN một chạm và quy trình nghiên cứu có kiểm chứng.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Zero external crates across 83 Rust modules (~74,300 LOC) and 192 unit tests — including custom JSON parser, hex-grid simulator, HTTP/TCP transport, local mock server, and benchmark arena.",
        vi: "Viết thuần Rust std không dùng crate ngoài trên 83 module (~74.300 dòng code) và 192 unit test — tự cài đặt cả bộ phân tích JSON, mô phỏng lưới lục giác, giao vận HTTP/TCP, server giả lập và đấu trường benchmark.",
      },
      {
        en: "Ran all 7 official Procon Vietnam 2026 live matches (2026-12-10) with zero solver crashes, zero score verification mismatches, and uninterrupted 2-PC LAN worker sync on both 8-day matches (192/192 daily brands).",
        vi: "Vận hành trọn vẹn 7/7 ván thi chính thức Procon Việt Nam 2026 (10/12/2026) không crash, khớp điểm xác thực 100% với server và giữ trọn 192/192 thương hiệu ngày ở cả hai ván 8 ngày chạy cụm 2 máy.",
      },
      {
        en: "Achieved 157.9 avg daily brands on Procon 37 final_m1 with the 2-PC cluster (reaching ≥159 Tokyo KOSEN champion level in 3/7 runs) and ranked #1 or #2 across all 16 simulated 8-team VN contest maps.",
        vi: "Đạt trung bình 157,9 thương hiệu ngày trên bản đồ chung kết final_m1 bằng cụm 2 máy (chạm mốc ≥159 của đội vô địch Tokyo KOSEN ở 3/7 lượt) và xếp hạng #1 hoặc #2 trên cả 16 bản đồ mô phỏng 8 đội vòng VN.",
      },
    ],
    prerequisites: [
      {
        en: "Rustup toolchain stable-x86_64-pc-windows-gnu & LLVM-MinGW UCRT (Windows) or standard Rust cargo",
        vi: "Rustup toolchain stable-x86_64-pc-windows-gnu & LLVM-MinGW UCRT (Windows) hoặc cargo chuẩn",
      },
      {
        en: "Python 3 & Bash (for A/B benchmark gates and live-smoke scripts)",
        vi: "Python 3 & Bash (khi chạy cổng benchmark A/B và kiểm thử live-smoke)",
      },
      {
        en: "Optional: Second LAN machine for 2-PC TCP worker cluster",
        vi: "Tùy chọn: Máy thứ 2 qua mạng LAN để chạy cụm worker TCP",
      },
    ],
    commands: [
      {
        title: { en: "1. Clone, Run 192 Unit Tests & Build Release Binary", vi: "1. Clone, Chạy 192 Unit Tests & Build bản Release" },
        code: `git clone https://github.com/khoazandev/Procon-2026.git
cd Procon-2026
rust_v2\\build.ps1 -Test`,
        note: {
          en: "Builds optimized static native binary rust_v2/bin/hexudon.exe with fat LTO and zero external crates.",
          vi: "Biên dịch file thực thi tĩnh rust_v2/bin/hexudon.exe tối ưu fat LTO + native CPU không cần crate ngoài.",
        },
      },
      {
        title: { en: "2. Run Local JP Arena Benchmark & Live Smoke Test", vi: "2. Chạy Đấu trường Benchmark & Kiểm thử Server Live" },
        code: `.\\rust_v2\\bin\\hexudon.exe bench-jp --maps final_m1
bash tools/bench/live-smoke.sh`,
      },
      {
        title: { en: "3. Connect Machine 2 Worker (Optional 2-PC Cluster)", vi: "3. Kết nối Worker Máy 2 (Cụm 2 máy TCP)" },
        code: `# On Machine 2 (LAN)
hexudon worker --connect <PC1_IP>:9737 --threads 16`,
        note: {
          en: "Start Machine 1 with --cluster-bind 0.0.0.0:9737 during live matches to stream remote Chokudai beam columns and next-day oracles.",
          vi: "Khởi chạy máy 1 kèm --cluster-bind 0.0.0.0:9737 khi thi live để nhận cột tuyến và điểm oracle ngày kế tiếp từ máy 2.",
        },
      },
    ],
    walkthrough: [
      {
        title: { en: "Build & Verify Zero-Crate Binary", vi: "Biên dịch & Kiểm thử bộ Unit Test" },
        desc: {
          en: "Run rust_v2\\build.ps1 -Test to verify all 192 Rust unit tests and compile the native static executable rust_v2/bin/hexudon.exe.",
          vi: "Chạy rust_v2\\build.ps1 -Test để kiểm chứng toàn bộ 192 unit test Rust và biên dịch file thực thi rust_v2/bin/hexudon.exe.",
        },
      },
      {
        title: { en: "Benchmark on Official Procon 37 & VN Mock Maps", vi: "Benchmark trên bản đồ Procon 37 & mô phỏng VN" },
        desc: {
          en: "Execute hexudon bench-jp --maps final_m1 or run tools/bench/gate.sh to compare candidate builds against baselines with early brand-loss detection.",
          vi: "Chạy hexudon bench-jp --maps final_m1 hoặc tools/bench/gate.sh để đối chứng A/B hai bản build và phát hiện sớm lỗi mất thương hiệu.",
        },
      },
      {
        title: { en: "Simulate Live Match Flow Locally", vi: "Giả lập luồng thi đấu Live cục bộ" },
        desc: {
          en: "Run tools/bench/live-smoke.sh to spin up the built-in mock match server and verify 2-phase submission, margin deadlines, and score parity.",
          vi: "Chạy tools/bench/live-smoke.sh để dựng server thi giả lập cục bộ và kiểm tra nộp bài 2 pha, biên thời gian và khớp điểm.",
        },
      },
      {
        title: { en: "Scale to 2-PC LAN Cluster & Contest Automation", vi: "Mở rộng cụm 2 máy LAN & Chạy ngày thi" },
        desc: {
          en: "Configure tools/contest/contest.local.json from the template, launch hexudon worker on Machine 2, and start live matches via THI.bat or hexudon play.",
          vi: "Tạo tools/contest/contest.local.json từ file mẫu, khởi động hexudon worker trên máy 2 và chạy trận thật qua THI.bat hoặc hexudon play.",
        },
      },
    ],
    tips: [
      {
        en: "Never build or run tests while executing timed A/B benchmarks — CPU contention skews real-time solver budgets.",
        vi: "Không build hoặc chạy test song song khi đang đo benchmark A/B theo thời gian thực để tránh tranh chấp CPU làm lệch kết quả.",
      },
      {
        en: "An external planner (e.g., Akashi C013, not bundled due to upstream license) can optionally be plugged in via --engine <EXE> with built-in brand-guard fallback.",
        vi: "Có thể gắn thêm engine ngoài (ví dụ C013 của Akashi, không đóng gói sẵn do bản quyền) qua cờ --engine <EXE> kèm cơ chế tự bảo vệ thương hiệu.",
      },
    ],
  },
  {
    slug: "axiom",
    title: "Axiom – Enterprise Meeting OS",
    featured: false,
    category: {
      en: "Full-Stack DX-OS · WebRTC & AI",
      vi: "Full-Stack DX-OS · WebRTC & AI",
    },
    status: {
      en: "35 Pytest Passed",
      vi: "35 Pytest Passed",
    },
    role: {
      en: "Full-Stack Engineer · 2026",
      vi: "Full-Stack Engineer · 2026",
    },
    tagline: {
      en: "High-security on-premise Digital Enterprise Operating System for disciplined, AI-assisted WebRTC meetings.",
      vi: "Hệ điều hành phòng họp doanh nghiệp on-premise bảo mật cao tích hợp LiveKit WebRTC, Agenda Gate và AI trích xuất biên bản.",
    },
    cardDesc: {
      en: "On-premise enterprise meeting OS with Next.js 16, FastAPI, LiveKit WebRTC camera effects, Agenda Gates, and AI pipelines.",
      vi: "Hệ điều hành phòng họp on-premise với Next.js 16, FastAPI, LiveKit WebRTC làm mờ/nền ảo camera, Agenda Gate & AI.",
    },
    cardHighlights: [
      {
        en: "LiveKit WebRTC with camera blur & virtual backgrounds",
        vi: "LiveKit WebRTC kèm làm mờ & nền ảo camera thời gian thực",
      },
      {
        en: "Live RAG overview, STT translation & task extractors",
        vi: "Live RAG overview, dịch STT & AI trích xuất task/quyết định",
      },
      {
        en: "35 automated backend tests & Docker/K8s deployment",
        vi: "35 bài test backend tự động & triển khai Docker/K8s",
      },
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Zustand", "FastAPI", "LiveKit"],
    searchTitle: {
      en: "Axiom – Enterprise Meeting OS",
      vi: "Axiom – Hệ điều hành Phòng họp Doanh nghiệp",
    },
    searchSubtitle: {
      en: "Next.js 16 · FastAPI · LiveKit WebRTC · Live RAG · Camera Effects",
      vi: "Next.js 16 · FastAPI · LiveKit WebRTC · Live RAG · Hiệu ứng Camera",
    },
    accent: "linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(16, 185, 129, 0.08))",
    metrics: [
      { value: "Next 16 + FastAPI", label: { en: "Modern Async Stack", vi: "Kiến trúc Async hiện đại" } },
      { value: "LiveKit WebRTC", label: { en: "Camera Blur & Virtual BG", vi: "Làm mờ & Nền ảo Camera" } },
      { value: "35 Tests", label: { en: "Pytest TDD Backend Suite", vi: "Bộ test Backend Pytest" } },
      { value: "VPC / K8s", label: { en: "On-Premise Sovereignty", vi: "Triển khai On-Premise" } },
    ],
    problem: {
      en: "Corporate meetings often start without clear agendas, scatter notes across tools, and expose confidential audio/transcripts to third-party cloud SaaS vendors.",
      vi: "Các cuộc họp doanh nghiệp thường thiếu agenda rõ ràng, ghi chú phân tán và buộc dữ liệu âm thanh nội bộ phải đi qua dịch vụ cloud bên thứ ba.",
    },
    solution: {
      en: "Built Axiom (H-P-D-I: Human, Process, Data, Intelligence): self-hosted LiveKit WebRTC rooms gated by ≥20-char agendas, live camera background processing, real-time RAG overview, and local Whisper/Llama-3 AI extractors.",
      vi: "Phát triển Axiom theo kiến trúc H-P-D-I: phòng họp LiveKit tự chủ hạ tầng chỉ cho tạo khi có agenda ≥20 ký tự, xử lý nền ảo camera, Live RAG và mô hình Whisper/Llama-3 nội bộ.",
    },
    features: [
      {
        title: { en: "LiveKit WebRTC & Camera Effects", vi: "Phòng họp LiveKit & Hiệu ứng Camera" },
        desc: {
          en: "Browser-native video rooms with real-time camera blur, virtual backgrounds, slim duration header, and instant invite modal.",
          vi: "Gọi video trực tiếp trên trình duyệt với làm mờ/nền ảo camera thời gian thực, đồng hồ thời lượng và modal mời họp gọn nhẹ.",
        },
      },
      {
        title: { en: "Mandatory Agenda Process Gate", vi: "Agenda Gate kiểm soát kỷ luật họp" },
        desc: {
          en: "Backend-validated gate rejects room creation unless a structured agenda of at least 20 characters is provided.",
          vi: "Backend bắt buộc nội dung agenda tối thiểu 20 ký tự trước khi cho phép khởi tạo phòng họp.",
        },
      },
      {
        title: { en: "Live RAG & AI Task Extractors", vi: "Live RAG & AI trích xuất Task/Quyết định" },
        desc: {
          en: "Streams Whisper STT translation and triggers dedicated Llama-3 Modelfiles to extract decisions and action items automatically.",
          vi: "Chạy nhận diện/dịch STT Whisper thời gian thực và dùng mô hình Llama-3 chuyên biệt tự động rút trích task và quyết định.",
        },
      },
      {
        title: { en: "On-Premise Data Sovereignty", vi: "Toàn quyền dữ liệu On-Premise" },
        desc: {
          en: "SQLite (Dev) to PostgreSQL (Prod) via SQLAlchemy + Alembic, packaged with Docker Compose and Kubernetes manifests.",
          vi: "Lưu trữ hoàn toàn trong VPC (SQLite Dev → PostgreSQL Prod qua Alembic), sẵn sàng cấu hình Docker & Kubernetes.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "Next.js 16 + LiveKit UI",
        detail: { en: "React 19 · Tailwind v4 · Camera Blur", vi: "React 19 · Tailwind v4 · Nền ảo Camera" },
      },
      {
        node: "FastAPI v1 + Agenda Gate",
        detail: { en: "Pydantic V2 & Process Validation", vi: "Kiểm duyệt Agenda ≥20 ký tự" },
      },
      {
        node: "LiveKit + Whisper STT",
        detail: { en: "WebRTC Media & Live RAG Dispatch", vi: "Truyền WebRTC & luồng Live RAG" },
      },
      {
        node: "Llama-3 + PostgreSQL",
        detail: { en: "Task/Decision Extractors in VPC", vi: "Trích xuất Task/Quyết định nội bộ" },
      },
    ],
    stack: [
      {
        layer: { en: "Frontend", vi: "Frontend" },
        tech: "Next.js 16 · React 19 · Tailwind v4 · Shadcn UI · Zustand",
        reason: {
          en: "Low-latency meeting controls with LiveKit Track Processors and Silero VAD integration.",
          vi: "Điều khiển phòng họp độ trễ thấp, tích hợp LiveKit Track Processors và nhận diện giọng nói VAD.",
        },
      },
      {
        layer: { en: "Backend & DB", vi: "Backend & CSDL" },
        tech: "FastAPI · Pydantic V2 · SQLAlchemy · Alembic · uv",
        reason: {
          en: "Strict API versioning (api/v1/), automated migrations, and sub-second dependency installs via uv.",
          vi: "Phân tách api/v1/ chặt chẽ, kiểm soát schema qua Alembic và quản lý gói Python cực nhanh bằng uv.",
        },
      },
      {
        layer: { en: "AI & Infra", vi: "AI & Hạ tầng" },
        tech: "LiveKit · Whisper · Llama-3 Modelfiles · Docker · K8s",
        reason: {
          en: "Zero external SaaS leakage — every audio frame, transcript, and decision stays inside your VPC.",
          vi: "Không rò rỉ dữ liệu ra ngoài — toàn bộ luồng thoại, phụ đề và biên bản nằm gọn trong hạ tầng doanh nghiệp.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Enforced TDD discipline with 35 pytest tests covering Process Gate rules, CRUD endpoints, single-agent dispatch, and transcript deduplication.",
        vi: "Áp dụng quy trình TDD với 35 bài test pytest cho Agenda Gate, CRUD, điều phối agent và chống trùng lặp transcript.",
      },
      {
        en: "Shipped dedicated Ollama Modelfiles (decision-extractor & task-extractor-3b) alongside Docker/K8s production configs.",
        vi: "Đóng gói sẵn Modelfiles cho Llama-3 trích xuất quyết định/task kèm file triển khai Docker & Kubernetes hoàn chỉnh.",
      },
    ],
    prerequisites: [
      { en: "Node.js 20+ & npm", vi: "Node.js 20+ & npm" },
      { en: "Python 3.12+ & uv package manager", vi: "Python 3.12+ & trình quản lý gói uv" },
      { en: "LiveKit Server (local Docker or devkey)", vi: "LiveKit Server (Docker hoặc devkey local)" },
    ],
    commands: [
      {
        title: { en: "1. Install Backend & Frontend Dependencies", vi: "1. Cài đặt Backend & Frontend" },
        code: `# Private repository — run inside your local project checkout
uv sync --all-extras
cd src/frontend && npm ci && cd ../..`,
        note: {
          en: "Source repository is private; architecture walkthrough and live demo are available on request.",
          vi: "Kho mã nguồn ở chế độ riêng tư; có thể trình diễn trực tiếp kiến trúc và demo khi trao đổi.",
        },
      },
      {
        title: { en: "2. Run Alembic Migrations & Start Servers", vi: "2. Chạy Migration & Khởi động Server" },
        code: `uv run alembic upgrade head
uv run uvicorn src.backend.main:app --reload --host 0.0.0.0 --port 8000
cd src/frontend && npm run dev`,
        note: {
          en: "Set LIVEKIT_API_KEY, LIVEKIT_API_SECRET, LIVEKIT_URL=ws://localhost:7880 in src/backend/.env and NEXT_PUBLIC_LIVEKIT_URL in src/frontend/.env.local.",
          vi: "Điền LIVEKIT_API_KEY, LIVEKIT_API_SECRET, LIVEKIT_URL=ws://localhost:7880 trong src/backend/.env và NEXT_PUBLIC_LIVEKIT_URL ở src/frontend/.env.local.",
        },
      },
      {
        title: { en: "3. Verify Backend TDD Suite", vi: "3. Chạy bộ kiểm thử TDD Backend" },
        code: `uv run pytest src/backend/test_main.py -v`,
      },
    ],
    walkthrough: [
      {
        title: { en: "Configure LiveKit & Database Env", vi: "Cấu hình biến môi trường LiveKit & DB" },
        desc: {
          en: "Create src/backend/.env (LiveKit keys + SQLite/Postgres URL) and src/frontend/.env.local, then run alembic upgrade head.",
          vi: "Tạo file src/backend/.env và src/frontend/.env.local rồi chạy alembic upgrade head để khởi tạo bảng.",
        },
      },
      {
        title: { en: "Create a Meeting via Agenda Gate", vi: "Tạo cuộc họp qua Agenda Gate" },
        desc: {
          en: "Open http://localhost:3000 and enter a clear, structured agenda (≥20 chars) so the backend Process Gate unlocks room creation.",
          vi: "Mở http://localhost:3000 và nhập agenda rõ ràng (tối thiểu 20 ký tự) để vượt qua bước kiểm duyệt tạo phòng.",
        },
      },
      {
        title: { en: "Join WebRTC Room & Camera Effects", vi: "Vào phòng họp & Bật hiệu ứng Camera" },
        desc: {
          en: "Toggle camera blur or virtual backgrounds in real time and copy the invite link directly from the meeting header modal.",
          vi: "Bật làm mờ hoặc nền ảo camera trực tiếp trong lúc gọi và sao chép link mời họp ngay trên thanh tiêu đề.",
        },
      },
      {
        title: { en: "Review Live RAG & Action Items", vi: "Theo dõi Live RAG & Task tự động" },
        desc: {
          en: "Follow live STT transcripts, query the Live RAG panel, and export extracted meeting tasks and decisions.",
          vi: "Xem phụ đề thời gian thực, tra cứu nhanh trên Live RAG và kiểm tra danh sách công việc/quyết định được AI rút trích.",
        },
      },
    ],
    tips: [
      {
        en: "Run `npm run doctor` inside src/frontend to inspect React/Next.js lint and component health.",
        vi: "Chạy `npm run doctor` trong thư mục src/frontend để kiểm tra sức khỏe React/Next.js định kỳ.",
      },
      {
        en: "Use docker-compose.prod.yml or the /k8s directory when deploying Axiom onto an internal company server.",
        vi: "Dùng docker-compose.prod.yml hoặc thư mục /k8s khi triển khai Axiom lên máy chủ nội bộ công ty.",
      },
    ],
  },
  {
    slug: "interviewbridge-ai",
    title: "InterviewBridge AI – Mock Interview Practice",
    featured: false,
    category: {
      en: "Desktop App · CLI · Agent Skill",
      vi: "App Desktop · CLI · Agent Skill",
    },
    status: {
      en: "v1.0.0 Released",
      vi: "Đã phát hành v1.0.0",
    },
    role: {
      en: "Creator & AI Engineer · Nov 2026",
      vi: "Tác giả & AI Engineer · 11/2026",
    },
    tagline: {
      en: "Bilingual (EN → VI) AI mock interview practice tool with CV + JD-tailored questions, real-time captions/translation, and B1–B2 speaking prompts.",
      vi: "Công cụ luyện phỏng vấn song ngữ Anh → Việt với AI: câu hỏi bám sát CV + JD, phụ đề/dịch thời gian thực và gợi ý câu trả lời B1–B2 để tập nói.",
    },
    cardDesc: {
      en: "Bilingual (EN → VI) AI mock interview practice app (Electron, npx CLI & Agent Skill) with CV + JD questions, offline GPU captions/translation, and B1–B2 speaking drills.",
      vi: "Công cụ luyện phỏng vấn song ngữ (EN → VI) với AI (app Electron, npx CLI & Agent Skill): câu hỏi bám theo CV + JD, phụ đề/dịch GPU offline và gợi ý B1–B2 để tập nói.",
    },
    cardHighlights: [
      {
        en: "Offline GPU CTranslate2 (faster-whisper + NLLB-200) real-time EN → VI captions",
        vi: "Phụ đề & dịch EN → VI thời gian thực bằng GPU CTranslate2 offline (faster-whisper + NLLB-200)",
      },
      {
        en: "CV + JD practice questions, 31-topic HR drill bank & B1–B2 speaking prompts",
        vi: "Câu hỏi luyện tập bám CV + JD, 31 chủ đề HR & gợi ý trả lời B1–B2 để tập nói",
      },
      {
        en: "Windows .exe installer (v1.0), npx CLI & Agent Skill",
        vi: "Bộ cài Windows .exe (v1.0), npx CLI & Agent Skill",
      },
    ],
    tech: ["Electron", "Node.js", "Python", "CTranslate2", "Gemini AI SDK", "llama.cpp"],
    searchTitle: {
      en: "InterviewBridge AI – Mock Interview Practice",
      vi: "InterviewBridge AI – Luyện Phỏng vấn Song ngữ AI",
    },
    searchSubtitle: {
      en: "Mock Interview Practice · Electron · GPU CTranslate2 · CLI · v1.0.0",
      vi: "Luyện phỏng vấn CV+JD · Electron · GPU CTranslate2 · CLI · v1.0",
    },
    accent: "linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(59, 130, 246, 0.12))",
    metrics: [
      { value: "31 HR Drills", label: { en: "Instant CV+JD Practice Bank", vi: "31 chủ đề luyện tập CV+JD" } },
      { value: "GPU Offline", label: { en: "CTranslate2 + NLLB-200", vi: "CTranslate2 CUDA + NLLB-200" } },
      { value: "4 Installers", label: { en: ".exe · npx · PS1 · Source", vi: ".exe · npx · PS1 · Mã nguồn" } },
      { value: "v1.0.0", label: { en: "Windows 11 Ready", vi: "Đóng gói chuẩn Windows 11" } },
    ],
    problem: {
      en: "Non-native developers preparing for English HR and technical interviews often struggle to follow fast spoken questions during mock practice and turn their real CV/JD experience into concise B1–B2 spoken answers.",
      vi: "Lập trình viên Việt Nam khi luyện phỏng vấn tiếng Anh thường gặp khó trong việc nghe hiểu câu hỏi tốc độ cao và chuyển hóa kinh nghiệm thật trong CV thành câu trả lời B1–B2 ngắn gọn, đúng trọng tâm JD.",
    },
    solution: {
      en: "Built a bilingual EN → VI AI mock interview practice suite (Electron desktop app, CLI & Agent Skill) pairing an offline GPU CTranslate2 real-time caption/translation pipeline (faster-whisper + idiom-aware NLLB-200) with a CV + JD Studio that tailors practice questions and B1–B2 speaking suggestions strictly to the learner's real background.",
      vi: "Xây dựng bộ công cụ luyện phỏng vấn song ngữ EN → VI với AI (app Electron, CLI & Agent Skill), kết hợp pipeline GPU CTranslate2 chạy offline (faster-whisper + NLLB-200) để hiện phụ đề/dịch thời gian thực và CV + JD Studio tạo câu hỏi luyện tập cùng gợi ý trả lời B1–B2 bám sát hồ sơ thật.",
    },
    features: [
      {
        title: { en: "Real-Time Offline GPU Captions & Translation", vi: "Phụ đề & Dịch EN → VI GPU Offline Thời gian thực" },
        desc: {
          en: "Local faster-whisper CUDA seeded with CV/JD initial_prompt keywords plus idiom-aware NLLB-200 EN → VI translation on 127.0.0.1:8989 for low-latency mock practice captions.",
          vi: "Nhận diện giọng nói tiếng Anh bằng faster-whisper CUDA nạp sẵn từ khóa CV/JD và dịch thành ngữ sang tiếng Việt thời gian thực trên GPU offline để hỗ trợ nghe hiểu khi luyện tập.",
        },
      },
      {
        title: { en: "CV + JD Practice Studio & B1–B2 Prompts", vi: "CV + JD Studio & Gợi ý Tập nói B1–B2" },
        desc: {
          en: "Imports .pdf, .docx, .txt, and .md resumes/JDs plus HR quick facts to generate tailored mock questions and concise, factual B1–B2 talking points for speaking practice.",
          vi: "Nạp trực tiếp file CV/JD (.pdf, .docx, .txt, .md) cùng thông tin HR để sinh câu hỏi luyện phỏng vấn bám sát vị trí và gợi ý 2–4 ý tiếng Anh B1–B2 dễ tập nói, không bịa đặt.",
        },
      },
      {
        title: { en: "31-Topic HR Drill Bank + Hybrid AI Coach", vi: "Bộ 31 Chủ đề Luyện HR + Hybrid AI" },
        desc: {
          en: "Instant CV-grounded speaking templates across 31 common HR practice topics, backed by Google Gemini AI SDK, Groq, local Vulkan llama.cpp, or Ollama.",
          vi: "Kho mẫu luyện nói bám sát CV cho 31 nhóm câu hỏi HR phổ biến (phản hồi tức thì), kết hợp Google Gemini AI SDK, Groq, llama.cpp GPU Vulkan hoặc Ollama cục bộ.",
        },
      },
      {
        title: { en: "Desktop .exe + npx CLI + Agent Skill", vi: "App .exe + npx CLI + Agent Skill" },
        desc: {
          en: "Ships as an Electron Windows installer, an interactive npx CLI console, a 1-line PowerShell installer, and a reusable coding-agent Skill.",
          vi: "Cung cấp 4 kênh cài đặt: bộ cài Electron .exe, CLI tương tác qua npx, script PowerShell 1 dòng và Agent Skill cho AI coding tools.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "Practice Audio + VAD",
        detail: { en: "Mock Session Audio & Voice Activity Detection", vi: "Âm thanh phiên luyện tập & lọc khoảng lặng VAD" },
      },
      {
        node: "GPU CTranslate2",
        detail: { en: "faster-whisper CUDA + NLLB-200", vi: "Phụ đề & dịch EN→VI offline" },
      },
      {
        node: "CV + JD Studio",
        detail: { en: "Grounded Context & Mock Questions", vi: "Ngữ cảnh CV + JD & câu hỏi luyện tập" },
      },
      {
        node: "Drill Bank / Hybrid AI",
        detail: { en: "Gemini / llama.cpp → B1–B2 Speaking Prompts", vi: "Gemini / llama.cpp → Gợi ý tập nói B1–B2" },
      },
    ],
    stack: [
      {
        layer: { en: "Desktop & CLI", vi: "Desktop & CLI" },
        tech: "Electron 30 · Node.js · PowerShell · Electron Forge",
        reason: {
          en: "Cross-process audio/LLM streaming for mock practice sessions with packaged Windows .exe setup and interactive CLI control panel.",
          vi: "Xử lý luồng âm thanh/LLM cho phiên luyện phỏng vấn, đóng gói bộ cài Windows .exe mượt mà kèm bảng điều khiển CLI tương tác.",
        },
      },
      {
        layer: { en: "Offline Speech AI", vi: "AI Giọng nói Offline" },
        tech: "Python · CTranslate2 · faster-whisper · NLLB-200",
        reason: {
          en: "Real-time bilingual EN → VI captions and translation running 100% locally on NVIDIA GPU with custom CV/JD vocabulary bias.",
          vi: "Hiển thị phụ đề và bản dịch song ngữ EN → VI thời gian thực 100% trên GPU cá nhân, nhận diện chuẩn thuật ngữ trong CV/JD.",
        },
      },
      {
        layer: { en: "Practice AI Engine", vi: "Động cơ AI Luyện tập" },
        tech: "Google Gemini AI SDK · llama.cpp (Vulkan) · Ollama · Drill Bank",
        reason: {
          en: "Flexible cloud-or-local inference generating CV+JD-tailored practice questions, B1–B2 speaking hints, and clean turn detection.",
          vi: "Linh hoạt chuyển đổi giữa Gemini/Groq và mô hình nội bộ llama.cpp/Ollama để sinh câu hỏi luyện tập theo CV/JD và gợi ý tập nói B1–B2.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Built offline .docx/.txt/.md CV & JD parsing directly inside the packaged Electron .exe without requiring a Python runtime.",
        vi: "Tích hợp bộ đọc file CV/JD (.docx/.txt/.md) thuần JS ngay bên trong file .exe không phụ thuộc Python.",
      },
      {
        en: "Structured a 31-topic HR mock-interview drill bank with follow-up question practice, an 8192 context window, and speech-fragment guards.",
        vi: "Xây dựng bộ 31 chủ đề luyện phỏng vấn HR kèm luyện đặt câu hỏi ngược, cửa sổ ngữ cảnh 8192 và bộ lọc chống cắt vụn câu nói.",
      },
    ],
    prerequisites: [
      { en: "Windows 11 (for .exe & Live Captions)", vi: "Windows 11 (khi dùng app .exe & Live Captions)" },
      { en: "Node.js 18+ (for npx CLI / Skill)", vi: "Node.js 18+ (khi chạy npx CLI / Skill)" },
      { en: "Free Gemini API Key or Local GPU (llama.cpp / Ollama)", vi: "Gemini API Key miễn phí hoặc GPU chạy llama.cpp / Ollama" },
    ],
    commands: [
      {
        title: { en: "Option A: Interactive CLI & Context Sync", vi: "Cách A: Dùng bảng điều khiển CLI & nạp CV+JD" },
        code: `# Private repository — run from a local checkout or packaged CLI
interviewbridge
interviewbridge skill
interviewbridge context --cv cv.docx --jd jd.md --role "Frontend @ Acme"`,
        note: {
          en: "Source repository and installer builds are private; architecture walkthrough and demo are available on request.",
          vi: "Kho mã nguồn và bộ cài đặt ở chế độ riêng tư; có thể trình diễn trực tiếp khi trao đổi.",
        },
      },
      {
        title: { en: "Option B: Run from Local Source", vi: "Cách B: Chạy trực tiếp từ thư mục mã nguồn" },
        code: `.\\setup.ps1
.\\start.bat`,
      },
    ],
    walkthrough: [
      {
        title: { en: "Install via Packaged .exe or Local CLI", vi: "Cài đặt qua file .exe hoặc CLI nội bộ" },
        desc: {
          en: "Run the packaged Windows InterviewBridge-AI-Setup.exe installer or launch the CLI from a local workspace (private repository).",
          vi: "Chạy bộ cài Windows InterviewBridge-AI-Setup.exe hoặc khởi chạy CLI từ thư mục mã nguồn (kho mã riêng tư).",
        },
      },
      {
        title: { en: "Load CV, JD & Practice Target", vi: "Nạp CV, JD & Mục tiêu Luyện tập" },
        desc: {
          en: "Open CV + JD Studio, choose HR Screening or Technical Mock mode, enter your target role and HR quick facts, and import your CV + JD.",
          vi: "Mở CV + JD Studio, chọn chế độ luyện HR Screening hoặc Technical Mock, nhập vị trí mục tiêu/thông tin HR rồi import file CV + JD.",
        },
      },
      {
        title: { en: "Select Cloud or Local Offline AI", vi: "Chọn chế độ AI Cloud hoặc Offline" },
        desc: {
          en: "Paste a free Google AI Studio key or enable the offline CTranslate2 GPU + llama.cpp Vulkan / Ollama pipeline.",
          vi: "Nhập Gemini API Key miễn phí hoặc bật luồng GPU CTranslate2 + llama.cpp / Ollama chạy hoàn toàn ngoại tuyến.",
        },
      },
      {
        title: { en: "Rehearse with Real-Time EN → VI Captions & B1–B2 Prompts", vi: "Luyện tập với Phụ đề EN → VI & Gợi ý B1–B2" },
        desc: {
          en: "Practice answering CV + JD-tailored mock questions with real-time EN → VI captions/translation and concise B1–B2 speaking suggestions anchored to your resume.",
          vi: "Tập trả lời các câu hỏi luyện phỏng vấn bám theo CV + JD cùng phụ đề/dịch EN → VI thời gian thực và 2–4 gợi ý nói tiếng Anh B1–B2 bám sát hồ sơ.",
        },
      },
    ],
    tips: [
      {
        en: "Enable Windows 11 Live Captions once with Win + Ctrl + L (English US) when practicing listening comprehension with mock audio.",
        vi: "Bấm Win + Ctrl + L một lần để tải gói English (US) cho Windows 11 Live Captions khi luyện nghe câu hỏi phỏng vấn mẫu.",
      },
      {
        en: "Importing .docx, .txt, or .md files runs 100% offline inside the .exe with zero Python setup needed.",
        vi: "File .docx, .txt và .md được đọc trực tiếp bên trong bộ cài .exe mà không cần cài thêm Python.",
      },
    ],
  },
  {
    slug: "multi-agent-cli",
    title: "Multi Agent CLI – Rust Workbench",
    featured: false,
    category: {
      en: "Systems Tooling · Rust Desktop",
      vi: "Công cụ Hệ thống · Rust Desktop",
    },
    status: {
      en: "v1.0.0 Released",
      vi: "Đã phát hành v1.0.0",
    },
    role: {
      en: "Creator & Systems Dev · Nov 2026",
      vi: "Tác giả & Systems Dev · 11/2026",
    },
    tagline: {
      en: "Native Rust Windows desktop manager and Ubuntu WSL Herdr workbench for orchestrating multiple isolated AI coding CLI sessions side by side.",
      vi: "Ứng dụng desktop Windows bằng Rust thuần kết hợp workbench Herdr trên Ubuntu WSL giúp chạy song song nhiều phiên AI coding CLI độc lập.",
    },
    cardDesc: {
      en: "Native Rust (eframe) Windows desktop app & Ubuntu WSL Herdr workbench for isolated multi-account AI CLI sessions.",
      vi: "App desktop Windows viết bằng Rust (eframe) & workbench Herdr trên Ubuntu WSL chạy song song nhiều phiên AI CLI độc lập.",
    },
    cardHighlights: [
      {
        en: "Rust desktop UI with drag-and-drop repo & account manager",
        vi: "App Rust kéo-thả repo, gom nhóm tài khoản & mở Terminal",
      },
      {
        en: "Isolated per-project history resume & shared skills",
        vi: "Tách biệt lịch sử hội thoại từng dự án & dùng chung skills",
      },
      {
        en: "SHA-256 pinned Herdr/Go setup & Windows/WSL v1.0 release",
        vi: "Cài đặt Herdr/Go kiểm tra SHA-256 & bản v1.0 Windows/WSL",
      },
    ],
    tech: ["Rust", "eframe", "Go", "Python", "WSL / Herdr", "PowerShell"],
    searchTitle: {
      en: "Multi Agent CLI – Rust Workbench",
      vi: "Multi Agent CLI – App Rust & Workbench WSL",
    },
    searchSubtitle: {
      en: "Rust (eframe) · Go · WSL Herdr · Multi-Project Agent Manager · v1.0.0",
      vi: "Rust (eframe) · Go · WSL Herdr · Quản lý đa phiên Agent · v1.0",
    },
    accent: "linear-gradient(135deg, rgba(249, 115, 22, 0.14), rgba(59, 130, 246, 0.1))",
    github: "https://github.com/khoazandev/multi-agent-cli",
    release: "https://github.com/khoazandev/multi-agent-cli/releases/latest",
    releaseLabel: { en: "Release v1.0.0", vi: "Bản phát hành v1.0.0" },
    releaseShort: "v1.0",
    metrics: [
      { value: "Rust eframe", label: { en: "Native Windows Desktop GUI", vi: "App Windows Rust thuần" } },
      { value: "4 Panes / Tab", label: { en: "Herdr Multi-Pane Terminal", vi: "4 Pane mỗi Tab Terminal" } },
      { value: "SHA-256", label: { en: "Pinned Binary Verification", vi: "Xác thực checksum SHA-256" } },
      { value: "v1.0.0", label: { en: "Cross-WSL Workbench", vi: "Hỗ trợ Windows + WSL2" } },
    ],
    problem: {
      en: "Running multiple AI coding CLI agents across different client repositories and accounts normally mixes credentials, overwrites session history, and litters desktop terminals.",
      vi: "Chạy nhiều phiên AI coding CLI cùng lúc cho các repo và tài khoản khác nhau dễ bị lẫn OAuth login, đè lịch sử hội thoại và khó quản lý cửa sổ terminal.",
    },
    solution: {
      en: "Built an Ubuntu WSL workbench powered by Herdr and a native Rust (eframe) Windows desktop app where each project/account pair has an isolated profile, brain directory, and auto-resumed conversation history.",
      vi: "Xây dựng workbench Herdr trên Ubuntu WSL cùng app desktop Rust (eframe) cô lập hoàn toàn từng cặp dự án–tài khoản, tách riêng brain/settings và tự động khôi phục đúng luồng chat.",
    },
    features: [
      {
        title: { en: "Native Rust Desktop Manager", vi: "Giao diện Rust Desktop kéo-thả" },
        desc: {
          en: "Drag folders from Windows Explorer to register repos, drag projects across accounts, and click Mở CLI to focus panes in Windows Terminal.",
          vi: "Kéo thư mục từ Explorer để đăng ký repo, kéo project sang tài khoản khác và bấm Mở CLI để nhảy thẳng tới pane tương ứng.",
        },
      },
      {
        title: { en: "Isolated Account & Brain Profiles", vi: "Cô lập tài khoản & Brain theo dự án" },
        desc: {
          en: "Every project–account pair retains its own conversation history, settings.json trust boundaries, and brain directory.",
          vi: "Mỗi cặp dự án và tài khoản giữ nguyên lịch sử hội thoại, thiết lập trust và thư mục brain riêng biệt.",
        },
      },
      {
        title: { en: "4-Pane Herdr Terminal Tabs", vi: "Quản lý đa phiên Herdr (4 Pane/Tab)" },
        desc: {
          en: "Displays up to 4 concurrent agent panes per Windows Terminal tab with safe pane-lock handoff and live client detection.",
          vi: "Hiển thị tối đa 4 agent song song trên mỗi tab Windows Terminal kèm cơ chế bàn giao lock pane an toàn.",
        },
      },
      {
        title: { en: "History Resume & Shared Skills", vi: "Khôi phục Lịch sử & Dùng chung Skills" },
        desc: {
          en: "Lists past conversations per project for one-click reopen while automatically syncing shared skills from ~/.local/share/agy-shared/skills.",
          vi: "Xem lại mọi phiên chat cũ để mở lại chỉ với 1 cú click và đồng bộ thư mục skills dùng chung giữa các profile.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "Rust Desktop (eframe)",
        detail: { en: "Drag-Drop Repos & Account Grouping", vi: "Kéo-thả Repo & Gom nhóm Tài khoản" },
      },
      {
        node: "Windows Terminal + WSL",
        detail: { en: "Pane Focus & Profile Launcher", vi: "Mở đúng Pane trên Windows Terminal" },
      },
      {
        node: "Herdr Session Server",
        detail: { en: "4 Panes/Tab & Lock Handoff", vi: "4 Pane/Tab & Chống xung đột" },
      },
      {
        node: "Isolated Profiles",
        detail: { en: "Per-Repo History & Shared Skills", vi: "Lịch sử riêng & Shared Skills" },
      },
    ],
    stack: [
      {
        layer: { en: "Windows GUI", vi: "Giao diện Windows" },
        tech: "Rust (Edition 2024) · eframe 0.33 · rfd · windows-sys",
        reason: {
          en: "Zero-runtime-overhead native desktop executable with instant Explorer drag-and-drop and Win32 window control.",
          vi: "File .exe Rust nhẹ, phản hồi tức thì, hỗ trợ kéo-thả trực tiếp từ Windows Explorer và điều khiển cửa sổ Win32.",
        },
      },
      {
        layer: { en: "WSL Workbench", vi: "Workbench WSL" },
        tech: "Go · Herdr · Python · Bash",
        reason: {
          en: "Deterministic terminal multiplexing and profile state persistence stored cleanly under ~/.local/state/agy-herdr-projects.",
          vi: "Điều phối phiên terminal ổn định, lưu trạng thái dự án và hội thoại tập trung tại ~/.local/state.",
        },
      },
      {
        layer: { en: "Supply Chain Safety", vi: "Bảo mật cài đặt" },
        tech: "SHA-256 Checksum Verification",
        reason: {
          en: "Pins Herdr binary hashes and checksum-verified Go toolchain downloads during bash install.sh.",
          vi: "Kiểm tra mã băm SHA-256 cho Herdr và Go toolchain trong suốt quá trình chạy bash install.sh.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Hardened live client detection, pane lock handoff, and repository-verified conversation resume checks to prevent cross-account credential leaks.",
        vi: "Xử lý chặt chẽ việc phát hiện client đang chạy, khóa pane và đối chiếu đúng cặp repo–tài khoản trước khi khôi phục chat.",
      },
      {
        en: "Added shared directory mounting (--share-dir /mnt/c) and optional --sandbox mode for explicit interactive permission prompts.",
        vi: "Hỗ trợ chia sẻ thư mục Windows (--share-dir /mnt/c) và chế độ --sandbox khi muốn xác nhận quyền thủ công.",
      },
    ],
    prerequisites: [
      { en: "Windows 11 + Windows Terminal + Ubuntu WSL", vi: "Windows 11 + Windows Terminal + Ubuntu WSL" },
      { en: "WSL tools: curl, git, python3, sha256sum, tar", vi: "Công cụ trên WSL: curl, git, python3, sha256sum, tar" },
      { en: "Rust toolchain 1.88+ (only to compile desktop app from source)", vi: "Rust 1.88+ (nếu tự biên dịch app desktop từ mã nguồn)" },
    ],
    commands: [
      {
        title: { en: "1. Install Workbench in Ubuntu WSL", vi: "1. Cài đặt Workbench trên Ubuntu WSL" },
        code: `git clone https://github.com/khoazandev/multi-agent-cli.git
cd multi-agent-cli
bash install.sh`,
      },
      {
        title: { en: "2. Build & Launch Native Rust Desktop App (Windows)", vi: "2. Biên dịch & Chạy App Desktop Rust (Windows)" },
        code: `cargo build --release --locked --manifest-path desktop/Cargo.toml
.\\desktop\\target\\release\\multi-agent-cli-desktop.exe`,
      },
      {
        title: { en: "3. Register Repos & Inspect History via CLI", vi: "3. Đăng ký Repo & Xem lịch sử qua CLI" },
        code: `~/.local/bin/agy-herdr-projects --manage
agy-herdr-projects --add api --repo ~/src/api --profile acc-a --prepare
agy-herdr-projects --history api`,
      },
    ],
    walkthrough: [
      {
        title: { en: "Run WSL Workbench Installer", vi: "Cài đặt Workbench trong Ubuntu WSL" },
        desc: {
          en: "Execute bash install.sh inside Ubuntu WSL to verify SHA-256 hashes and configure Herdr + agys binaries.",
          vi: "Chạy bash install.sh trong Ubuntu WSL để xác thực SHA-256 và cài đặt bộ công cụ Herdr + agys.",
        },
      },
      {
        title: { en: "Open Windows Desktop Manager", vi: "Mở ứng dụng Rust trên Windows" },
        desc: {
          en: "Double-click Open Workbench.cmd or launch multi-agent-cli-desktop.exe to view saved accounts and live project panes.",
          vi: "Chạy Open Workbench.cmd hoặc multi-agent-cli-desktop.exe để thấy ngay danh sách tài khoản và trạng thái từng dự án.",
        },
      },
      {
        title: { en: "Drag-and-Drop Repos & Assign Accounts", vi: "Kéo-thả Repo & Gán tài khoản" },
        desc: {
          en: "Drop repository folders directly from Explorer onto the window, then drag project entries onto an account group.",
          vi: "Kéo thư mục code từ Explorer thả vào ứng dụng để thêm dự án, sau đó kéo tên dự án sang tài khoản muốn dùng.",
        },
      },
      {
        title: { en: "Focus Terminal & Resume History", vi: "Mở nhanh Terminal & Tiếp tục phiên cũ" },
        desc: {
          en: "Click Mở CLI to jump straight to that agent's terminal pane, or click Lịch sử to reopen any past conversation.",
          vi: "Bấm Mở CLI để focus đúng ô terminal trong Windows Terminal hoặc bấm Lịch sử để mở lại cuộc hội thoại trước đó.",
        },
      },
    ],
    tips: [
      {
        en: "Shared skills placed in ~/.local/share/agy-shared/skills/<skill-name>/SKILL.md are automatically wired into every profile.",
        vi: "Đặt skill vào ~/.local/share/agy-shared/skills/<tên-skill>/SKILL.md để tự động dùng chung cho mọi profile.",
      },
      {
        en: "Set MULTI_AGENT_CLI_ASK_PERMISSIONS=1 or pass --sandbox whenever you want confirmation prompts before tool execution.",
        vi: "Đặt biến MULTI_AGENT_CLI_ASK_PERMISSIONS=1 hoặc thêm cờ --sandbox nếu muốn xác nhận thủ công trước khi agent chạy lệnh.",
      },
    ],
  },
  {
    slug: "wordpress-agent-skills",
    title: "WordPress Agent Skills – Agency Pack",
    featured: false,
    category: {
      en: "Developer Tooling · Agent Skills",
      vi: "Developer Tooling · Agent Skills",
    },
    status: {
      en: "Multi-OS CI Passing",
      vi: "CI đa nền tảng",
    },
    role: {
      en: "Creator & Tooling Dev · Oct 2026",
      vi: "Tác giả & Tooling Dev · 10/2026",
    },
    tagline: {
      en: "Multi-agent WordPress & Flatsome agency skill pack with an atomic Node.js ESM CLI installer for Antigravity, Claude Code, and Codex.",
      vi: "Bộ 5 Agent Skill chuẩn agency WordPress & Flatsome kèm trình cài đặt Node.js ESM nguyên tử cho Antigravity, Claude Code và Codex.",
    },
    cardDesc: {
      en: "Multi-agent WordPress & Flatsome agency skill pack for Antigravity, Claude Code & Codex with an atomic Node.js CLI.",
      vi: "Bộ 5 Agent Skill cho agency WordPress & Flatsome trên Antigravity, Claude Code, Codex kèm CLI cài đặt Node.js ESM nguyên tử.",
    },
    cardHighlights: [
      {
        en: "5 skills: Flatsome CSS, UX Builder & handover packaging",
        vi: "5 skill Flatsome CSS, UX Builder & đóng gói bàn giao",
      },
      {
        en: "Atomic npx CLI with --dry-run, backup & --uninstall",
        vi: "CLI npx an toàn với --dry-run, tự backup & --uninstall",
      },
      {
        en: "Automated test matrix, multi-OS CI & EN/VI documentation",
        vi: "Bộ test tự động, CI đa hệ điều hành & tài liệu EN/VI",
      },
    ],
    tech: ["Node.js", "JavaScript", "PHP", "WordPress", "Flatsome", "CI/CD"],
    searchTitle: {
      en: "WordPress Agent Skills – Agency Pack",
      vi: "WordPress Agent Skills – Bộ Skill Chuẩn Agency",
    },
    searchSubtitle: {
      en: "Node.js ESM · PHP · Flatsome · Atomic npx CLI · Multi-OS CI",
      vi: "Node.js ESM · PHP · Flatsome · CLI npx nguyên tử · CI đa hệ điều hành",
    },
    accent: "linear-gradient(135deg, rgba(59, 130, 246, 0.14), rgba(168, 85, 247, 0.1))",
    github: "https://github.com/khoazandev/Wordpress-agent-skills",
    metrics: [
      { value: "5 Skills", label: { en: "Flatsome & Agency Rules", vi: "5 Skill Flatsome & Agency" } },
      { value: "3 Agents", label: { en: "Antigravity · Claude · Codex", vi: "Antigravity · Claude · Codex" } },
      { value: "Atomic CLI", label: { en: "Marker + Conflict Backup", vi: "File Marker + Tự Backup" } },
      { value: "Node 20 ESM", label: { en: "Matrix Test Suite", vi: "Bộ test ma trận đa OS" } },
    ],
    problem: {
      en: "Agency WordPress/Flatsome projects often suffer from hardcoded client info in functions.php, messy child-theme CSS overrides, and risky skill installers that overwrite local configs.",
      vi: "Dự án WordPress/Flatsome ở agency hay gặp lỗi hardcode dữ liệu trong functions.php, CSS child-theme rối rắm và việc cài skill dễ ghi đè nhầm cấu hình sẵn có.",
    },
    solution: {
      en: "Packaged 5 domain-specific agency skills and a safe Node.js ESM installer that uses atomic staging, marker tracking (.wordpress-agent-skills.json), dry-run previews, and timestamped conflict backups.",
      vi: "Đóng gói 5 skill chuẩn quy trình agency cùng CLI cài đặt Node.js ESM an toàn với cơ chế staging nguyên tử, file marker, xem trước --dry-run và tự động backup khi xung đột.",
    },
    features: [
      {
        title: { en: "5 Specialized Agency Skills", vi: "5 Skill chuyên biệt cho Agency" },
        desc: {
          en: "Covers wp-agency-router, flatsome-css-architecture, flatsome-uxbuilder-design, wordpress-functions-zero-hardcode, and packaging handover.",
          vi: "Bao gồm wp-agency-router, flatsome-css-architecture, flatsome-uxbuilder-design, functions.php không hardcode và đóng gói bàn giao.",
        },
      },
      {
        title: { en: "Atomic Staging & Safe Uninstall", vi: "Cài đặt nguyên tử & Gỡ bỏ sạch" },
        desc: {
          en: "Writes to temp staging directories before atomic rename and tracks managed skills via .wordpress-agent-skills.json markers.",
          vi: "Cài qua thư mục tạm trước khi đổi tên nguyên tử và đánh dấu bằng file .wordpress-agent-skills.json để gỡ sạch bằng --uninstall.",
        },
      },
      {
        title: { en: "Multi-Agent & Per-Project Targets", vi: "Hỗ trợ đa Agent & Cài theo Dự án" },
        desc: {
          en: "Installs globally into Antigravity, Claude Code, and Codex or locally into any client repo with --project .",
          vi: "Cài đặt toàn cục vào Antigravity, Claude Code, Codex hoặc cài riêng vào repo dự án bằng cờ --project .",
        },
      },
      {
        title: { en: "Multi-OS CI & Validation Matrix", vi: "Test tự động & CI đa hệ điều hành" },
        desc: {
          en: "Automated frontmatter validators, pure-Node ZIP packaging tests, and GitHub Actions checks across Windows, macOS, and Linux.",
          vi: "Tích hợp script kiểm tra frontmatter, test đóng gói ZIP bằng Node thuần và GitHub Actions chạy trên cả Windows, macOS, Linux.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "npx CLI / Marketplace",
        detail: { en: "--agents · --project · --dry-run", vi: "Chọn Agent · Dự án · Xem trước" },
      },
      {
        node: "Conflict & Marker Check",
        detail: { en: "Detect Unmanaged Dirs & Backup", vi: "Phát hiện xung đột & tạo Backup" },
      },
      {
        node: "Atomic Staging Swap",
        detail: { en: "Stage + Write Marker JSON", vi: "Ghi thư mục tạm + Marker JSON" },
      },
      {
        node: "Agent Skill Runtime",
        detail: { en: "Antigravity · Claude Code · Codex", vi: "Kích hoạt trên Antigravity/Claude/Codex" },
      },
    ],
    stack: [
      {
        layer: { en: "CLI & Installer", vi: "CLI & Trình cài đặt" },
        tech: "Node.js 20+ (ESM) · Pure Stdlib",
        reason: {
          en: "Zero third-party npm runtime dependencies so `npx github:khoazandev/Wordpress-agent-skills` executes fast and reliably.",
          vi: "Không phụ thuộc thư viện npm ngoài giúp chạy `npx github:khoazandev/Wordpress-agent-skills` nhanh và ổn định.",
        },
      },
      {
        layer: { en: "WordPress Rules", vi: "Quy chuẩn WordPress" },
        tech: "PHP · Flatsome Child Theme · UX Builder",
        reason: {
          en: "Codifies agency best practices: zero hardcoded client data, clean CSS specificity, and repeatable site handover packages.",
          vi: "Chuẩn hóa quy trình làm Flatsome: không hardcode dữ liệu khách hàng, giữ CSS gọn và đóng gói bàn giao chuẩn chỉnh.",
        },
      },
      {
        layer: { en: "Quality & CI", vi: "Kiểm thử & CI" },
        tech: "GitHub Actions · Custom Node Test Matrix",
        reason: {
          en: "Verifies path masking, symlink/ZIP handling, and clean rollback behavior across Windows and POSIX filesystems.",
          vi: "Kiểm chứng xử lý đường dẫn, đọc file ZIP và cơ chế khôi phục trên cả Windows lẫn Linux/macOS.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Replaced external `tar -tf` dependency in packaging tests with pure-Node ZIP entry parsing so CI passes cleanly on all platforms.",
        vi: "Thay thế lệnh `tar -tf` phụ thuộc OS bằng parser đọc ZIP trực tiếp trong Node giúp bộ test chạy mượt trên mọi hệ điều hành.",
      },
      {
        en: "Implemented explicit exit codes (0 ok, 1 error, 2 conflicts remain) and automatic backups under ~/.wordpress-agent-skills/backups/ when --force is passed.",
        vi: "Quy chuẩn mã thoát rõ ràng (0 thành công, 1 lỗi, 2 có xung đột) và tự sao lưu thư mục cũ khi dùng --force.",
      },
    ],
    prerequisites: [
      { en: "Node.js >= 20", vi: "Node.js >= 20" },
      { en: "Antigravity, Claude Code, or Codex CLI", vi: "Antigravity, Claude Code hoặc Codex CLI" },
      { en: "PHP + mysqldump (only for packaging handover skill)", vi: "PHP + mysqldump (chỉ cần khi dùng skill đóng gói bàn giao)" },
    ],
    commands: [
      {
        title: { en: "1. Preview Safely with --dry-run & Install", vi: "1. Xem trước với --dry-run & Cài đặt" },
        code: `npx github:khoazandev/Wordpress-agent-skills --dry-run
npx github:khoazandev/Wordpress-agent-skills --agents=antigravity,claude,codex`,
      },
      {
        title: { en: "2. Install Directly Inside a Client Repo", vi: "2. Cài trực tiếp vào thư mục dự án" },
        code: `npx github:khoazandev/Wordpress-agent-skills --project .`,
      },
      {
        title: { en: "3. Clean Uninstall (Marker-Scoped)", vi: "3. Gỡ bỏ an toàn theo file marker" },
        code: `npx github:khoazandev/Wordpress-agent-skills --uninstall`,
      },
    ],
    walkthrough: [
      {
        title: { en: "Preview Installation Plan", vi: "Chạy thử để kiểm tra kế hoạch cài" },
        desc: {
          en: "Run with --dry-run first to inspect target directories (~/.gemini, ~/.claude, ~/.codex) and spot any unmanaged skill conflicts.",
          vi: "Chạy kèm --dry-run để xem trước đường dẫn cài đặt và phát hiện các thư mục skill thủ công có thể trùng tên.",
        },
      },
      {
        title: { en: "Install Globally or Per-Project", vi: "Cài toàn cục hoặc theo từng Repo" },
        desc: {
          en: "Install for all 3 agents globally, or pass --project . to commit .agents/skills directly for your team.",
          vi: "Cài cho cả 3 agent ở mức máy cá nhân hoặc thêm --project . để chia sẻ .agents/skills cùng team qua Git.",
        },
      },
      {
        title: { en: "Invoke Agency Skills in Natural Prompts", vi: "Kích hoạt Skill trong công việc hằng ngày" },
        desc: {
          en: "Ask your agent to fix Flatsome CSS, build UX Builder sections, or add zero-hardcode shortcodes in functions.php.",
          vi: "Yêu cầu agent chỉnh CSS Flatsome, dựng section UX Builder hoặc thêm shortcode sạch không hardcode vào functions.php.",
        },
      },
      {
        title: { en: "Package Site for Client Handover", vi: "Đóng gói website bàn giao khách hàng" },
        desc: {
          en: "Run the wordpress-packaging-handover workflow to bundle database dumps and theme assets reliably.",
          vi: "Dùng skill wordpress-packaging-handover để đóng gói mã nguồn và database bàn giao sạch sẽ, không sót bước.",
        },
      },
    ],
    tips: [
      {
        en: "If exit code 2 occurs due to an existing unmanaged folder, rerun with --force to back it up automatically before replacing.",
        vi: "Nếu gặp exit code 2 do thư mục cũ chưa có marker, chạy lại với cờ --force để CLI tự backup bản cũ rồi mới cập nhật.",
      },
      {
        en: "Also works natively as a Claude Code marketplace plugin via `/plugin marketplace add khoazandev/Wordpress-agent-skills`.",
        vi: "Hỗ trợ cài trực tiếp qua marketplace của Claude Code bằng `/plugin marketplace add khoazandev/Wordpress-agent-skills`.",
      },
    ],
  },
  {
    slug: "novacart",
    title: "NovaCart – E-Commerce Platform",
    featured: false,
    category: {
      en: "Frontend SPA · E-Commerce",
      vi: "Frontend SPA · Thương mại điện tử",
    },
    status: {
      en: "Complete Client Flow",
      vi: "Đầy đủ luồng mua hàng",
    },
    role: {
      en: "Frontend Developer · 2026",
      vi: "Frontend Developer · 2026",
    },
    tagline: {
      en: "Zero-backend React + Vite e-commerce frontend featuring dynamic filtering, persistent reducer cart, validated checkout, and Admin CRUD.",
      vi: "Website thương mại điện tử React + Vite thuần client với bộ lọc động, giỏ hàng useReducer bền vững, thanh toán chuẩn form và trang Admin CRUD.",
    },
    cardDesc: {
      en: "Modern React + Vite e-commerce frontend featuring dynamic product filtering, persistent cart, validated checkout, and Admin Dashboard.",
      vi: "Nền tảng e-commerce React + Vite với bộ lọc sản phẩm động, giỏ hàng lưu trữ bền vững, thanh toán chuẩn form và trang Admin.",
    },
    cardHighlights: [
      {
        en: "Search, category filtering, sorting & product detail views",
        vi: "Tìm kiếm, lọc danh mục, sắp xếp & trang chi tiết sản phẩm",
      },
      {
        en: "Context API + useReducer cart & localStorage persistence",
        vi: "Giỏ hàng Context API + useReducer lưu trữ localStorage",
      },
      {
        en: "Admin CRUD dashboard, protected routes & form validation",
        vi: "Dashboard Admin CRUD, phân quyền route & kiểm tra checkout",
      },
    ],
    tech: ["React.js", "Vite", "React Router", "Context API", "CSS3"],
    searchTitle: {
      en: "NovaCart – E-Commerce Platform",
      vi: "NovaCart – Nền tảng Thương mại Điện tử",
    },
    searchSubtitle: {
      en: "React.js · Vite · Context API + useReducer · Admin Dashboard",
      vi: "React.js · Vite · Context API + useReducer · Trang quản trị Admin",
    },
    accent: "linear-gradient(135deg, rgba(168, 85, 247, 0.12), rgba(59, 130, 246, 0.08))",
    github: "https://github.com/khoazandev/NovaCart",
    metrics: [
      { value: "React + Vite", label: { en: "Clean SPA Architecture", vi: "Kiến trúc SPA gọn nhẹ" } },
      { value: "useReducer", label: { en: "Context + localStorage Sync", vi: "Context + đồng bộ localStorage" } },
      { value: "Admin CRUD", label: { en: "Add / Edit / Delete / Reset", vi: "Thêm / Sửa / Xóa / Reset SP" } },
      { value: "Zero Backend", label: { en: "Instant Local Demo", vi: "Chạy ngay không cần Backend" } },
    ],
    problem: {
      en: "Demonstrating end-to-end e-commerce frontend architecture (routing, async loading/empty states, auth guards, cart state, and admin CRUD) often gets bogged down in backend setup.",
      vi: "Khi trình bày kiến trúc Frontend E-Commerce (routing, trạng thái loading/rỗng, phân quyền route, giỏ hàng và Admin CRUD), việc phụ thuộc backend dễ làm chậm quá trình demo.",
    },
    solution: {
      en: "Designed a self-contained React Router + Context API + useReducer storefront persisted in localStorage, showcasing production-ready UI states, validated checkout, and a protected Admin Dashboard.",
      vi: "Xây dựng trọn vẹn luồng storefront bằng React Router, Context API + useReducer và localStorage, mô phỏng đầy đủ trạng thái loading/empty, kiểm tra thanh toán và Admin Dashboard.",
    },
    features: [
      {
        title: { en: "Search, Category Filter & Sort", vi: "Tìm kiếm, lọc danh mục & sắp xếp" },
        desc: {
          en: "Dynamic product catalog supporting keyword search, category pills, price sorting, loading skeletons, and empty-state feedback.",
          vi: "Danh mục sản phẩm hỗ trợ tìm theo từ khóa, lọc danh mục, sắp xếp giá cùng trạng thái loading và danh sách rỗng rõ ràng.",
        },
      },
      {
        title: { en: "Persistent Cart Reducer", vi: "Giỏ hàng Context + useReducer" },
        desc: {
          en: "Predictable cart actions (add, remove, increment/decrement quantity, live subtotal calculation) synced automatically to localStorage.",
          vi: "Quản lý hành động thêm/xóa/tăng giảm số lượng và tính tổng tiền mạch lạc qua reducer, lưu bền vững vào localStorage.",
        },
      },
      {
        title: { en: "Protected Routes & Checkout", vi: "Route bảo vệ & Thanh toán chuẩn form" },
        desc: {
          en: "Mock register/login/logout protecting checkout and admin routes, paired with validated customer shipping inputs and order summary.",
          vi: "Đăng ký/đăng nhập bảo vệ trang thanh toán và Admin, kiểm tra hợp lệ biểu mẫu đặt hàng và xuất trang tóm tắt đơn.",
        },
      },
      {
        title: { en: "Admin Product CRUD Dashboard", vi: "Dashboard Admin quản lý sản phẩm" },
        desc: {
          en: "View catalog KPI stats and create, edit, delete, or reset demo inventory in real time with plain responsive CSS.",
          vi: "Theo dõi thống kê sản phẩm và thêm, sửa, xóa hoặc đặt lại dữ liệu kho hàng mẫu trực tiếp trên trình duyệt.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "React Router",
        detail: { en: "Home · Product/:id · Cart · Admin", vi: "Trang chủ · Chi tiết · Giỏ hàng · Admin" },
      },
      {
        node: "Context + useReducer",
        detail: { en: "Predictable Cart, Auth & Catalog Actions", vi: "Điều phối Cart, Auth & Sản phẩm" },
      },
      {
        node: "Route Guards & Forms",
        detail: { en: "Auth Protection & Checkout Validation", vi: "Bảo vệ Route & kiểm tra Checkout" },
      },
      {
        node: "localStorage Store",
        detail: { en: "Client-Side State Persistence", vi: "Lưu bền vững trên trình duyệt" },
      },
    ],
    stack: [
      {
        layer: { en: "Core", vi: "Nền tảng" },
        tech: "React.js · Vite · JavaScript",
        reason: {
          en: "Demonstrates clean React hooks, state normalization, and component composition without heavy external dependencies.",
          vi: "Thể hiện rõ tư duy React hooks, tổ chức state và phân tách component sạch sẽ không lệ thuộc thư viện thừa.",
        },
      },
      {
        layer: { en: "State & Routing", vi: "State & Điều hướng" },
        tech: "React Router · Context API · useReducer",
        reason: {
          en: "Dynamic route params (/product/:id) and deterministic reducer transitions persisted to localStorage.",
          vi: "Hỗ trợ route động theo ID sản phẩm và cập nhật trạng thái giỏ hàng nhất quán với localStorage.",
        },
      },
      {
        layer: { en: "Styling", vi: "Giao diện" },
        tech: "Plain Responsive CSS",
        reason: {
          en: "Handcrafted CSS grid and flexbox layouts across desktop and mobile viewports.",
          vi: "CSS thuần responsive chuẩn chỉ trên cả màn hình máy tính và điện thoại.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Separated storefront, cart, auth, and admin domains cleanly so every state transition and edge case (empty cart, invalid checkout, unauthorized admin route) is easy to trace.",
        vi: "Tách bạch luồng sản phẩm, giỏ hàng, xác thực và quản trị giúp kiểm soát chặt chẽ các edge case (giỏ trống, form sai, chưa đăng nhập).",
      },
    ],
    prerequisites: [
      { en: "Node.js 18+ & npm", vi: "Node.js 18+ & npm" },
    ],
    commands: [
      {
        title: { en: "Clone & Start Development Server", vi: "Clone & Chạy ngay trên máy" },
        code: `git clone https://github.com/khoazandev/NovaCart.git
cd NovaCart
npm install
npm run dev`,
      },
      {
        title: { en: "Build & Preview Production Bundle", vi: "Build & Xem thử bản Production" },
        code: `npm run build
npm run preview`,
      },
    ],
    walkthrough: [
      {
        title: { en: "Search & Filter Products", vi: "Tìm kiếm & Lọc sản phẩm" },
        desc: {
          en: "Explore featured items on the home page, then filter by category, search keyword, or price sort order.",
          vi: "Xem sản phẩm nổi bật ở trang chủ, sau đó thử tìm kiếm theo tên, lọc danh mục và sắp xếp theo giá.",
        },
      },
      {
        title: { en: "Inspect Details & Update Cart", vi: "Xem chi tiết & Thao tác Giỏ hàng" },
        desc: {
          en: "Open a product detail page, add items to the cart, and verify quantities persist across full page reloads.",
          vi: "Vào trang chi tiết sản phẩm, thêm vào giỏ, tăng/giảm số lượng và F5 để kiểm chứng dữ liệu vẫn được giữ nguyên.",
        },
      },
      {
        title: { en: "Sign In & Complete Checkout", vi: "Đăng nhập & Thanh toán" },
        desc: {
          en: "Register or log in via mock auth, enter validated customer shipping details, and confirm your order summary.",
          vi: "Đăng ký hoặc đăng nhập, điền thông tin giao hàng có kiểm tra hợp lệ và hoàn tất trang xác nhận đơn.",
        },
      },
      {
        title: { en: "Manage Inventory in Admin Dashboard", vi: "Quản trị sản phẩm trong Admin" },
        desc: {
          en: "Navigate to the protected Admin page to inspect stats and add, edit, delete, or reset catalog products.",
          vi: "Truy cập trang Admin để xem thống kê và thử thêm mới, chỉnh sửa, xóa hoặc khôi phục danh sách sản phẩm gốc.",
        },
      },
    ],
    tips: [
      {
        en: "All catalog edits and orders persist in localStorage — click Reset Products in Admin anytime to restore seed data.",
        vi: "Mọi thay đổi sản phẩm và đơn hàng lưu trên localStorage — có thể bấm Reset trong Admin bất kỳ lúc nào để khôi phục dữ liệu mẫu.",
      },
    ],
  },
  {
    slug: "smarthire-backend",
    title: "SmartHire – Enterprise Backend API",
    featured: false,
    category: {
      en: "Backend Microservice-Ready · Java",
      vi: "Backend Doanh nghiệp · Java",
    },
    status: {
      en: "Docker Ready",
      vi: "Sẵn sàng Docker",
    },
    role: {
      en: "Backend Contributor · 2025–2026",
      vi: "Backend Contributor · 2025–2026",
    },
    tagline: {
      en: "Spring Boot 3 + Spring Security 6 ATS backend powering SmartHire with JWT rotation, rate limiting, AI CV parsing, and PostgreSQL.",
      vi: "Hệ thống Backend Spring Boot 3 + Spring Security 6 cho SmartHire với JWT, chống brute-force, AI bóc tách CV và PostgreSQL.",
    },
    cardDesc: {
      en: "Spring Boot backend powering SmartHire ATS with JWT auth, RBAC access control, job/candidate APIs, and Dockerized deployment.",
      vi: "Hệ thống Backend Spring Boot cho SmartHire ATS với xác thực JWT, phân quyền RBAC, API việc làm/ứng viên và triển khai Docker.",
    },
    cardHighlights: [
      {
        en: "Spring Security 6, JWT auth & RBAC access control",
        vi: "Spring Security 6, xác thực JWT & phân quyền RBAC",
      },
      {
        en: "Layered REST APIs for jobs, candidates & CV parsing",
        vi: "RESTful API phân lớp cho việc làm, ứng viên & CV parsing",
      },
      {
        en: "Rate limiting, JUnit 5/Mockito tests & Docker Compose",
        vi: "Rate limiting, unit test JUnit 5/Mockito & Docker Compose",
      },
    ],
    tech: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Docker"],
    searchTitle: {
      en: "SmartHire – Enterprise Backend API",
      vi: "SmartHire – Hệ thống Backend Enterprise API",
    },
    searchSubtitle: {
      en: "Java · Spring Boot · Spring Security · JWT & RBAC",
      vi: "Java · Spring Boot · Spring Security · Xác thực JWT & RBAC",
    },
    accent: "linear-gradient(135deg, rgba(59, 130, 246, 0.12), rgba(0, 255, 136, 0.08))",
    github: "https://github.com/khoazandev/smart-hire-backend",
    metrics: [
      { value: "Java 17 + Boot 3", label: { en: "Layered Spring Architecture", vi: "Kiến trúc phân lớp Spring" } },
      { value: "Security 6", label: { en: "JWT + OAuth2 + Rate Limit", vi: "JWT + OAuth2 + Rate Limit" } },
      { value: "PostgreSQL 14", label: { en: "Normalized ATS Schema", vi: "CSDL ATS chuẩn hóa" } },
      { value: "JUnit 5 + Docker", label: { en: "Mockito & Multi-Stage Build", vi: "Mockito & Docker Compose" } },
    ],
    problem: {
      en: "An ATS serving both candidates and enterprise HR teams must prevent brute-force login abuse, strictly isolate role permissions, and normalize messy PDF/DOCX resumes into clean DTOs.",
      vi: "Hệ thống tuyển dụng phục vụ song song ứng viên và doanh nghiệp cần chống dò mật khẩu, phân quyền rạch ròi từng vai trò và chuẩn hóa CV PDF/DOCX lộn xộn thành DTO sạch.",
    },
    solution: {
      en: "Architected a layered Spring Boot 3 API combining AuthRateLimitInterceptor, JwtAuthenticationFilter, @PreAuthorize RBAC, relational JPA schemas, and multi-stage Temurin Docker Compose deployment.",
      vi: "Thiết kế API phân lớp với AuthRateLimitInterceptor, JwtAuthenticationFilter, phân quyền @PreAuthorize RBAC, lược đồ JPA chuẩn hóa và triển khai trọn gói qua Docker Compose.",
    },
    features: [
      {
        title: { en: "Hybrid Auth & Rate Limiting", vi: "Xác thực lai & Chống Brute-Force" },
        desc: {
          en: "Supports BCrypt email/password and GitHub OAuth2 with stateless JWT rotation guarded by an in-memory AuthRateLimitInterceptor.",
          vi: "Hỗ trợ đăng nhập BCrypt lẫn GitHub OAuth2, luân chuyển JWT và chặn lạm dụng request đăng nhập bằng AuthRateLimitInterceptor.",
        },
      },
      {
        title: { en: "Method-Level RBAC Security", vi: "Phân quyền RBAC tới từng Endpoint" },
        desc: {
          en: "Enforces strict @PreAuthorize boundaries separating CANDIDATE, HR, and ADMIN capabilities across every controller.",
          vi: "Kiểm soát quyền chi tiết ở mức phương thức bằng @PreAuthorize, tách biệt rõ quyền CANDIDATE, HR và ADMIN.",
        },
      },
      {
        title: { en: "AI CV Parsing & Kanban APIs", vi: "API bóc tách CV AI & Kanban HR" },
        desc: {
          en: "Ingests multipart PDF/DOCX resumes, parses experience/education/skills into JSONB records, and powers HR Kanban stage transitions.",
          vi: "Nhận file CV (PDF/DOCX), trích xuất kinh nghiệm/học vấn/kỹ năng lưu JSONB và cung cấp API chuyển trạng thái Kanban.",
        },
      },
      {
        title: { en: "Onboarding Doc Verification", vi: "Lưu trữ & Xác minh hồ sơ Onboarding" },
        desc: {
          en: "Dedicated OnboardingDocument entities and verification hooks tracking ID and diploma compliance after hiring.",
          vi: "Quản lý chứng từ tiếp nhận nhân sự (CMND/bằng cấp) kèm trạng thái kiểm duyệt PENDING/VERIFIED sau khi trúng tuyển.",
        },
      },
    ],
    architectureFlow: [
      {
        node: "RateLimitInterceptor",
        detail: { en: "Auth Endpoint Abuse Protection", vi: "Chặn spam tại cổng đăng nhập" },
      },
      {
        node: "JwtAuthFilter + RBAC",
        detail: { en: "Spring Security 6 (@PreAuthorize)", vi: "Xác thực JWT & Phân quyền RBAC" },
      },
      {
        node: "Controllers → Services",
        detail: { en: "Jobs · Kanban · AI CV Parser", vi: "Việc làm · Kanban · Đọc CV AI" },
      },
      {
        node: "JPA + PostgreSQL 14",
        detail: { en: "HikariCP & Normalized ATS Tables", vi: "HikariCP & CSDL ATS chuẩn hóa" },
      },
    ],
    stack: [
      {
        layer: { en: "Core & Security", vi: "Core & Bảo mật" },
        tech: "Java 17 · Spring Boot 3 · Spring Security 6 · JWT · OAuth2",
        reason: {
          en: "Enterprise-grade stateless security filter chain and strict validation across ATS endpoints.",
          vi: "Chuỗi bộ lọc bảo mật chuẩn doanh nghiệp, kiểm tra dữ liệu đầu vào chặt chẽ trên mọi endpoint.",
        },
      },
      {
        layer: { en: "Persistence", vi: "Lưu trữ dữ liệu" },
        tech: "PostgreSQL 14+ · Spring Data JPA · Hibernate · HikariCP",
        reason: {
          en: "Normalized relational integrity across Users, Jobs, Applications, CV Records (JSONB), and Onboarding Docs.",
          vi: "Đảm bảo toàn vẹn quan hệ giữa Người dùng, Tin tuyển dụng, Đơn ứng tuyển, CV JSONB và Hồ sơ Onboarding.",
        },
      },
      {
        layer: { en: "Testing & DevOps", vi: "Kiểm thử & DevOps" },
        tech: "JUnit 5 · Mockito · Docker · Docker Compose",
        reason: {
          en: "One-command startup for both PostgreSQL and the Spring Boot API via multi-stage Temurin JRE builds.",
          vi: "Khởi chạy đồng thời PostgreSQL và API Spring Boot chỉ với 1 lệnh docker-compose, image Temurin JRE tối ưu.",
        },
      },
    ],
    engineeringHighlights: [
      {
        en: "Normalized entity schema linking USERS, JOBS, APPLICATIONS, CV_RECORDS (JSONB AI parse output), and ONBOARDING_DOCS.",
        vi: "Thiết kế lược đồ quan hệ chuẩn hóa liên kết chặt chẽ USERS, JOBS, APPLICATIONS, CV_RECORDS (JSONB) và ONBOARDING_DOCS.",
      },
      {
        en: "Implemented multi-stage Docker builds and layered Controller-Service-Repository boundaries verified with JUnit 5 & Mockito.",
        vi: "Áp dụng kiến trúc 3 lớp rõ ràng kèm unit test JUnit 5/Mockito và Docker Compose sẵn sàng chạy sản phẩm.",
      },
    ],
    prerequisites: [
      { en: "Docker & Docker Compose (recommended)", vi: "Docker & Docker Compose (khuyên dùng)" },
      { en: "Or Java JDK 17 + Maven 3.8+ + PostgreSQL 14+", vi: "Hoặc Java JDK 17 + Maven 3.8+ + PostgreSQL 14+" },
    ],
    commands: [
      {
        title: { en: "1. One-Command Docker Compose Startup", vi: "1. Khởi chạy trọn gói qua Docker Compose" },
        code: `git clone https://github.com/khoazandev/smart-hire-backend.git
cd smart-hire-backend
docker-compose up -d --build`,
        note: {
          en: "API listens at http://localhost:8080/api/v1 alongside PostgreSQL 14+.",
          vi: "API phục vụ tại http://localhost:8080/api/v1 cùng PostgreSQL 14+.",
        },
      },
      {
        title: { en: "2. Run Backend Test Suite", vi: "2. Chạy bộ kiểm thử JUnit 5 / Mockito" },
        code: `./mvnw test`,
      },
    ],
    walkthrough: [
      {
        title: { en: "Boot API & PostgreSQL Container", vi: "Khởi động API & PostgreSQL" },
        desc: {
          en: "Run docker-compose up -d --build to launch both the database and Spring Boot API on port 8080.",
          vi: "Chạy docker-compose up -d --build để dựng đồng thời PostgreSQL và server Spring Boot tại cổng 8080.",
        },
      },
      {
        title: { en: "Authenticate & Obtain JWT Pair", vi: "Đăng nhập & Nhận cặp JWT Token" },
        desc: {
          en: "Call /api/v1/auth/login or trigger GitHub OAuth2 to receive Access + Refresh JWT tokens.",
          vi: "Gọi /api/v1/auth/login hoặc xác thực GitHub OAuth2 để nhận Access Token và Refresh Token.",
        },
      },
      {
        title: { en: "Test Job Feeds & AI CV Parsing", vi: "Thử API Việc làm & Đọc CV AI" },
        desc: {
          en: "Upload multipart PDF/DOCX resumes to extract normalized JSON candidate fields or browse active job queries.",
          vi: "Gửi multipart file PDF/DOCX để bóc tách dữ liệu ứng viên dạng JSON hoặc truy vấn danh sách tin tuyển dụng.",
        },
      },
      {
        title: { en: "Connect SmartHire Frontend", vi: "Kết nối với Frontend SmartHire" },
        desc: {
          en: "Point smart-hire-web's NEXT_PUBLIC_API_URL to http://localhost:8080 to drive the full ATS UI live.",
          vi: "Trỏ NEXT_PUBLIC_API_URL trong smart-hire-web về http://localhost:8080 để sử dụng giao diện ATS đầy đủ.",
        },
      },
    ],
    tips: [
      {
        en: "When running manually without Docker, export SPRING_DATASOURCE_URL, SPRING_DATASOURCE_USERNAME, and credentials before starting Maven.",
        vi: "Nếu chạy thủ công không dùng Docker, nhớ khai báo SPRING_DATASOURCE_URL và tài khoản PostgreSQL trước khi chạy Maven.",
      },
    ],
  },
];

export function getProjectDetail(slug: string | null): ProjectDetail | undefined {
  if (!slug) return undefined;
  return PROJECT_DETAILS.find((p) => p.slug === slug);
}

export function filterProjectsByTech(tech: string): ProjectDetail[] {
  if (tech === "All") return PROJECT_DETAILS;
  return PROJECT_DETAILS.filter((p) => p.tech.includes(tech));
}
