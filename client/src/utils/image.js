const ABSOLUTE_URL_PATTERN = /^(?:https?:)?\/\//i;

export function resolveImagePath(image, fallback = "/images/placeholder-product.svg") {
  if (!image || typeof image !== "string") {
    return fallback;
  }

  const normalized = image.trim().replace(/\\/g, "/");

  if (!normalized) {
    return fallback;
  }

  if (
    ABSOLUTE_URL_PATTERN.test(normalized) ||
    normalized.startsWith("data:") ||
    normalized.startsWith("blob:")
  ) {
    return normalized;
  }

  if (normalized.startsWith("/images/")) {
    return normalized;
  }

  if (normalized.startsWith("images/")) {
    return `/${normalized}`;
  }

  if (normalized.startsWith("/")) {
    return normalized;
  }

  return `/images/${normalized}`;
}
