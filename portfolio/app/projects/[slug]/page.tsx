import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECT_DETAILS, getProjectDetail } from "../../data/projectDetails";
import { buildProjectMetadata } from "../../lib/metadata";
import ProjectDetailView from "../../components/ProjectDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_DETAILS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectDetail(slug);
  if (!project) return {};
  return buildProjectMetadata(project);
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectDetail(slug);
  if (!project) notFound();
  return <ProjectDetailView slug={project.slug} />;
}
