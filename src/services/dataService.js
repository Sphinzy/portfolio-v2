import { ref } from "vue";
import { resolveJsonAssets } from "./assetResolver";

const cache = new Map();

/**
 * Fetch a static JSON file from /api/data/<filename>.json with in-memory caching.
 */
export async function fetchJsonData(filename, { force = false } = {}) {
  const cleanName = filename.endsWith(".json") ? filename : `${filename}.json`;
  if (!force && cache.has(cleanName)) {
    return cache.get(cleanName);
  }

  const response = await fetch(`/api/data/${cleanName}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Failed to load /api/data/${cleanName} (${response.status})`);
  }

  const rawJson = await response.json();
  const json = resolveJsonAssets(rawJson);
  cache.set(cleanName, json);
  return json;
}

/**
 * Reusable composable for loading one or more JSON endpoints from api/data.
 */
export function useJsonResource(filename) {
  const data = ref(null);
  const loading = ref(true);
  const error = ref(null);

  async function load(force = false) {
    loading.value = true;
    error.value = null;
    try {
      data.value = await fetchJsonData(filename, { force });
    } catch (err) {
      error.value = err?.message || "Unknown error loading data";
    } finally {
      loading.value = false;
    }
  }

  load();

  return {
    data,
    loading,
    error,
    reload: () => load(true),
  };
}
