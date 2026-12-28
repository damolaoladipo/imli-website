import Image from "next/image";
import Link from "next/link";
import { BookOpen, Calendar, Download } from "lucide-react";
import {
  getFeaturedPublication,
  getPublicationPath,
  getPublicationTypesInUse,
  getPublishedPublications,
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

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

function ButtonCircleIcon({
  variant,
  children,
}: {
  variant: "primary" | "outline";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        customButtonCircleClassName,
        customButtonVariantStyles[variant].circle,
      )}
      aria-hidden
    >
      {children}
    </span>
  );
}

function PublicationCover({
  publication,
  priority = false,
  className,
}: {
  publication: Publication;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[210/297] overflow-hidden border border-border bg-muted",
        className,
      )}
    >
      <Image
        src={publication.coverUrl}
        alt={publication.coverAlt}
        fill
        priority={priority}
        className="object-cover object-top"
        sizes="(max-width: 768px) 100vw, 18rem"
      />
    </div>
  );
}

function PublicationMeta({ publication }: { publication: Publication }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-muted-foreground md:text-lg">
      <span className="font-medium text-primary">
        {publicationTypeLabels[publication.type]}
      </span>
      {publication.series ? (
        <>
          <span aria-hidden>·</span>
          <span>{publication.series}</span>
        </>
      ) : null}
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-2">
        <Calendar className="h-4 w-4" aria-hidden />
        <time dateTime={publication.publishedAt}>
          {formatDate(publication.publishedAt)}
        </time>
      </span>
    </div>
  );
}

function FeaturedPublication({ publication }: { publication: Publication }) {
  const href = getPublicationPath(publication.slug);

  return (
    <article className="grid gap-8 border-b border-border pb-12 md:grid-cols-[minmax(0,16rem)_1fr] md:items-start">
      <Link href={href} className="block">
        <PublicationCover publication={publication} priority />
      </Link>
      <div>
        <p className="text-base font-medium text-primary md:text-lg">
          Latest publication
        </p>
        <div className="mt-3">
          <PublicationMeta publication={publication} />
        </div>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          <Link href={href} className="hover:text-primary">
            {publication.title}
          </Link>
        </h2>
        <p className="mt-2 text-lg text-muted-foreground">
          {publication.issueLabel}
        </p>
        {publication.subtitle ? (
          <p className="mt-3 text-lg leading-relaxed text-foreground md:text-xl">
            {publication.subtitle}
          </p>
        ) : null}
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground md:text-xl">
          {publication.description}
        </p>
        {publication.highlights && publication.highlights.length > 0 ? (
          <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-border py-4">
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
        <div className="mt-6 flex flex-wrap gap-3">
          <CustomButton
            href={href}
            icon={
              <ButtonCircleIcon variant="primary">
                <BookOpen
                  className={customButtonIconClassName}
                  strokeWidth={2}
                />
              </ButtonCircleIcon>
            }
          >
            Read publication
          </CustomButton>
          <CustomButton
            href={publication.pdfUrl}
            variant="outline"
            target="_blank"
            rel="noopener noreferrer"
            icon={
              <ButtonCircleIcon variant="outline">
                <Download
                  className={customButtonIconClassName}
                  strokeWidth={2}
                />
              </ButtonCircleIcon>
            }
          >
            Download PDF
          </CustomButton>
        </div>
      </div>
    </article>
  );
}

function PublicationListItem({ publication }: { publication: Publication }) {
  const href = getPublicationPath(publication.slug);

  return (
    <article className="grid gap-6 border-b border-border pb-8 last:border-b-0 last:pb-0 sm:grid-cols-[8.5rem_1fr]">
      <Link href={href} className="block">
        <PublicationCover publication={publication} />
      </Link>
      <div>
        <PublicationMeta publication={publication} />
        <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground md:text-2xl">
          <Link href={href} className="hover:text-primary">
            {publication.title}
          </Link>
        </h3>
        <p className="mt-1 text-lg text-muted-foreground">
          {publication.issueLabel}
        </p>
        <p className="mt-3 line-clamp-3 text-body-muted">
          {publication.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <CustomButton href={href} variant="outline">
            Read publication
          </CustomButton>
          <a
            href={publication.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-base font-medium text-primary hover:text-primary/80 md:text-lg"
          >
            <Download className="h-4 w-4" aria-hidden />
            Download PDF
          </a>
        </div>
      </div>
    </article>
  );
}

export function PublicationIndexSection() {
  const publications = getPublishedPublications();
  const featured = getFeaturedPublication();
  const archive = featured
    ? publications.filter((item) => item.id !== featured.id)
    : publications;
  const typesInUse = getPublicationTypesInUse();

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div className="mb-12 flex flex-col gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Publications
          </h1>
          <p className="text-xl text-muted-foreground">
            Research, monitoring reports, and bulletins from IMILI on media and
            information literacy. Every title is free to read and download.
          </p>
          {typesInUse.length > 1 ? (
            <ul className="mt-2 flex flex-wrap gap-2" aria-label="Publication types">
              {typesInUse.map((type) => (
                <li
                  key={type}
                  className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground md:text-base"
                >
                  {publicationTypeLabels[type]}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {publications.length === 0 || !featured ? (
          <p className="text-body-muted">No publications published yet.</p>
        ) : (
          <div className="flex flex-col gap-12">
            <FeaturedPublication publication={featured} />

            {archive.length > 0 ? (
              <section aria-labelledby="all-publications-heading">
                <h2
                  id="all-publications-heading"
                  className="mb-8 text-2xl font-bold tracking-tight text-foreground"
                >
                  All publications
                </h2>
                <div className="flex flex-col gap-8">
                  {archive.map((publication) => (
                    <PublicationListItem
                      key={publication.id}
                      publication={publication}
                    />
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
