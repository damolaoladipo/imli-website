import { notFound } from "next/navigation";
import {
  getPublicationBySlug,
  getPublishedPublications,
} from "@/_data/imili/publications";
import { siteConfig } from "@/_data/site-config";
import { PublicationDetailSection } from "@/components/custom/imili/PublicationDetailSection";

export { generateMetadata } from "./metadata";

export function generateStaticParams() {
  return getPublishedPublications().map((publication) => ({
    slug: publication.slug,
  }));
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const publication = getPublicationBySlug(slug);
  if (!publication) notFound();

  const shareUrl = `${siteConfig.url.replace(/\/$/, "")}/resources/publications/${slug}`;

  return (
    <PublicationDetailSection publication={publication} shareUrl={shareUrl} />
  );
}
