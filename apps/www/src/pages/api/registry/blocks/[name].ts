import type { APIRoute } from "astro";
import { getRegistryBlock } from "@/server/get-registry-block";

export const prerender = false;

export const GET: APIRoute = ({ params }) => {
  const name = params.name ?? "";
  const block = getRegistryBlock(name);

  if (!block) {
    return Response.json(
      { message: `Unknown block "${name}". Run "npx jsx-daisyui blocks" to list them.` },
      { status: 404 },
    );
  }

  return Response.json(block);
};
