import { describe, it, expect } from "vitest";

/**
 * ethanaldrich.net serves this site too, and people type project paths on it
 * (ethanaldrich.net/vicehook). next.config.ts sends those to
 * projects.ethanaldrich.net.
 */
describe("project redirects", () => {
  it("sends each project folder and everything under it to the project site", async () => {
    const config = (await import("../../next.config")).default;
    const rules = await config.redirects!();

    expect(rules).toContainEqual({
      source: "/vicehook",
      destination: "https://projects.ethanaldrich.net/vicehook/",
      permanent: true,
    });
    expect(rules).toContainEqual({
      source: "/fruit-basket/:path*",
      destination: "https://projects.ethanaldrich.net/fruit-basket/:path*",
      permanent: true,
    });
    for (const p of ["vicerpf", "gta6-save-editor", "piston", "open-source"]) {
      expect(rules.map((r) => r.source)).toContain(`/${p}`);
    }
  });

  it("never redirects this site's own routes", async () => {
    const config = (await import("../../next.config")).default;
    const sources = (await config.redirects!()).map((r) => r.source);
    for (const own of ["/", "/blog", "/station", "/api", "/feed.xml", "/llms.txt"]) {
      expect(sources.some((s) => s === own || s.startsWith(`${own}/`))).toBe(false);
    }
  });
});
