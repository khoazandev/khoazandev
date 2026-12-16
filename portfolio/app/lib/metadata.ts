import type { Metadata } from "next";
import type { ProjectDetail } from "../data/projectDetails";

export const SITE_ORIGIN = "https://khoazandev.github.io";
export const SITE_BASE_PATH = "/khoazandev";
export const SITE_URL = `${SITE_ORIGIN}${SITE_BASE_PATH}/`;
export const OG_TITLE =
  "Lê Văn Khoa — Frontend Developer (React.js / Next.js) & Full-Stack Engineer";
export const OG_DESC =
  "Software Engineering graduate (HUTECH) · 2 Internships · 10+ Production Websites · Lighthouse 88+ · Top 16 National Olympiad in Informatics.";
export const OG_IMAGE = `${SITE_ORIGIN}${SITE_BASE_PATH}/og-image.png`;

export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lê Văn Khoa — Frontend Developer (React.js / Next.js)",
    template: "%s — Lê Văn Khoa",
  },
  description: OG_DESC,
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [{ url: `${SITE_BASE_PATH}/favicon.svg`, type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: OG_TITLE,
    description: OG_DESC,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: OG_DESC,
    images: [OG_IMAGE],
  },
};

export function buildProjectMetadata(project: ProjectDetail): Metadata {
  const pageUrl = `${SITE_URL}projects/${project.slug}/`;
  const fullTitle = `${project.title} — Lê Văn Khoa`;
  const description = project.tagline.en;
  const imageUrl = project.preview
    ? `${SITE_ORIGIN}${project.preview}`
    : OG_IMAGE;

  return {
    title: project.title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title: fullTitle,
      description,
      images: [{ url: imageUrl, alt: project.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
