"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX, FiArrowUpRight } from "react-icons/fi";
import { useLocale } from "../i18n";
import { PROJECT_DETAILS } from "../data/projectDetails";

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
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(timer);
  }, [open]);

  const handleClose = useCallback(() => {
    setQuery("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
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
    ...PROJECT_DETAILS.map((p) => ({
      title: p.searchTitle[locale],
      subtitle: p.searchSubtitle[locale],
      section: t("nav.projects"),
      href: "#projects",
      projectSlug: p.slug,
    })),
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
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.searchHint")}
            initial={{ y: -24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="search-input-row">
              <FiSearch size={20} aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                className="search-input"
                placeholder={t("search.placeholder")}
                aria-label={t("search.placeholder")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="button" className="search-close-btn" onClick={handleClose} aria-label="Close search">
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
