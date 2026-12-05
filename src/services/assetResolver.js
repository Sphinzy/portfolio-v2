const assetImages = import.meta.glob("/src/assets/images/**/*", {
  eager: true,
  import: "default",
});

/**
 * Resolves paths like "/src/assets/images/sahakka.png" to their Vite-bundled URL
 * in production builds while leaving public "/images/..." and external URLs intact.
 */
export function resolveAssetUrl(path) {
  if (typeof path !== "string" || !path) return path;
  if (assetImages[path]) return assetImages[path];

  const normalized = path.startsWith("./") ? `/${path.slice(2)}` : path;
  if (assetImages[normalized]) return assetImages[normalized];

  // Fallback case-insensitive lookup for Windows file extensions (.JPG vs .jpg)
  const lower = normalized.toLowerCase();
  for (const [key, value] of Object.entries(assetImages)) {
    if (key.toLowerCase() === lower) return value;
  }

  return path;
}

/**
 * Recursively resolves image/avatar asset fields inside fetched JSON objects.
 */
export function resolveJsonAssets(value) {
  if (Array.isArray(value)) {
    return value.map(resolveJsonAssets);
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if ((k === "image" || k === "avatarImage") && typeof v === "string") {
        out[k] = resolveAssetUrl(v);
      } else {
        out[k] = resolveJsonAssets(v);
      }
    }
    return out;
  }
  return value;
}
