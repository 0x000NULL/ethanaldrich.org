import { type Page, expect } from "@playwright/test";

/**
 * Load a path and wait for the client shell to replace the server-rendered
 * outline. Not a spec file (no `.spec`), so Playwright won't run it as a test.
 */
export async function enterMap(page: Page, path = "/") {
  await page.goto(path);
  await expect(page.getByRole("link", { name: /skip to station list/i })).toBeAttached();
}

export function isMobileProject(name: string): boolean {
  return name.startsWith("Mobile");
}
