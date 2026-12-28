import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import {
  getPublicationCitation,
  publicationTypeLabels,
  type Publication,
} from "@/_data/imili/publications";
import { CustomButton } from "@/components/custom/custom-button";
import {
  customButtonCircleClassName,
  customButtonIconClassName,
  customButtonVariantStyles,
} from "@/components/custom/custom-button-styles";
import { cn } from "@/lib/utils";
import { NewsletterShareButton } from "./NewsletterShareButton";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

type PublicationDetailSectionProps = {
  publication: Publication;
  shareUrl: string;
};

export function PublicationDetailSection({
  publication,
  shareUrl,
}: PublicationDetailSectionProps) {
  return (
    <article className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <Link
          href="/resources/publications"
          className="inline-flex items-center gap-2 text-base font-medium text-muted-foreground hover:text-foreground md:text-lg"
        >
          <ArrowLeft className="size-4" strokeWidth={2} aria-hidden />
          All publications
        </Link>

        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(0,16rem)_1fr] md:items-start">
          <div className="relative aspect-[210/297] overflow-hidden border border-border bg-muted">
            <Image
              src={publication.coverUrl}
              alt={publication.coverAlt}
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 16rem"
            />
          </div>

          <div>
            <p className="text-base font-medium text-primary md:text-lg">
              {publicationTypeLabels[publication.type]}
              {publication.series ? ` · ${publication.series}` : ""}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {publication.title}
            </h1>
            <p className="mt-2 text-xl text-muted-foreground">
              {publication.issueLabel}
            </p>
            {publication.subtitle ? (
              <p className="mt-3 text-lg leading-relaxed text-foreground md:text-xl">
                {publication.subtitle}
              </p>
            ) : null}

            <dl className="mt-6 grid gap-3 text-base text-muted-foreground md:grid-cols-2 md:text-lg">
              <div>
                <dt className="font-medium text-foreground">Published</dt>
                <dd>
                  <time dateTime={publication.publishedAt}>
                    {formatDate(publication.publishedAt)}
                  </time>
                </dd>
              </div>
              {publication.authors && publication.authors.length > 0 ? (
                <div>
                  <dt className="font-medium text-foreground">Author</dt>
                  <dd>{publication.authors.join(", ")}</dd>
                </div>
              ) : null}
              {publication.support ? (
                <div>
                  <dt className="font-medium text-foreground">Support</dt>
                  <dd>{publication.support}</dd>
                </div>
              ) : null}
              {publication.pageCount ? (
                <div>
                  <dt className="font-medium text-foreground">Pages</dt>
                  <dd>{publication.pageCount}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>

        <p className="mt-8 text-lg leading-relaxed text-muted-foreground md:text-xl">
          {publication.description}
        </p>

        {publication.highlights && publication.highlights.length > 0 ? (
          <dl className="mt-8 grid grid-cols-3 gap-3 border-y border-border py-5">
            {publication.highlights.map((item) => (
              <div key={item.label} className="flex flex-col-reverse">
                <dt className="text-sm text-muted-foreground md:text-base">
                  {item.label}
                </dt>
                <dd className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}

        {publication.tags.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
            {publication.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground md:text-base"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <CustomButton
            href={publication.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            icon={
              <span
                className={cn(
                  customButtonCircleClassName,
                  customButtonVariantStyles.primary.circle,
                )}
                aria-hidden
              >
                <Download
                  className={customButtonIconClassName}
                  strokeWidth={2}
                />
              </span>
            }
          >
            Download PDF
          </CustomButton>
          <NewsletterShareButton
            url={shareUrl}
            title={`${publication.title} — ${publication.issueLabel}`}
            text={publication.description}
            shareLabel="Share publication"
          />
        </div>

        <div className="mt-10 overflow-hidden rounded-sm border border-border bg-muted/20">
          <iframe
            src={publication.pdfUrl}
            title={`${publication.title} — ${publication.issueLabel}`}
            className="h-[70vh] w-full"
          />
        </div>

        <p className="mt-4 text-base text-muted-foreground md:text-lg">
          If the preview does not load,{" "}
          <a
            href={publication.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline hover:text-primary/80"
          >
            open the PDF directly
          </a>
          .
        </p>

        <section className="mt-10 border-t border-border pt-8" aria-labelledby="cite-heading">
          <h2
            id="cite-heading"
            className="text-xl font-bold tracking-tight text-foreground md:text-2xl"
          >
            Cite this publication
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground md:text-xl">
            {getPublicationCitation(publication)}
          </p>
        </section>
      </div>
    </article>
  );
}
