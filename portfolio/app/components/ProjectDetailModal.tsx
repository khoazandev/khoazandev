"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiExternalLink,
  FiGithub,
  FiDownload,
  FiCopy,
  FiCheck,
  FiShare2,
  FiChevronLeft,
  FiChevronRight,
  FiLayers,
  FiCpu,
  FiTerminal,
  FiAlertCircle,
  FiCheckCircle,
  FiZap,
  FiArrowRight,
  FiBookOpen,
} from "react-icons/fi";
import { useLocale } from "../i18n";
import { PROJECT_DETAILS, getProjectDetail, type ProjectDetail } from "../data/projectDetails";

type DetailTab = "overview" | "architecture" | "usage";

interface ProjectDetailModalProps {
  slug: string | null;
  onClose: () => void;
  onSelectSlug: (slug: string) => void;
}

function ProjectDetailDialog({
  project,
  onClose,
  onSelectSlug,
}: {
  project: ProjectDetail;
  onClose: () => void;
  onSelectSlug: (slug: string) => void;
}) {
  const { locale, t } = useLocale();
  const [tab, setTab] = useState<DetailTab>("overview");
  const [copiedShare, setCopiedShare] = useState(false);
  const [copiedCmdIdx, setCopiedCmdIdx] = useState<number | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const currentIdx = PROJECT_DETAILS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECT_DETAILS[(currentIdx - 1 + PROJECT_DETAILS.length) % PROJECT_DETAILS.length];
  const nextProject = PROJECT_DETAILS[(currentIdx + 1) % PROJECT_DETAILS.length];

  const handleTabChange = (nextTab: DetailTab) => {
    setTab(nextTab);
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  };

  const handleCopyShare = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?project=${project.slug}`;
    navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleCopyCommand = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCmdIdx(idx);
    setTimeout(() => {
      setCopiedCmdIdx((prev) => (prev === idx ? null : prev));
    }, 2000);
  };

  const tabs: { id: DetailTab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: t("detail.tab.overview"), icon: <FiBookOpen size={15} /> },
    { id: "architecture", label: t("detail.tab.architecture"), icon: <FiLayers size={15} /> },
    { id: "usage", label: t("detail.tab.usage"), icon: <FiTerminal size={15} /> },
  ];

  return (
    <motion.div
      className="project-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 18, scale: 0.97 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="project-modal-header" style={{ background: project.accent }}>
        <div className="project-modal-top-bar">
          <div className="project-modal-badges">
            <span className="project-modal-category">{project.category[locale]}</span>
            <span className="project-modal-status">
              <span className="status-dot" />
              {project.status[locale]}
            </span>
          </div>
          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label={t("detail.close")}
          >
            <FiX size={18} />
          </button>
        </div>

        <div className="project-modal-role">{project.role[locale]}</div>
        <h2 id="project-modal-title" className="project-modal-title">
          {project.title}
        </h2>
        <p className="project-modal-tagline">{project.tagline[locale]}</p>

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
              {t("projects.release")}
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-action-btn"
          >
            <FiGithub size={15} />
            {t("projects.sourceCode")}
          </a>
          <button type="button" className="project-action-btn" onClick={handleCopyShare}>
            {copiedShare ? <FiCheck size={15} /> : <FiShare2 size={15} />}
            {copiedShare ? t("detail.linkCopied") : t("detail.shareLink")}
          </button>
        </div>

        <div className="project-modal-metrics">
          {project.metrics.map((m) => (
            <div className="project-modal-metric" key={m.value}>
              <div className="project-modal-metric-val">{m.value}</div>
              <div className="project-modal-metric-lbl">{m.label[locale]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="project-modal-tabs" role="tablist">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`project-modal-tab${tab === item.id ? " active" : ""}`}
            onClick={() => handleTabChange(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* Scrollable Body */}
      <div className="project-modal-body" ref={bodyRef}>
        {tab === "overview" && (
          <div className="detail-tab-panel">
            {project.preview && (
              <div className="detail-preview-frame">
                <div className="project-browser-bar">
                  <span className="browser-dot red" />
                  <span className="browser-dot yellow" />
                  <span className="browser-dot green" />
                  <span className="browser-url">
                    {(project.live || project.github).replace("https://", "")}
                  </span>
                </div>
                <div className="detail-preview-img-wrap">
                  <Image
                    src={project.preview}
                    alt={project.title}
                    width={960}
                    height={540}
                    className="detail-preview-img"
                  />
                </div>
              </div>
            )}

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
              <h3 className="detail-section-heading">{t("detail.features")}</h3>
              <div className="detail-feature-grid">
                {project.features.map((feat, idx) => (
                  <div className="detail-feature-card" key={feat.title.en}>
                    <div className="detail-feature-num">{String(idx + 1).padStart(2, "0")}</div>
                    <h4>{feat.title[locale]}</h4>
                    <p>{feat.desc[locale]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "architecture" && (
          <div className="detail-tab-panel">
            <div className="detail-section-block">
              <h3 className="detail-section-heading">
                <FiCpu size={16} />
                <span>{t("detail.architectureFlow")}</span>
              </h3>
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
              <h3 className="detail-section-heading">{t("detail.techStack")}</h3>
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
              <h3 className="detail-section-heading">{t("detail.engineering")}</h3>
              <ul className="detail-engineering-list">
                {project.engineeringHighlights.map((hl) => (
                  <li key={hl.en}>
                    <FiCheckCircle size={15} className="highlight-icon" />
                    <span>{hl[locale]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === "usage" && (
          <div className="detail-tab-panel">
            <div className="detail-section-block">
              <h3 className="detail-section-heading">{t("detail.prerequisites")}</h3>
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
              <h3 className="detail-section-heading">
                <FiTerminal size={16} />
                <span>{t("detail.quickStart")}</span>
              </h3>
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
              <h3 className="detail-section-heading">{t("detail.walkthrough")}</h3>
              <div className="detail-walkthrough">
                {project.walkthrough.map((step, idx) => (
                  <div className="detail-step-item" key={step.title.en}>
                    <div className="detail-step-num">{String(idx + 1).padStart(2, "0")}</div>
                    <div className="detail-step-content">
                      <h4>{step.title[locale]}</h4>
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
          </div>
        )}
      </div>

      {/* Footer Prev/Next */}
      <div className="project-modal-footer">
        <button
          type="button"
          className="project-modal-nav-btn"
          onClick={() => onSelectSlug(prevProject.slug)}
        >
          <FiChevronLeft size={16} />
          <div className="project-modal-nav-text">
            <span className="project-modal-nav-lbl">{t("detail.prevProject")}</span>
            <span className="project-modal-nav-title">{prevProject.title}</span>
          </div>
        </button>

        <span className="project-modal-counter">
          {currentIdx + 1} / {PROJECT_DETAILS.length}
        </span>

        <button
          type="button"
          className="project-modal-nav-btn next"
          onClick={() => onSelectSlug(nextProject.slug)}
        >
          <div className="project-modal-nav-text right">
            <span className="project-modal-nav-lbl">{t("detail.nextProject")}</span>
            <span className="project-modal-nav-title">{nextProject.title}</span>
          </div>
          <FiChevronRight size={16} />
        </button>
      </div>
    </motion.div>
  );
}

export default function ProjectDetailModal({
  slug,
  onClose,
  onSelectSlug,
}: ProjectDetailModalProps) {
  const project = getProjectDetail(slug);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
        if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;
        const idx = PROJECT_DETAILS.findIndex((p) => p.slug === project.slug);
        const nextIdx =
          e.key === "ArrowRight"
            ? (idx + 1) % PROJECT_DETAILS.length
            : (idx - 1 + PROJECT_DETAILS.length) % PROJECT_DETAILS.length;
        onSelectSlug(PROJECT_DETAILS[nextIdx].slug);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onSelectSlug]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <ProjectDetailDialog
            key={project.slug}
            project={project}
            onClose={onClose}
            onSelectSlug={onSelectSlug}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
