import type { CompApiRes, Framework } from "../types.js";

export function getRegistryUrl(): string {
  return process.env.JSX_DAISYUI_REGISTRY_URL ?? "https://jsx-daisyui.com/api/registry";
}

async function fetchJson(url: string, label: string): Promise<unknown | null> {
  let res: Response;

  try {
    res = await fetch(url);
  } catch {
    console.error("❌ Could not reach the registry. Check your internet connection.");
    return null;
  }

  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { message?: string };
    console.error(`❌ ${err.message ?? `Failed to fetch ${label} (${res.status}).`}`);
    return null;
  }

  return res.json().catch(() => null);
}

function isComponent(data: unknown): data is CompApiRes {
  return (
    typeof data === "object" &&
    data !== null &&
    typeof (data as CompApiRes).source === "string" &&
    Array.isArray((data as CompApiRes).dependencies) &&
    typeof (data as CompApiRes).isClient === "boolean"
  );
}

export async function fetchComponent(
  name: string,
  framework: Framework = "react",
): Promise<CompApiRes | null> {
  // React is the registry's default, so React requests keep the plain URL.
  const query = framework === "solid" ? "?framework=solid" : "";
  const data = await fetchJson(`${getRegistryUrl()}/${name}${query}`, `component "${name}"`);
  if (data === null) return null;
  if (!isComponent(data)) {
    console.error(`❌ Registry returned an unexpected response for "${name}".`);
    return null;
  }
  return data;
}
