import { notFound } from "next/navigation";
import { PROJECT_DETAILS, getProjectDetail } from "../../data/projectDetails";
import ProjectDetailView from "../../components/ProjectDetailView";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_DETAILS.map((p) => ({ slug: p.slug }));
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
