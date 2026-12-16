"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiDownload,
  FiCopy,
  FiCheck,
  FiShare2,
  FiMoon,
  FiSun,
  FiChevronLeft,
  FiChevronRight,
  FiLayers,
  FiCpu,
  FiTerminal,
  FiAlertCircle,
  FiCheckCircle,
  FiZap,
  FiBookOpen,
  FiSearch,
} from "react-icons/fi";
import { useLocale } from "../i18n";
import { useTheme } from "./ThemeProvider";
import ParticleField from "./ParticleField";
import CustomCursor from "./CustomCursor";
import SearchOverlay from "./SearchOverlay";
import LiveChat from "./LiveChat";
import { PROJECT_DETAILS, getProjectDetail } from "../data/projectDetails";

export default function ProjectDetailView({ slug }: { slug: string }) {
  const project = getProjectDetail(slug);
  const { locale, setLocale, t } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { scrollYProgress } = useScroll();
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedCmdIdx, setCopiedCmdIdx] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const shareTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cmdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
      if (cmdTimerRef.current) clearTimeout(cmdTimerRef.current);
    };
  }, []);

  if (!project) return null;

  const currentIdx = PROJECT_DETAILS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECT_DETAILS[(currentIdx - 1 + PROJECT_DETAILS.length) % PROJECT_DETAILS.length];
  const nextProject = PROJECT_DETAILS[(currentIdx + 1) % PROJECT_DETAILS.length];

  const handleCopyShare = async () => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      if (shareTimerRef.current) clearTimeout(shareTimerRef.current);
      shareTimerRef.current = setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Clipboard access can be denied in insecure or unfocused contexts.
    }
  };

  const handleCopyCommand = async (code: string, idx: number) => {
    if (!navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCmdIdx(idx);
      if (cmdTimerRef.current) clearTimeout(cmdTimerRef.current);
      cmdTimerRef.current = setTimeout(() => {
        setCopiedCmdIdx((prev) => (prev === idx ? null : prev));
      }, 2000);
    } catch {
      // Clipboard access can be denied in insecure or unfocused contexts.
    }
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <ParticleField />
      <CustomCursor />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <LiveChat />

      <header className="detail-navbar">
        <div className="detail-navbar-inner">
          <Link href="/#projects" className="detail-back-link">
            <FiArrowLeft size={16} />
            <span>{t("detail.backPortfolio")}</span>
          </Link>

          <nav className="detail-nav-links" aria-label="Case study sections">
            <a href="#overview">{t("detail.tab.overview")}</a>
            <a href="#architecture">{t("detail.tab.architecture")}</a>
            <a href="#usage">{t("detail.tab.usage")}</a>
          </nav>

          <div className="navbar-right">
            <button
              type="button"
              className="search-trigger-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <FiSearch size={15} />
              <span className="search-trigger-text">{t("nav.searchHint")}</span>
              <kbd className="search-kbd">⌘K</kbd>
            </button>

            <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Theme toggle">
              {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>

            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLocale(locale === "en" ? "vi" : "en")}
              aria-label="Toggle language"
            >
              <span className={locale === "en" ? "active" : ""}>EN</span>
              <span className="lang-divider">/</span>
              <span className={locale === "vi" ? "active" : ""}>VI</span>
            </button>
          </div>
        </div>
      </header>

      <main className="detail-page-main">
        {/* Hero */}
        <section className="detail-hero" style={{ background: project.accent }}>
          <div className="detail-breadcrumb">
            <Link href="/">khoa.dev</Link>
            <span>/</span>
            <Link href="/#projects">{t("nav.projects").toLowerCase()}</Link>
            <span>/</span>
            <span className="detail-breadcrumb-current">{project.slug}</span>
          </div>

          <div className="project-modal-badges detail-hero-badges">
            <span className="project-modal-category">{project.category[locale]}</span>
            <span className="project-modal-status">
              <span className="status-dot" />
              {project.status[locale]}
            </span>
            <span className="detail-hero-role">{project.role[locale]}</span>
          </div>

          <h1 className="detail-hero-title">{project.title}</h1>
          <p className="detail-hero-tagline">{project.tagline[locale]}</p>

          <div className="project-modal-actions">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-btn primary"
              >
                <FiExternalLink size={15} />
                {t("projects.liveDemo")}
              </a>
            )}
            {project.release && (
              <a
                href={project.release}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-btn primary"
              >
                <FiDownload size={15} />
                {project.releaseLabel?.[locale] ?? t("projects.release")}
              </a>
            )}
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-btn"
              >
                <FiGithub size={15} />
                {t("projects.sourceCode")}
              </a>
            ) : (
              <span className="project-action-btn is-private">
                <FiLock size={14} />
                {t("projects.privateRepo")}
              </span>
            )}
            {project.secondaryGithub && (
              <a
                href={project.secondaryGithub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-btn"
              >
                <FiGithub size={15} />
                {project.secondaryGithub.label[locale]}
              </a>
            )}
            <button type="button" className="project-action-btn" onClick={handleCopyShare}>
              {copiedShare ? <FiCheck size={15} /> : <FiShare2 size={15} />}
              {copiedShare ? t("detail.linkCopied") : t("detail.shareLink")}
            </button>
          </div>

          <div className="detail-metrics">
            {project.metrics.map((m) => (
              <div className="project-modal-metric" key={m.value}>
                <div className="project-modal-metric-val">{m.value}</div>
                <div className="project-modal-metric-lbl">{m.label[locale]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Browser Preview */}
        {project.preview && (
          <section className="detail-preview-frame detail-preview-showcase">
            <div className="project-browser-bar">
              <span className="browser-dot red" />
              <span className="browser-dot yellow" />
              <span className="browser-dot green" />
              <span className="browser-url">
                {(project.live || project.github || `khoa.dev/projects/${project.slug}`).replace(/^https?:\/\//, "")}
              </span>
            </div>
            <div className="detail-preview-img-wrap detail-preview-img-tall">
              <Image
                src={project.preview}
                alt={project.title}
                width={1120}
                height={630}
                priority
                className="detail-preview-img"
              />
            </div>
          </section>
        )}

        {/* Section 01: Overview & Features */}
        <section id="overview" className="detail-section">
          <div className="detail-section-eyebrow">
            <FiBookOpen size={15} />
            <span>01 // {t("detail.tab.overview")}</span>
          </div>

          <div className="detail-split-grid">
            <div className="detail-info-card">
              <div className="detail-card-head challenge">
                <FiAlertCircle size={16} />
                <span>{t("detail.problem")}</span>
              </div>
              <p>{project.problem[locale]}</p>
            </div>
            <div className="detail-info-card">
              <div className="detail-card-head solution">
                <FiCheckCircle size={16} />
                <span>{t("detail.solution")}</span>
              </div>
              <p>{project.solution[locale]}</p>
            </div>
          </div>

          <div className="detail-section-block">
            <h2 className="detail-section-heading">{t("detail.features")}</h2>
            <div className="detail-feature-grid">
              {project.features.map((feat, idx) => (
                <div className="detail-feature-card" key={feat.title.en}>
                  <div className="detail-feature-num">{String(idx + 1).padStart(2, "0")}</div>
                  <h3>{feat.title[locale]}</h3>
                  <p>{feat.desc[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 02: Architecture & Tech */}
        <section id="architecture" className="detail-section">
          <div className="detail-section-eyebrow">
            <FiLayers size={15} />
            <span>02 // {t("detail.tab.architecture")}</span>
          </div>

          <div className="detail-section-block">
            <h2 className="detail-section-heading">
              <FiCpu size={16} />
              <span>{t("detail.architectureFlow")}</span>
            </h2>
            <div className="detail-flow">
              {project.architectureFlow.map((step, idx) => (
                <div className="detail-flow-step-wrap" key={step.node}>
                  <div className="detail-flow-node">
                    <div className="detail-flow-title">{step.node}</div>
                    <div className="detail-flow-sub">{step.detail[locale]}</div>
                  </div>
                  {idx < project.architectureFlow.length - 1 && (
                    <FiArrowRight size={16} className="detail-flow-arrow" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section-block">
            <h2 className="detail-section-heading">{t("detail.techStack")}</h2>
            <div className="detail-stack-list">
              {project.stack.map((item) => (
                <div className="detail-stack-row" key={item.layer.en}>
                  <div className="detail-stack-meta">
                    <span className="detail-stack-layer">{item.layer[locale]}</span>
                    <span className="detail-stack-tech">{item.tech}</span>
                  </div>
                  <p className="detail-stack-reason">{item.reason[locale]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section-block">
            <h2 className="detail-section-heading">{t("detail.engineering")}</h2>
            <ul className="detail-engineering-list">
              {project.engineeringHighlights.map((hl) => (
                <li key={hl.en}>
                  <FiCheckCircle size={15} className="highlight-icon" />
                  <span>{hl[locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 03: How to Use & Setup */}
        <section id="usage" className="detail-section">
          <div className="detail-section-eyebrow">
            <FiTerminal size={15} />
            <span>03 // {t("detail.tab.usage")}</span>
          </div>

          <div className="detail-section-block">
            <h2 className="detail-section-heading">{t("detail.prerequisites")}</h2>
            <div className="detail-prereq-list">
              {project.prerequisites.map((req) => (
                <span className="detail-prereq-pill" key={req.en}>
                  <FiCheckCircle size={13} />
                  <span>{req[locale]}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="detail-section-block">
            <h2 className="detail-section-heading">
              <FiTerminal size={16} />
              <span>{t("detail.quickStart")}</span>
            </h2>
            <div className="detail-commands-stack">
              {project.commands.map((cmd, idx) => (
                <div className="detail-terminal" key={cmd.title.en}>
                  <div className="detail-terminal-bar">
                    <div className="detail-terminal-dots">
                      <span className="browser-dot red" />
                      <span className="browser-dot yellow" />
                      <span className="browser-dot green" />
                      <span className="detail-terminal-title">{cmd.title[locale]}</span>
                    </div>
                    <button
                      type="button"
                      className="detail-copy-btn"
                      onClick={() => handleCopyCommand(cmd.code, idx)}
                    >
                      {copiedCmdIdx === idx ? <FiCheck size={13} /> : <FiCopy size={13} />}
                      <span>{copiedCmdIdx === idx ? t("detail.copiedCmd") : t("detail.copyCmd")}</span>
                    </button>
                  </div>
                  <pre className="detail-terminal-pre">
                    <code>{cmd.code}</code>
                  </pre>
                  {cmd.note && <div className="detail-terminal-note">{cmd.note[locale]}</div>}
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section-block">
            <h2 className="detail-section-heading">{t("detail.walkthrough")}</h2>
            <div className="detail-walkthrough">
              {project.walkthrough.map((step, idx) => (
                <div className="detail-step-item" key={step.title.en}>
                  <div className="detail-step-num">{String(idx + 1).padStart(2, "0")}</div>
                  <div className="detail-step-content">
                    <h3>{step.title[locale]}</h3>
                    <p>{step.desc[locale]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-tips">
            <div className="detail-tips-head">
              <FiZap size={15} />
              <span>{t("detail.tips")}</span>
            </div>
            <ul>
              {project.tips.map((tip) => (
                <li key={tip.en}>{tip[locale]}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Continue Exploring */}
        <section className="detail-explore-nav">
          <div className="detail-explore-head">
            <div>
              <div className="detail-explore-kicker">
                {currentIdx + 1} / {PROJECT_DETAILS.length}
              </div>
              <h2>{t("detail.continueExploring")}</h2>
            </div>
            <Link href="/#projects" className="detail-all-link">
              {t("detail.allProjects")}
            </Link>
          </div>

          <div className="detail-explore-grid">
            <Link href={`/projects/${prevProject.slug}`} className="detail-explore-card">
              <div className="detail-explore-dir">
                <FiChevronLeft size={15} />
                <span>{t("detail.prevProject")}</span>
              </div>
              <div className="detail-explore-title">{prevProject.title}</div>
              <div className="detail-explore-cat">{prevProject.category[locale]}</div>
            </Link>

            <Link href={`/projects/${nextProject.slug}`} className="detail-explore-card right">
              <div className="detail-explore-dir right">
                <span>{t("detail.nextProject")}</span>
                <FiChevronRight size={15} />
              </div>
              <div className="detail-explore-title">{nextProject.title}</div>
              <div className="detail-explore-cat">{nextProject.category[locale]}</div>
            </Link>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>
            © 2026{" "}
            <a href="https://github.com/khoazandev" target="_blank" rel="noopener noreferrer">
              Lê Văn Khoa
            </a>
            . {t("footer.text")}
          </p>
        </div>
      </footer>
    </>
  );
}
