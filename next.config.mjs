// Security headers. They live here rather than in netlify.toml because on Netlify the
// pages are served by the Next.js runtime (a function), and netlify.toml headers are not
// applied to function responses.
//
// 'unsafe-inline' in script-src: Next.js streams page data in inline <script> tags, and the
// pages are prerendered, so a per-request nonce isn't possible without making every page
// dynamic. style-src needs it for framer-motion's inline styles.
// connect-src: the contact form sends through EmailJS (api.emailjs.com) from the browser,
// and the Work section wakes up the demo servers of Sofra (sofra-api-qvhi.onrender.com)
// and Habit (habit-api-erblin.onrender.com).
// frame-src: Netlify injects its review toolbar into deploy previews and branch deploys only,
// and it frames app.netlify.com. Netlify sets CONTEXT at build time; production stays strict.
const isNetlifyPreview = ["deploy-preview", "branch-deploy"].includes(process.env.CONTEXT);

const contentSecurityPolicy = [
  "default-src 'self'",
  ...(isNetlifyPreview ? ["frame-src 'self' https://app.netlify.com"] : []),
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://api.emailjs.com https://sofra-api-qvhi.onrender.com https://habit-api-erblin.onrender.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  // Netlify already sends these two; set here too so they don't depend on the platform.
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
