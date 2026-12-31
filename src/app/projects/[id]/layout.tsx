import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { projects } from "@/data/projects";
import {
  PERSON_ID,
  SITE_URL,
  absoluteUrl,
  firstSentence,
  pageMetadata,
  translate,
  truncate,
} from "@/lib/seo";

// Prerendered so the title and description are always in <head>. Next.js can
// stream them into <body> on pages rendered per request.
export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};

  return pageMetadata(
    `${translate(project.title)} | Project by Mohamed Deneche`,
    truncate(firstSentence(translate(project.description))),
  );
}

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  return (
    <>
      {project && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: translate(project.title),
            description: translate(project.description),
            url: `${SITE_URL}/projects/${project.id}`,
            sameAs: project.link,
            image: project.gallery?.[0] && absoluteUrl(project.gallery[0]),
            dateCreated: project.year,
            keywords: project.technologies,
            creator: {
              "@type": "Person",
              "@id": PERSON_ID,
              name: "Mohamed Deneche",
              url: SITE_URL,
            },
          }}
        />
      )}
      {children}
    </>
  );
}
