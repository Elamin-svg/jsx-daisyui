import path from "path";
import fs from "fs";
import { registry } from "@/../../registry/components/react/index";

export function getRegistryComponent(name: string) {
  const component = name ? (registry as Record<string, any>)[name] : null;
  if (!component) return null;

  const filePath = path.join(
    process.cwd(),
    "../../registry/components/react",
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
    dependencies: component.dependencies,
    registryDependencies,
    isClient: component.isClient,
  };
}
