import { describe, it, expect, vi, afterEach } from "vitest";

vi.mock("../../packages/cli/src/utils/registry.js", () => ({ fetchComponent: vi.fn() }));
vi.mock("../../packages/cli/src/utils/deps.js", () => ({ installDependencies: vi.fn() }));
vi.mock("../../packages/cli/src/utils/fs.js", () => ({
  hasPackage: vi.fn(),
  componentExists: vi.fn(() => false),
  writeComponent: vi.fn(),
  getComponentDir: vi.fn(() => "components/ui"),
}));

import { fetchComponent } from "../../packages/cli/src/utils/registry.js";
import { installDependencies } from "../../packages/cli/src/utils/deps.js";
import { componentExists, hasPackage, writeComponent } from "../../packages/cli/src/utils/fs.js";
import { add } from "../../packages/cli/src/commands/add.js";

const mockFetch = vi.mocked(fetchComponent);
const mockInstall = vi.mocked(installDependencies);
const mockHasPackage = vi.mocked(hasPackage);
const mockWrite = vi.mocked(writeComponent);
const mockExists = vi.mocked(componentExists);

const validComponent = {
  source: "export default function Button() {}",
  dependencies: ["tailwind-variants"],
  isClient: false,
};

afterEach(() => {
  vi.clearAllMocks();
  mockInstall.mockReset();
});

describe("add command", () => {
  it("exits early when react is not installed", async () => {
    mockHasPackage.mockReturnValue(false);
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    await add("button");

    expect(spy).toHaveBeenCalledWith(expect.stringContaining("No React"));
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("exits early when solid-js is detected", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "solid-js");
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    await add("button");

    expect(spy).toHaveBeenCalledWith(expect.stringContaining("SolidJS"));
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("exits early when fetchComponent returns null", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "react");
    mockFetch.mockResolvedValue(null);

    await add("button");

    expect(mockInstall).not.toHaveBeenCalled();
    expect(mockWrite).not.toHaveBeenCalled();
  });

  it("installs deps and writes component on success", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "react");
    mockFetch.mockResolvedValue(validComponent);

    await add("button");

    expect(mockInstall).toHaveBeenCalledWith(validComponent.dependencies);
    expect(mockWrite).toHaveBeenCalledWith("button", validComponent);
  });

  it("logs error and does not write when installDependencies throws", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "react");
    mockFetch.mockResolvedValue(validComponent);
    mockInstall.mockImplementation(() => { throw new Error("npm ERR!"); });
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    await add("button");

    expect(spy).toHaveBeenCalledWith(expect.stringContaining("npm ERR!"));
    expect(mockWrite).not.toHaveBeenCalled();
  });

  it("skips a component that already exists", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "react");
    mockExists.mockReturnValueOnce(true);
    vi.spyOn(console, "log").mockImplementation(() => {});

    expect(await add("button")).toBe(true);
    expect(mockFetch).not.toHaveBeenCalled();
    expect(mockWrite).not.toHaveBeenCalled();
  });

  it("replaces an existing component with --overwrite", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "react");
    mockExists.mockReturnValue(true);
    mockFetch.mockResolvedValue(validComponent);
    vi.spyOn(console, "log").mockImplementation(() => {});

    expect(await add("button", { overwrite: true })).toBe(true);
    expect(mockWrite).toHaveBeenCalledWith("button", validComponent);
    mockExists.mockReturnValue(false);
  });

  it("adds the components a component imports first", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "react");
    mockFetch.mockImplementation(async (name) =>
      name === "theme-controller"
        ? { ...validComponent, registryDependencies: ["swap"], isClient: true }
        : validComponent,
    );
    vi.spyOn(console, "log").mockImplementation(() => {});

    expect(await add("theme-controller")).toBe(true);
    expect(mockWrite.mock.calls.map(([name]) => name)).toEqual(["swap", "theme-controller"]);
  });

  it("stops on a dependency cycle", async () => {
    mockHasPackage.mockImplementation((dep) => dep === "react");
    mockFetch.mockImplementation(async (name) => ({
      ...validComponent,
      registryDependencies: [name === "a" ? "b" : "a"],
    }));
    vi.spyOn(console, "log").mockImplementation(() => {});

    expect(await add("a")).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });
});
