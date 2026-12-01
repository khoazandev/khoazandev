"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX, FiArrowUpRight } from "react-icons/fi";
import { useLocale } from "../i18n";

interface SearchResult {
  title: string;
  subtitle: string;
  section: string;
  href: string;
  projectSlug?: string;
}

export default function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, locale } = useLocale();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, handleClose]);

  const isVi = locale === "vi";
  const allItems: SearchResult[] = [
    {
      title: isVi
        ? "AdsAgency.vn — Thực tập sinh Thiết kế & Lập trình Web"
        : "AdsAgency.vn — Web Designer & Frontend Intern",
      subtitle: isVi
        ? "07/2026 – 10/2026 · 10+ Website & Landing Page · PageSpeed 85+ · Figma"
        : "07/2026 – 10/2026 · 10+ Websites · PageSpeed 85+ · Figma",
      section: t("nav.experience"),
      href: "#experience",
    },
    {
      title: isVi
        ? "YOOT Edu — Thực tập sinh Lập trình Frontend"
        : "YOOT Edu — Frontend Developer Intern",
      subtitle: isVi
        ? "04/2026 – 07/2026 · React.js · TypeScript · Redux Toolkit · Lighthouse 88+"
        : "04/2026 – 07/2026 · React.js · TypeScript · Redux Toolkit · Lighthouse 88+",
      section: t("nav.experience"),
      href: "#experience",
    },
    {
      title: isVi
        ? "SmartHire – Nền tảng Tuyển dụng & Ứng tuyển"
        : "SmartHire – Recruitment Platform",
      subtitle: isVi
        ? "Next.js · TypeScript · Zustand · Bảng Kanban · CV Builder"
        : "Next.js · TypeScript · Zustand · Kanban · CV Builder",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "smarthire",
    },
    {
      title: isVi
        ? "IELTS Mock Test & AI Platform – Thi thử & Chấm điểm AI"
        : "IELTS Mock Test & AI Platform",
      subtitle: isVi
        ? "React.js · Vite · Gemini AI SDK · Thu âm Speaking & Sóng âm"
        : "React.js · Vite · Gemini AI SDK · MediaRecorder API",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "ielts-web",
    },
    {
      title: isVi
        ? "Axiom – Hệ điều hành Phòng họp Doanh nghiệp"
        : "Axiom – Enterprise Meeting OS",
      subtitle: isVi
        ? "Next.js 16 · FastAPI · LiveKit WebRTC · Live RAG · Hiệu ứng Camera"
        : "Next.js 16 · FastAPI · LiveKit WebRTC · Live RAG · Camera Effects",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "axiom",
    },
    {
      title: isVi
        ? "InterviewBridge AI – Trợ lý Phỏng vấn Song ngữ"
        : "InterviewBridge AI – Bilingual Copilot",
      subtitle: isVi
        ? "Electron · GPU CTranslate2 · Gemini AI SDK · npx CLI · Phỏng vấn CV+JD · v1.0"
        : "Electron · GPU CTranslate2 · Gemini AI SDK · npx CLI · v1.0.0",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "interviewbridge-ai",
    },
    {
      title: isVi
        ? "Multi Agent CLI – App Rust & Workbench WSL"
        : "Multi Agent CLI – Rust Workbench",
      subtitle: isVi
        ? "Rust (eframe) · Go · WSL Herdr · Quản lý đa phiên Agent · v1.0"
        : "Rust (eframe) · Go · WSL Herdr · Multi-Project Agent Manager · v1.0.0",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "multi-agent-cli",
    },
    {
      title: isVi
        ? "WordPress Agent Skills – Bộ Skill Chuẩn Agency"
        : "WordPress Agent Skills – Agency Pack",
      subtitle: isVi
        ? "Node.js ESM · PHP · Flatsome · CLI npx nguyên tử · CI đa hệ điều hành"
        : "Node.js ESM · PHP · Flatsome · Atomic npx CLI · Multi-OS CI",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "wordpress-agent-skills",
    },
    {
      title: isVi
        ? "NovaCart – Nền tảng Thương mại Điện tử"
        : "NovaCart – E-Commerce Platform",
      subtitle: isVi
        ? "React.js · Vite · Context API + useReducer · Trang quản trị Admin"
        : "React.js · Vite · Context API + useReducer · Admin Dashboard",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "novacart",
    },
    {
      title: isVi
        ? "SmartHire – Hệ thống Backend Enterprise API"
        : "SmartHire – Enterprise Backend API",
      subtitle: isVi
        ? "Java · Spring Boot · Spring Security · Xác thực JWT & RBAC"
        : "Java · Spring Boot · Spring Security · JWT & RBAC",
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: "smarthire-backend",
    },
    {
      title: "React.js / Next.js / TypeScript / TailwindCSS",
      subtitle: isVi
        ? "Frontend chuyên sâu & Chuyển đổi Figma chuẩn Pixel-Perfect"
        : "Frontend & Pixel-Perfect Figma Slicing",
      section: t("nav.skills"),
      href: "#skills",
    },
    {
      title: "Redux Toolkit / Zustand / React Hook Form / Zod",
      subtitle: isVi
        ? "Quản lý State, Kiểm tra Form & Axios Interceptors"
        : "State Management, Validation & Axios Interceptors",
      section: t("nav.skills"),
      href: "#skills",
    },
    {
      title: isVi
        ? "Top 16 Olympic Tin học Sinh viên Toàn quốc (OLP)"
        : "Top 16 National Olympiad in Informatics (OLP)",
      subtitle: isVi
        ? "Bảng thi đấu PROCON · Giải thưởng 2025"
        : "PROCON Division · 2025",
      section: t("nav.about"),
      href: "#about",
    },
    {
      title: isVi
        ? "ĐH HUTECH — Kỹ thuật Phần mềm (2022–2026)"
        : "HUTECH — Software Engineering (2022–2026)",
      subtitle: "GPA: 3.3 / 4.0",
      section: t("nav.about"),
      href: "#about",
    },
    {
      title: t("contact.title"),
      subtitle: "levankhoa2004@gmail.com · 0766 772 215",
      section: t("nav.contact"),
      href: "#contact",
    },
  ];

  const q = query.trim().toLowerCase();
  const results = q.length > 0
    ? allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q),
      )
    : allItems.slice(0, 6);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="search-container"
            initial={{ y: -24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="search-input-row">
              <FiSearch size={20} />
              <input
                ref={inputRef}
                type="text"
                className="search-input"
                placeholder={t("search.placeholder")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className="search-close-btn" onClick={handleClose} aria-label="Close search">
                <FiX size={20} />
              </button>
            </div>

            {results.length > 0 ? (
              <div className="search-results">
                {q.length === 0 && (
                  <div className="search-group-label">{t("search.quickLinks")}</div>
                )}
                {results.map((r, i) =>
                  r.projectSlug ? (
                    <Link
                      key={i}
                      href={`/projects/${r.projectSlug}`}
                      className="search-result-item"
                      onClick={handleClose}
                    >
                      <div>
                        <div className="search-result-title">{r.title}</div>
                        <div className="search-result-sub">{r.subtitle}</div>
                      </div>
                      <span className="search-result-section">
                        {r.section} <FiArrowUpRight size={14} />
                      </span>
                    </Link>
                  ) : (
                    <a
                      key={i}
                      href={r.href}
                      className="search-result-item"
                      onClick={handleClose}
                    >
                      <div>
                        <div className="search-result-title">{r.title}</div>
                        <div className="search-result-sub">{r.subtitle}</div>
                      </div>
                      <span className="search-result-section">
                        {r.section} <FiArrowUpRight size={14} />
                      </span>
                    </a>
                  ),
                )}
              </div>
            ) : (
              <div className="search-no-results">
                {t("search.noResults")}
              </div>
            )}
          </motion.div>

          <div className="search-backdrop" onClick={handleClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
