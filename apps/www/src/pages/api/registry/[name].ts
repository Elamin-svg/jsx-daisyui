import type { APIRoute } from "astro";
import { registry as reactRegistry } from "@registry/components/react/index";
import { registry as solidRegistry } from "@registry/components/solid/index";
import type { Framework } from "@/lib/framework";
import { getRegistryComponent } from "@/server/get-registry-comp";

export const prerender = false;

const VALID_NAMES: Record<Framework, Set<string>> = {
  react: new Set(Object.keys(reactRegistry)),
  solid: new Set(Object.keys(solidRegistry)),
};

/** GET /api/registry/<name>[?framework=solid]; React is the default for older CLIs. */
export const GET: APIRoute = ({ params, url }) => {
  const name = params.name ?? "";
  const framework = url.searchParams.get("framework") ?? "react";

  if (framework !== "react" && framework !== "solid") {
    return Response.json(
      { message: `Unknown framework "${framework}". Use react or solid.` },
      { status: 400 },
    );
  }

  if (!VALID_NAMES[framework].has(name)) {
    return Response.json(
      { message: "Please provide a valid component name" },
      { status: 400 },
    );
  }

  const component = getRegistryComponent(name, framework);
  if (!component) {
    return Response.json({ message: "Not found" }, { status: 404 });
  }

  // Older CLIs require isClient to be a boolean; Solid has no "use client".
  return Response.json({ ...component, isClient: component.isClient ?? false });
};
