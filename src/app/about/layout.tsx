import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "About Mohamed Deneche | Full-Stack & Mobile Developer",
  "Background, technical skills and education of Mohamed Deneche, a full-stack and mobile developer who builds web apps, APIs and cross-platform mobile apps.",
);

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
