import type { Locale } from "../i18n";
import { PROJECT_DETAILS } from "../data/projectDetails";

export interface SearchResult {
  title: string;
  subtitle: string;
  section: string;
  href: string;
  projectSlug?: string;
  keywords: string;
}

export function normalizeSearchText(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

export function buildSearchItems(
  locale: Locale,
  t: (key: string) => string,
): SearchResult[] {
  const isVi = locale === "vi";

  return [
    {
      title: isVi
        ? "AdsAgency.vn — Thực tập sinh Thiết kế & Lập trình Web"
        : "AdsAgency.vn — Web Designer & Frontend Intern",
      subtitle: isVi
        ? "07/2026 – 10/2026 · 10+ Website & Landing Page · PageSpeed 85+ · Figma"
        : "07/2026 – 10/2026 · 10+ Websites · PageSpeed 85+ · Figma",
      section: t("nav.experience"),
      href: "/#experience",
      keywords:
        "AdsAgency.vn Web Designer Frontend Intern Thực tập sinh Thiết kế Lập trình Web Figma WordPress SEO PageSpeed experience kinh nghiệm",
    },
    {
      title: isVi
        ? "YOOT Edu — Thực tập sinh Lập trình Frontend"
        : "YOOT Edu — Frontend Developer Intern",
      subtitle: isVi
        ? "04/2026 – 07/2026 · React.js · TypeScript · Redux Toolkit · Lighthouse 88+"
        : "04/2026 – 07/2026 · React.js · TypeScript · Redux Toolkit · Lighthouse 88+",
      section: t("nav.experience"),
      href: "/#experience",
      keywords:
        "YOOT Edu Frontend Developer Intern Thực tập sinh Lập trình Frontend React.js TypeScript Redux Toolkit Axios TailwindCSS Lighthouse experience kinh nghiệm",
    },
    ...PROJECT_DETAILS.map((p) => ({
      title: p.searchTitle[locale],
      subtitle: p.searchSubtitle[locale],
      section: t("nav.projects"),
      href: `/projects/${p.slug}`,
      projectSlug: p.slug,
      keywords: [
        p.title,
        p.slug,
        p.searchTitle.en,
        p.searchTitle.vi,
        p.searchSubtitle.en,
        p.searchSubtitle.vi,
        p.category.en,
        p.category.vi,
        p.cardDesc.en,
        p.cardDesc.vi,
        ...p.tech,
      ].join(" "),
    })),
    {
      title: "React.js / Next.js / TypeScript / TailwindCSS",
      subtitle: isVi
        ? "Frontend chuyên sâu & Chuyển đổi Figma chuẩn Pixel-Perfect"
        : "Frontend & Pixel-Perfect Figma Slicing",
      section: t("nav.skills"),
      href: "/#skills",
      keywords:
        "React.js Next.js TypeScript TailwindCSS Framer Motion Figma UI UX Pixel-Perfect Frontend skills kỹ năng",
    },
    {
      title: "Redux Toolkit / Zustand / React Hook Form / Zod",
      subtitle: isVi
        ? "Quản lý State, Kiểm tra Form & Axios Interceptors"
        : "State Management, Validation & Axios Interceptors",
      section: t("nav.skills"),
      href: "/#skills",
      keywords:
        "Redux Toolkit Zustand React Hook Form Zod Axios Interceptors RESTful API State Management Quản lý State skills kỹ năng",
    },
    {
      title: "Rust / Java Spring Boot / FastAPI / Docker",
      subtitle: isVi
        ? "Backend, Hệ thống, Desktop & Tự động hóa CI/CD"
        : "Backend, Systems, Desktop & CI/CD Tooling",
      section: t("nav.skills"),
      href: "/#skills",
      keywords:
        "Rust Java Spring Boot Spring Security FastAPI Python PostgreSQL MySQL Docker GitHub Actions Electron LiveKit backend systems skills kỹ năng",
    },
    {
      title: isVi
        ? "Top 16 Olympic Tin học Sinh viên Toàn quốc (OLP)"
        : "Top 16 National Olympiad in Informatics (OLP)",
      subtitle: isVi
        ? "Bảng thi đấu PROCON · Giải thưởng 2025"
        : "PROCON Division · 2025",
      section: t("nav.about"),
      href: "/#about",
      keywords:
        "Top 16 National Olympiad in Informatics OLP Olympic Tin học Sinh viên Toàn quốc PROCON awards giải thưởng thành tích HUTECH",
    },
    {
      title: isVi
        ? "ĐH HUTECH — Kỹ thuật Phần mềm (2022–2026)"
        : "HUTECH — Software Engineering (2022–2026)",
      subtitle: "GPA: 3.3 / 4.0",
      section: t("nav.about"),
      href: "/#about",
      keywords:
        "HUTECH Software Engineering Kỹ thuật Phần mềm GPA 3.3 education học vấn university đại học",
    },
    {
      title: t("contact.title"),
      subtitle: "levankhoa2004@gmail.com · 0766 772 215",
      section: t("nav.contact"),
      href: "/#contact",
      keywords:
        "contact liên hệ email phone sđt cv resume linkedin github levankhoa2004@gmail.com 0766772215",
    },
  ];
}

export function filterSearchItems(
  items: SearchResult[],
  query: string,
): SearchResult[] {
  const normalized = normalizeSearchText(query);
  if (!normalized) {
    return items.slice(0, 6);
  }
  const tokens = normalized.split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = normalizeSearchText(
      `${item.title} ${item.subtitle} ${item.section} ${item.keywords}`,
    );
    return tokens.every((token) => haystack.includes(token));
  });
}
