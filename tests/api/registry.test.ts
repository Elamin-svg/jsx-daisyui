import { describe, it, expect } from "vitest";
import { getRegistryComponent } from "../../apps/www/src/server/get-registry-comp.js";
import { registry } from "../../registry/components/react/index.js";
import { registry as solidRegistry } from "../../registry/components/solid/index.js";

describe("getRegistryComponent", () => {
  it("returns source, dependencies, and isClient for a known component", () => {
    const result = getRegistryComponent("button");

    expect(result).not.toBeNull();
    expect(result?.source).toContain("export default Button;");
    expect(Array.isArray(result?.dependencies)).toBe(true);
    expect(typeof result?.isClient).toBe("boolean");
  });

  it("finds a source file for every registry entry", () => {
    for (const name of Object.keys(registry)) {
      expect(getRegistryComponent(name)?.source, name).toBeTruthy();
    }
  });

  it("returns the SolidJS version when asked for it", () => {
    for (const name of Object.keys(solidRegistry)) {
      expect(getRegistryComponent(name, "solid")?.source, name).toBeTruthy();
    }
    expect(getRegistryComponent("button", "solid")?.source).toContain("solid-js");
    expect(getRegistryComponent("button")?.framework).toBe("react");
  });

  it("points registry dependencies at sibling files", () => {
    for (const name of Object.keys(registry)) {
      const component = getRegistryComponent(name);
      for (const dep of component?.registryDependencies ?? []) {
        expect(component?.source, name).not.toContain(`from "../${dep}"`);
      }
    }
  });

  it("returns null for an unknown component name", () => {
    expect(getRegistryComponent("does-not-exist")).toBeNull();
    expect(getRegistryComponent("toString")).toBeNull();
  });

  it("returns the correct dependency list for a known component", () => {
    const result = getRegistryComponent("button");
    // button only depends on tailwind-variants (no extra packages)
    expect(result?.dependencies).toContain("tailwind-variants");
  });

  it("returns isClient: false for button (server component)", () => {
    const result = getRegistryComponent("button");
    expect(result?.isClient).toBe(false);
  });
});
