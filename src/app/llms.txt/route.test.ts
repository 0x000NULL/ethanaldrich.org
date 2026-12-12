import { describe, it, expect } from "vitest";
import { GET } from "./route";
import { PROFILE } from "@/data/profile";

describe("GET /llms.txt", () => {
  it("serves the site as plain-text markdown", async () => {
    const res = GET();
    expect(res.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    expect((await res.text()).startsWith(`# ${PROFILE.name}\n`)).toBe(true);
  });
});
