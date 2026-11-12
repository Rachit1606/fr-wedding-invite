/**
 * Extracts a normalized guest code from a URL path segment such as:
 * - `/guest_code=acdbsfs`
 * - `/guest_code%3Dacdbsfs`
 * - `/guest=acdbsfs`
 * - `/acdbsfs`
 */
export function parseGuestCodeFromPathSegment(
  rawSegment: string | undefined,
): string | undefined {
  if (!rawSegment) {
    return undefined;
  }

  let decoded = rawSegment;
  try {
    decoded = decodeURIComponent(rawSegment);
  } catch {
    decoded = rawSegment;
  }

  const trimmed = decoded.trim();
  if (!trimmed) {
    return undefined;
  }

  const kvMatch = trimmed.match(/^(?:guest_code|guest)\s*=\s*(.+)$/i);
  if (kvMatch?.[1]) {
    const extracted = kvMatch[1].trim();
    return extracted || undefined;
  }

  return trimmed;
}

/**
 * Extracts a guest code from URL query parameters (`?guest_code=...`, `?guest=...`, or `?code=...`).
 */
export function parseGuestCodeFromSearchParams(
  resolved: Record<string, string | string[] | undefined>,
): string | undefined {
  const candidate =
    resolved.guest_code ?? resolved.guest ?? resolved.code ?? undefined;

  const rawValue = Array.isArray(candidate) ? candidate[0] : candidate;
  return parseGuestCodeFromPathSegment(rawValue);
}

/**
 * Normalizes a manual input or pasted share link entered into the Access Gate.
 * Supports pasting raw codes (`fk8m2q9x`), `guest_code=fk8m2q9x`, or full URLs.
 */
export function normalizeManualGuestInput(rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return "";
  }

  const queryMatch = trimmed.match(/[?&](?:guest_code|guest|code)=([^&#]+)/i);
  if (queryMatch?.[1]) {
    return parseGuestCodeFromPathSegment(queryMatch[1]) ?? "";
  }

  const pathMatch = trimmed.match(/\/(?:guest_code|guest)=([^/?#]+)/i);
  if (pathMatch?.[1]) {
    return parseGuestCodeFromPathSegment(pathMatch[1]) ?? "";
  }

  const urlPathMatch = trimmed.match(/^https?:\/\/[^/]+\/([^/?#]+)\/?$/i);
  if (urlPathMatch?.[1]) {
    return parseGuestCodeFromPathSegment(urlPathMatch[1]) ?? "";
  }

  return parseGuestCodeFromPathSegment(trimmed) ?? "";
}
