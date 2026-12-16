"use client";

import Link from "next/link";
import { FiArrowLeft, FiFolder } from "react-icons/fi";
import { useLocale } from "./i18n";
import ParticleField from "./components/ParticleField";
import CustomCursor from "./components/CustomCursor";

export default function NotFound() {
  const { t } = useLocale();

  return (
    <>
      <ParticleField />
      <CustomCursor />

      <main
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "32px 20px",
        }}
      >
        <section
          className="detail-hero"
          style={{
            maxWidth: 560,
            width: "100%",
            textAlign: "center",
            background:
              "linear-gradient(135deg, rgba(0, 255, 136, 0.1), rgba(59, 130, 246, 0.1))",
          }}
        >
          <div className="hero-badge" style={{ margin: "0 auto 18px" }}>
            {t("notFound.badge")}
          </div>

          <h1
            className="detail-hero-title"
            style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)", marginBottom: 12 }}
          >
            {t("notFound.title")}
          </h1>

          <p
            className="detail-hero-tagline"
            style={{ margin: "0 auto 28px", maxWidth: 420 }}
          >
            {t("notFound.desc")}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <Link href="/" className="btn btn-primary">
              <FiArrowLeft size={16} />
              {t("notFound.home")}
            </Link>
            <Link href="/#projects" className="btn btn-outline">
              <FiFolder size={16} />
              {t("notFound.projects")}
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
