import { PROFILE, PROFILE_LINKS } from "@/data/profile";
import { LINES, getStationsForLine } from "@/data/subway";
import type { BlogPostMeta } from "./blog";

/**
 * Build /llms.txt (https://llmstxt.org): the site as plain markdown for AI
 * assistants, which read it instead of running the map's JavaScript. Composed
 * from the same data as the map and the blog so it cannot drift from them.
 */
export function buildLlmsTxt(posts: BlogPostMeta[]): string {
  const site = PROFILE.site;
  const abs = (href: string) => (href.startsWith("/") ? `${site}${href}` : href);

  const links = PROFILE_LINKS.map((l) => `- [${l.label}](${abs(l.href)})`);

  const lines = LINES.flatMap((line) => [
    "",
    `### ${line.name}`,
    ...getStationsForLine(line.code).map((s) => {
      const name = s.hasBody ? `[${s.name}](${site}/station/${s.code})` : s.name;
      return `- ${name}: ${s.summary}`;
    }),
  ]);

  const writing = posts.map(
    (p) => `- [${p.title}](${site}/blog/${p.slug}): ${p.description}`
  );

  return [
    `# ${PROFILE.name}`,
    "",
    `> ${PROFILE.blurb}`,
    "",
    `${PROFILE.role}, ${PROFILE.location}. ${PROFILE.title}. ${PROFILE.pitch}`,
    "",
    "## Links",
    "",
    ...links,
    "",
    "## Career, projects and learning",
    ...lines,
    "",
    "## Writing",
    "",
    ...writing,
    "",
  ].join("\n");
}
