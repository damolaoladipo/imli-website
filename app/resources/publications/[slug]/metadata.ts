import { Metadata } from "next";
import {
  getPublicationBySlug,
  getPublicationPageTitle,
} from "@/_data/imili/publications";
import { absoluteOgImageUrl, siteConfig } from "@/_data/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const publication = getPublicationBySlug(slug);

  if (!publication) {
    return {
      title: "Publication Not Found",
      description: "The requested publication could not be found.",
    };
  }

  const title = getPublicationPageTitle(publication);
  const description = publication.description;
  const canonical = `${siteConfig.url.replace(/\/$/, "")}/resources/publications/${slug}`;
  const ogImage = absoluteOgImageUrl(publication.coverUrl);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: canonical,
      publishedTime: publication.publishedAt,
      images: [{ url: ogImage }],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    alternates: { canonical },
  };
}
