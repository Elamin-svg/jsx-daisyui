import path from "path";
import fs from "fs";
import { registry as reactRegistry } from "@/../../registry/components/react/index";
import { registry as solidRegistry } from "@/../../registry/components/solid/index";
import type { Framework } from "@/lib/framework";

const registries = { react: reactRegistry, solid: solidRegistry };

export function getRegistryComponent(name: string, framework: Framework = "react") {
  const component = name ? (registries[framework] as Record<string, any>)[name] : null;
  if (!component) return null;

  const filePath = path.join(
    process.cwd(),
    `../../registry/components/${framework}`,
    component.file,
  );
  let source: string;
  try {
    source = fs.readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }

  const registryDependencies: string[] = component.registryDependencies ?? [];

  // In the registry a component imports another as "../swap"; installed side
  // by side in components/ui it becomes "./swap".
  for (const dep of registryDependencies) {
    source = source.replaceAll(`from "../${dep}"`, `from "./${dep}"`);
  }

  return {
    source,
    dependencies: component.dependencies as string[],
    registryDependencies,
    isClient: component.isClient as boolean | undefined,
    framework,
  };
}
