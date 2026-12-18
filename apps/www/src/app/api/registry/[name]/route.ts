import { getRegistryComponent } from "@/server/get-registry-comp";
import { registry as reactRegistry } from "@/../../registry/components/react/index";
import { registry as solidRegistry } from "@/../../registry/components/solid/index";
import type { Framework } from "@/lib/framework";
import { NextResponse, type NextRequest } from "next/server";

const VALID_NAMES: Record<Framework, Set<string>> = {
  react: new Set(Object.keys(reactRegistry)),
  solid: new Set(Object.keys(solidRegistry)),
};

/** GET /api/registry/<name>[?framework=solid]; React is the default for older CLIs. */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const frameworkParam = req.nextUrl.searchParams.get("framework") ?? "react";

  if (frameworkParam !== "react" && frameworkParam !== "solid") {
    return NextResponse.json(
      { message: `Unknown framework "${frameworkParam}". Use react or solid.` },
      { status: 400 },
    );
  }
  const framework: Framework = frameworkParam;

  if (!name || !VALID_NAMES[framework].has(name)) {
    return NextResponse.json(
      { message: "Please provide a valid component name" },
      { status: 400 },
    );
  }

  const component = getRegistryComponent(name, framework);

  if (!component)
    return NextResponse.json({ message: "Not found" }, { status: 404 });

  // Older CLIs require isClient to be a boolean; Solid has no "use client".
  return NextResponse.json({ ...component, isClient: component.isClient ?? false });
}
