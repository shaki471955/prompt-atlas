const EXTERNAL_OR_INLINE_PROTOCOL = /^(https?:\/\/|blob:|data:)/i;

/**
 * Resolves a public static asset path against Vite's BASE_URL so paths like
 * `/skills-bundle/...` work under both `/` (local dev) and `/prompt-atlas/`
 * (GitHub Pages project sites) without creating double slashes.
 */
export function resolveAssetUrl(
  assetPath: string,
  baseUrl: string = import.meta.env.BASE_URL ?? '/'
): string {
  const trimmedPath = assetPath.trim();
  if (!trimmedPath) {
    return baseUrl.trim() || '/';
  }

  if (EXTERNAL_OR_INLINE_PROTOCOL.test(trimmedPath)) {
    return trimmedPath;
  }

  const rawBase = baseUrl.trim() || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const normalizedAsset = trimmedPath.replace(/^\/+/, '');

  return `${normalizedBase}${normalizedAsset}`;
}
