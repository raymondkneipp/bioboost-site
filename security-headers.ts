// Shared security headers for every app, applied via Nitro routeRules
// (the Vercel preset turns these into Build Output headers, static assets included).
// CSP is enforced. TanStack Start SSR emits inline <script> tags and shadcn chart/inline
// styles need 'unsafe-inline' (nonces are a later hardening step). No third-party
// origins: fonts are self-hosted (@fontsource), there is no analytics.
type SecurityOptions = {
  // calc only: @content-collections/mdx's <MDXContent> evaluates the compiled MDX
  // string with `new Function` on the client, so it needs 'unsafe-eval'. Drop this
  // once calc compiles MDX to modules at build time.
  allowEval?: boolean
}

const buildCsp = ({ allowEval = false }: SecurityOptions = {}) =>
  [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${allowEval ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "media-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ")

export const createSecurityHeaders = (options: SecurityOptions = {}) => ({
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "Content-Security-Policy": buildCsp(options),
})

export const createSecurityRouteRules = (options: SecurityOptions = {}) => ({
  "/**": { headers: createSecurityHeaders(options) },
})

export const securityHeaders = createSecurityHeaders()
export const securityRouteRules = createSecurityRouteRules()
