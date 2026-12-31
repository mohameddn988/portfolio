import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Projects | Mohamed Deneche, Full-Stack & Mobile Developer",
  "Websites and web apps built by Mohamed Deneche: e-commerce, automotive, consulting, real estate and healthcare projects, with the stack and challenges behind each.",
);

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
