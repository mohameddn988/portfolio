import { achievements } from "@/data/achievements";
import { projects } from "@/data/projects";
import { workExperiences } from "@/data/workExperience";
import { SITE_URL, firstSentence, translate } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const experience = workExperiences.map(
    (job) =>
      `- Experience: ${translate(job.role)}, ${translate(job.company)} (${translate(job.period)})`,
  );

  const education = achievements.map(
    (item) =>
      `- Education: ${translate(item.title)}, ${firstSentence(translate(item.description)).replace(/\.$/, "")} (${item.year})`,
  );

  const projectLinks = projects.map((project) => {
    const summary = firstSentence(translate(project.description));
    const stack = project.technologies?.length
      ? ` Stack: ${project.technologies.join(", ")}.`
      : "";
    const live = project.link ? ` Live site: ${project.link}` : "";
    return `- [${translate(project.title)}](${SITE_URL}/projects/${project.id}): ${summary}${stack}${live}`;
  });

  const body = [
    "# Mohamed Deneche",
    "",
    "> Portfolio of Mohamed Deneche, full-stack and mobile developer. Builds web apps, e-commerce sites and business platforms, mostly with Next.js, TypeScript, React and MongoDB.",
    "",
    ...experience,
    ...education,
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}): introduction, featured projects and work experience`,
    `- [Projects](${SITE_URL}/projects): all projects`,
    `- [About](${SITE_URL}/about): background, technical skills and education`,
    "",
    "## Projects",
    "",
    ...projectLinks,
    "",
    "## Contact",
    "",
    "- [Email](mailto:msideneche@gmail.com): msideneche@gmail.com",
    "- [LinkedIn](https://www.linkedin.com/in/mohamed-deneche/): professional profile",
    "- [GitHub](https://github.com/mohameddn988): code repositories",
    "",
    "## Optional",
    "",
    `- [CV](${SITE_URL}/Deneche_Mohamed_CV.pdf): resume as PDF`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
