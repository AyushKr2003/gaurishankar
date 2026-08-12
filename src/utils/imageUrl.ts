import { BASE_URL } from "@/src/lib/api";

export function resolveImageUrl(path?: string | null): string {
  const fallbackImage = "https://images.unsplash.com/photo-1609345635656-921078982ad1?q=80&w=800&auto=format&fit=crop";

  if (!path || typeof path !== "string") {
    return fallbackImage;
  }

  const trimmed = path.trim();

  // If path is already a full URL or blob / data URI
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("blob:") ||
    trimmed.startsWith("data:")
  ) {
    return trimmed;
  }

  // Trim leading slashes
  const cleanPath = trimmed.replace(/^\/+/, "");

  // BASE_URL is http://localhost:8000/api/v1 -> backend origin is http://localhost:8000
  const serverOrigin = BASE_URL.replace(/\/api\/v1\/?$/, "");

  return `${serverOrigin}/${cleanPath}`;
}
