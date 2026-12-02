import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegacyProjectPage from "@/components/legacy/LegacyProjectPage";
import ProductPage from "@/components/product/ProductPage";
import { PRODUCT_PAGES, getProduct } from "@/lib/content";
import { PROJECTS, SITE, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return { title: `${p.name} | ${SITE.name}`, description: p.oneLiner };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  // Pages rebuilt on the new template; the rest keep the legacy layout until ported.
  const page = PRODUCT_PAGES[project.slug];
  const product = getProduct(project.slug);
  if (page && product) return <ProductPage product={product} page={page} />;

  return <LegacyProjectPage slug={project.slug} />;
}
