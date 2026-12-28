import type { Metadata } from "next";
import { siteConfig } from "@/_data/site-config";
import { PublicationIndexSection } from "@/components/custom/imili/PublicationIndexSection";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Research, monitoring reports, and bulletins from IMILI on media and information literacy.",
  openGraph: {
    url: `${siteConfig.url}/resources/publications`,
    title: `Publications — ${siteConfig.name}`,
    type: "website",
  },
  alternates: {
    canonical: `${siteConfig.url}/resources/publications`,
  },
};

export default function PublicationsIndexPage() {
  return <PublicationIndexSection />;
}
