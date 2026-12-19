import type { APIRoute } from "astro";
import { listRegistryBlocks } from "@/server/get-registry-block";

export const prerender = false;

export const GET: APIRoute = () => Response.json({ categories: listRegistryBlocks() });
