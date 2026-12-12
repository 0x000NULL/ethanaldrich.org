import { describe, it, expect } from "vitest";
import { buildLlmsTxt } from "./llms";
import { PROFILE } from "@/data/profile";
import { LINES, STATIONS } from "@/data/subway";
import type { BlogPostMeta } from "./blog";

const post = {
  id: "a-post",
  slug: "a-post",
  title: "A Post",
  description: "About things.",
  date: "02-28-2026",
  tags: ["rust"],
  readingTime: "3 min read",
} as BlogPostMeta;

describe("buildLlmsTxt", () => {
  const txt = buildLlmsTxt([post]);

  it("starts with the name and the plain-English blurb", () => {
    expect(txt.startsWith(`# ${PROFILE.name}\n\n> ${PROFILE.blurb}\n`)).toBe(true);
  });

  it("makes site-relative links absolute", () => {
    expect(txt).toContain(`(${PROFILE.site}/resume.pdf)`);
    expect(txt).toContain("(https://github.com/0x000NULL)");
  });

  it("lists every line and station, linking only stations with a case study", () => {
    for (const line of LINES) expect(txt).toContain(`### ${line.name}`);
    for (const s of STATIONS) {
      expect(txt).toContain(s.summary);
      expect(txt.includes(`${PROFILE.site}/station/${s.code})`)).toBe(!!s.hasBody);
    }
  });

  it("lists the posts it is given", () => {
    expect(txt).toContain(`- [A Post](${PROFILE.site}/blog/a-post): About things.`);
  });
});
