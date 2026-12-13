// The Atai analytics snippet is served from the platform origin and posts to
// its collector there, so both script-src and connect-src need this origin.
export const ATAI_ANALYTICS_ORIGIN = "https://atai.ink"

export function contentSecurityPolicy({ isDev = false }: { isDev?: boolean } = {}) {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${ATAI_ANALYTICS_ORIGIN}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' ${ATAI_ANALYTICS_ORIGIN}`,
    "media-src 'self'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; ")
}
