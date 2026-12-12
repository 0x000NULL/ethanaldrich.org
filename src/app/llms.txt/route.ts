import { getBlogPosts } from "@/lib/blog";
import { buildLlmsTxt } from "@/lib/llms";

/**
 * /llms.txt for AI assistants. Drafts are already excluded by getBlogPosts.
 */
export function GET() {
  return new Response(buildLlmsTxt(getBlogPosts()), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
