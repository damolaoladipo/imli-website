export const publicationTypes = [
  "bulletin",
  "report",
  "brief",
  "paper",
  "yearbook",
] as const;

export type PublicationType = (typeof publicationTypes)[number];

export type PublicationHighlight = {
  value: string;
  label: string;
};

export type Publication = {
  id: string;
  title: string;
  subtitle?: string;
  slug: string;
  series?: string;
  issueLabel: string;
  type: PublicationType;
  description: string;
  publishedAt: string;
  pdfUrl: string;
  coverUrl: string;
  coverAlt: string;
  pageCount?: number;
  authors?: readonly string[];
  support?: string;
  tags: readonly string[];
  highlights?: readonly PublicationHighlight[];
  featured?: boolean;
};

export const publicationTypeLabels: Record<PublicationType, string> = {
  bulletin: "Bulletin",
  report: "Report",
  brief: "Policy brief",
  paper: "Research paper",
  yearbook: "Yearbook",
};

/**
 * Add the next publication by:
 * 1. Placing the PDF in `public/docs/` and a cover image in `public/docs/covers/`.
 * 2. Appending one object below with a unique `slug`.
 * 3. Deploying — the listing, detail URL, and sitemap update automatically.
 */
export const publications: readonly Publication[] = [
  {
    id: "imili-bulletin-issue-01",
    title: "Election Information Integrity Monitoring",
    subtitle:
      "Monitoring Misinformation, Disinformation and Online Hate Speech Ahead of Nigeria’s 2027 General Elections",
    slug: "election-information-integrity-monitoring-issue-01",
    series: "Road to 2027 Elections",
    issueLabel: "Issue 01 · Inaugural Bulletin",
    type: "bulletin",
    description:
      "IMILI’s inaugural bulletin introduces the Election Information Integrity Monitoring Initiative, a ten-week, UNESCO-supported activity that examines publicly accessible information about Nigeria’s electoral information ecosystem ahead of the 2027 General Elections.",
    publishedAt: "2026-12-28",
    pdfUrl: "/docs/imili-bulletin-issue-01.pdf",
    coverUrl: "/docs/covers/imili-bulletin-issue-01.jpg",
    coverAlt:
      "Cover of IMILI Issue 01 inaugural bulletin, Election Information Integrity Monitoring, 28 December 2026",
    pageCount: 6,
    support: "UNESCO Abuja",
    tags: [
      "Media and information literacy",
      "Information integrity",
      "Elections",
      "Nigeria",
      "Misinformation",
      "Disinformation",
      "Hate speech",
    ],
    featured: true,
  },
];

function compareByPublishedAtDesc(a: Publication, b: Publication): number {
  return (
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getPublishedPublications(): Publication[] {
  return [...publications].sort(compareByPublishedAtDesc);
}

export function getFeaturedPublication(): Publication | undefined {
  return getPublishedPublications()[0];
}

export function getPublicationBySlug(slug: string): Publication | undefined {
  return publications.find((item) => item.slug === slug);
}

export function getPublicationPath(slug: string): string {
  return `/resources/publications/${slug}`;
}

export function getPublicationPageTitle(publication: Publication): string {
  return `${publication.title} | ${publication.issueLabel}`;
}

export function getPublicationTypesInUse(): PublicationType[] {
  const used = new Set(getPublishedPublications().map((item) => item.type));
  return publicationTypes.filter((type) => used.has(type));
}

export function getPublicationCitation(publication: Publication): string {
  const year = publication.publishedAt.slice(0, 4);
  const authors =
    publication.authors && publication.authors.length > 0
      ? publication.authors.join(", ")
      : "International Media and Information Literacy Institute";
  return `${authors}. (${year}). ${publication.title}. ${publication.issueLabel}.`;
}
