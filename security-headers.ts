// Shared security headers for every app, applied via Nitro routeRules
// (the Vercel preset turns these into Build Output headers, static assets included).
// CSP is enforced. TanStack Start SSR emits inline <script> tags and shadcn chart/inline
// styles need 'unsafe-inline' (nonces are a later hardening step). No third-party
// origins: fonts are self-hosted (@fontsource), there is no analytics.
// No 'unsafe-eval' anywhere: calc compiles its MDX to modules at build time.
const buildCsp = () =>
  [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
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

export const createSecurityHeaders = () => ({
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "Content-Security-Policy": buildCsp(),
})

export const createSecurityRouteRules = () => ({
  "/**": { headers: createSecurityHeaders() },
})

export const securityHeaders = createSecurityHeaders()
export const securityRouteRules = createSecurityRouteRules()
