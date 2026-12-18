import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("node:fs", () => ({
  existsSync: vi.fn(),
  readFileSync: vi.fn(),
  mkdirSync: vi.fn(),
  writeFileSync: vi.fn(),
}));

import * as fs from "node:fs";
import {
  getComponentDir,
  hasPackage,
  writeComponent,
} from "../../packages/cli/src/utils/fs.js";

const mockReadFileSync = vi.mocked(fs.readFileSync);
const mockExistsSync = vi.mocked(fs.existsSync);
const mockWriteFileSync = vi.mocked(fs.writeFileSync);
const mockMkdirSync = vi.mocked(fs.mkdirSync);

function mockPackageJson(deps: Record<string, string> = {}) {
  mockReadFileSync.mockReturnValue(
    JSON.stringify({ dependencies: deps }) as unknown as any,
  );
}

/** Serves the given project files (path → JSON object or raw text); others are missing. */
function mockFiles(files: Record<string, unknown>) {
  const find = (p: unknown) =>
    Object.keys(files).find((name) => String(p).replace(/\\/g, "/").endsWith(`/${name}`));
  mockExistsSync.mockImplementation((p) => find(p) !== undefined);
  mockReadFileSync.mockImplementation(((p: unknown) => {
    const name = find(p);
    if (name === undefined) throw new Error(`ENOENT: ${String(p)}`);
    const content = files[name];
    return typeof content === "string" ? content : JSON.stringify(content);
  }) as any);
}

beforeEach(() => {
  mockExistsSync.mockReturnValue(false);
});

afterEach(() => vi.clearAllMocks());

describe("hasPackage", () => {
  it("returns true when dep is in dependencies", () => {
    mockPackageJson({ react: "^18.0.0" });
    expect(hasPackage("react")).toBe(true);
  });

  it("returns false when dep is absent", () => {
    mockPackageJson({});
    expect(hasPackage("react")).toBe(false);
  });
});

describe("getComponentDir", () => {
  it("returns src/components/ui for Next.js project with src/", () => {
    mockPackageJson({ next: "^14.0.0" });
    mockExistsSync.mockReturnValue(true);
    expect(getComponentDir()).toBe("src/components/ui");
  });

  it("returns components/ui for Next.js project without src/", () => {
    mockPackageJson({ next: "^14.0.0" });
    mockExistsSync.mockReturnValue(false);
    expect(getComponentDir()).toBe("components/ui");
  });

  it("follows the @/ alias of a Vite project (tsconfig.app.json)", () => {
    mockFiles({
      "package.json": { dependencies: { react: "^19.0.0", vite: "^6.0.0" } },
      "tsconfig.app.json": `{
        // Vite keeps compilerOptions here
        "compilerOptions": { "paths": { "@/*": ["./src/*"] }, },
      }`,
    });
    expect(getComponentDir()).toBe("src/components/ui");
  });

  it("follows the ~/ alias of a SolidStart project", () => {
    mockFiles({
      "package.json": { dependencies: { "solid-js": "^1.9.0", "@solidjs/start": "^1.0.0" } },
      "tsconfig.json": { compilerOptions: { paths: { "~/*": ["./src/*"] } } },
    });
    expect(getComponentDir("solid")).toBe("src/components/ui");
  });

  it("follows the ~/ alias of a React Router / Remix project into app/", () => {
    mockFiles({
      "package.json": { dependencies: { react: "^19.0.0", "@react-router/dev": "^7.0.0" } },
      "tsconfig.json": { compilerOptions: { baseUrl: ".", paths: { "~/*": ["./app/*"] } } },
    });
    expect(getComponentDir()).toBe("app/components/ui");
  });

  it("returns src/components/ui for a SolidJS project with src/ and no alias", () => {
    mockFiles({ "package.json": { dependencies: { "solid-js": "^1.9.0" } }, src: "" });
    expect(getComponentDir("solid")).toBe("src/components/ui");
  });

  it("returns components/ui for non-Next.js projects even with src/", () => {
    mockPackageJson({ vite: "^5.0.0" });
    mockExistsSync.mockReturnValue(true);
    expect(getComponentDir()).toBe("components/ui");
  });
});

describe("writeComponent", () => {
  it("writes component source to the correct path", () => {
    mockPackageJson({});
    mockExistsSync.mockReturnValue(false);

    writeComponent("button", {
      source: "export default Button",
      dependencies: [],
      isClient: false,
    });

    expect(mockMkdirSync).toHaveBeenCalled();
    expect(mockWriteFileSync).toHaveBeenCalledWith(
      expect.stringContaining("button.tsx"),
      "export default Button",
      "utf-8",
    );
  });

  it('prepends "use client" for Next.js client components', () => {
    mockPackageJson({ next: "^14.0.0" });
    mockExistsSync.mockReturnValue(false);

    writeComponent("toggle", {
      source: "export default Toggle",
      dependencies: [],
      isClient: true,
    });

    expect(mockWriteFileSync).toHaveBeenCalledWith(
      expect.anything(),
      expect.stringContaining('"use client"'),
      "utf-8",
    );
  });

  it('does not prepend "use client" for non-Next.js projects', () => {
    mockPackageJson({ vite: "^5.0.0" });

    writeComponent("toggle", {
      source: "export default Toggle",
      dependencies: [],
      isClient: true,
    });

    const written = mockWriteFileSync.mock.calls[0][1] as string;
    expect(written).not.toContain('"use client"');
  });

  it('does not duplicate an existing "use client" directive', () => {
    mockPackageJson({ next: "^14.0.0" });

    writeComponent("toggle", {
      source: '"use client";\n\nexport default Toggle',
      dependencies: [],
      isClient: true,
    });

    const written = mockWriteFileSync.mock.calls[0][1] as string;
    expect(written.match(/use client/g)).toHaveLength(1);
  });
});
