import { registry as reactRegistry } from "../../../../registry/components/react/index";
import { registry as solidRegistry } from "../../../../registry/components/solid/index";
import type { Framework } from "@/lib/framework";

type RegistryEntry = {
  file: string;
  dependencies: string[];
  registryDependencies?: string[];
  isClient?: boolean;
};

const registries: Record<Framework, Record<string, RegistryEntry>> = {
  react: reactRegistry,
  solid: solidRegistry,
};

const ROOT = "../../../../registry/components";

// Bundled at build time, so the API needs no file access at runtime.
const files = import.meta.glob<string>(
  [
    "../../../../registry/components/{react,solid}/**/*.tsx",
    "!../../../../registry/components/**/*.test.tsx",
  ],
  { query: "?raw", import: "default", eager: true },
);

export function getRegistryComponent(name: string, framework: Framework = "react") {
  const registry = registries[framework];
  if (!Object.hasOwn(registry, name)) return null;
  const component = registry[name];

  let source = files[`${ROOT}/${framework}/${component.file}`];
  if (!source) return null;

  const registryDependencies = component.registryDependencies ?? [];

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
    framework,
  };
}
