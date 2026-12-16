"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX, FiArrowUpRight } from "react-icons/fi";
import { useLocale } from "../i18n";
import { buildSearchItems, filterSearchItems } from "../lib/search";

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

  const allItems = useMemo(() => buildSearchItems(locale, t), [locale, t]);
  const results = useMemo(() => filterSearchItems(allItems, query), [allItems, query]);
  const q = query.trim();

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
                {results.map((r) => (
                  <Link
                    key={`${r.href}-${r.title}`}
                    href={r.projectSlug ? `/projects/${r.projectSlug}` : r.href}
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
                ))}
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
