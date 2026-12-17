import type { BlockApiRes, BlockListApiRes, CompApiRes } from "../types.js";

export function getRegistryUrl(): string {
  return process.env.JSX_DAISYUI_REGISTRY_URL ?? "https://jsx-daisyui.com/api/registry";
}

/** Origin of the registry, where public assets such as block images are served. */
function getSiteOrigin(): string {
  return new URL(getRegistryUrl()).origin;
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

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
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

function isBlock(data: unknown): data is BlockApiRes {
  const block = data as BlockApiRes;
  return (
    typeof data === "object" &&
    data !== null &&
    typeof block.name === "string" &&
    typeof block.source === "string" &&
    isStringArray(block.components) &&
    isStringArray(block.assets)
  );
}

function isBlockList(data: unknown): data is BlockListApiRes {
  return typeof data === "object" && data !== null && Array.isArray((data as BlockListApiRes).categories);
}

export async function fetchComponent(name: string): Promise<CompApiRes | null> {
  const data = await fetchJson(`${getRegistryUrl()}/${name}`, `component "${name}"`);
  if (data === null) return null;
  if (!isComponent(data)) {
    console.error(`❌ Registry returned an unexpected response for "${name}".`);
    return null;
  }
  return data;
}

export async function fetchBlock(name: string): Promise<BlockApiRes | null> {
  const data = await fetchJson(`${getRegistryUrl()}/blocks/${name}`, `block "${name}"`);
  if (data === null) return null;
  if (!isBlock(data)) {
    console.error(`❌ Registry returned an unexpected response for "${name}".`);
    return null;
  }
  return data;
}

export async function fetchBlockList(): Promise<BlockListApiRes | null> {
  const data = await fetchJson(`${getRegistryUrl()}/blocks`, "the block list");
  if (data === null) return null;
  if (!isBlockList(data)) {
    console.error("❌ Registry returned an unexpected block list.");
    return null;
  }
  return data;
}

/** Downloads a public asset such as "/images/blocks/photo-warm.svg". */
export async function fetchAsset(assetPath: string): Promise<Uint8Array | null> {
  try {
    const res = await fetch(`${getSiteOrigin()}${assetPath}`);
    if (!res.ok) return null;
    return new Uint8Array(await res.arrayBuffer());
  } catch {
    return null;
  }
}
