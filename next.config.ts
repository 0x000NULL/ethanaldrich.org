import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const isProd = process.env.NODE_ENV === "production";

/**
 * Production-only transport hardening.
 *
 * `upgrade-insecure-requests` must not ship in development: Chrome exempts
 * localhost from it, but WebKit does not, so it rewrites every dev asset to
 * https://localhost, none of which resolve. The page then renders completely
 * unstyled with no JS, which is exactly how it failed the WebKit e2e run.
 * HSTS is equally pointless over plain-http localhost.
 */
const transportHeaders = isProd
  ? [
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
    ]
  : [];

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    // Deliberately 0, not "1; mode=block". The legacy XSS auditor is removed
    // from modern browsers and in the ones that kept it it introduced its own
    // vulnerabilities; CSP is the real control here.
    key: "X-XSS-Protection",
    value: "0",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // 'unsafe-inline' stays on both of these, and it is the weakest part of
      // this policy. Next's App Router inlines its hydration bootstrap, and the
      // build-time Shiki highlighting in mdxOptions emits inline style="color:…"
      // token spans. Removing either needs nonce plumbing through middleware.
      // No 'unsafe-eval' anywhere: the animation layer is hand-rolled rAF.
      // Cloudflare Web Analytics: the edge injects the beacon script, which
      // reports to cloudflareinsights.com. Nothing in the code loads it.
      "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self' https://cloudflareinsights.com",
      "frame-ancestors 'none'",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      // See transportHeaders: this one breaks WebKit on localhost.
      ...(isProd ? ["upgrade-insecure-requests"] : []),
    ].join("; "),
  },
  ...transportHeaders,
];

const PROJECTS_SITE = "https://projects.ethanaldrich.net";
/** Top-level folders of projects.ethanaldrich.net; none is a route here. */
const PROJECT_PATHS = [
  "fruit-basket",
  "vicehook",
  "vicerpf",
  "gta6-save-editor",
  "piston",
  "open-source",
];

const nextConfig: NextConfig = {
  // Don't advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
  // Stop `next dev` from generating AGENTS.md.
  agentRules: false,
  // With the layout's revalidate, a CDN may serve a page at most an hour old
  // (s-maxage=300, stale-while-revalidate=3300) instead of up to a year.
  expireTime: 3600,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // ethanaldrich.net serves this site too, and people type project paths on
  // it (ethanaldrich.net/vicehook); those live on projects.ethanaldrich.net.
  async redirects() {
    return PROJECT_PATHS.flatMap((p) => [
      { source: `/${p}`, destination: `${PROJECTS_SITE}/${p}/`, permanent: true },
      { source: `/${p}/:path*`, destination: `${PROJECTS_SITE}/${p}/:path*`, permanent: true },
    ]);
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
