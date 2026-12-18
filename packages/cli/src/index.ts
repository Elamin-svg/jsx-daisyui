#!/usr/bin/env node
import { add } from "./commands/add.js";
import type { Framework } from "./types.js";

const USAGE = `Usage:
  jsx-daisyui add <component>     Add a component, e.g. button

The framework (React or SolidJS) is detected from package.json.

Options:
  --overwrite                     Replace a component that already exists
  --framework=<react|solid>       Use this framework instead of detecting it`;

const NAME = /^[a-z0-9-]+$/;
const FRAMEWORKS: Framework[] = ["react", "solid"];

function parseName(arg: string | undefined, kind: string): string | null {
  const name = arg?.trim().toLowerCase();
  if (!name) return null;
  if (!NAME.test(name)) {
    console.error(`❌ Invalid ${kind} name "${arg}". Use only letters, numbers, and hyphens.`);
    process.exit(1);
  }
  return name;
}

const args = process.argv.slice(2);
const flags = args.filter((arg) => arg.startsWith("--"));
const [command, arg] = args.filter((arg) => !arg.startsWith("--"));

const unknownFlag = flags.find((flag) => flag !== "--overwrite" && !flag.startsWith("--framework="));
if (unknownFlag) {
  console.error(`Unknown option: "${unknownFlag}".`);
  console.log(USAGE);
  process.exit(1);
}
const overwrite = flags.includes("--overwrite");

let framework: Framework | undefined;
const frameworkFlag = flags.find((flag) => flag.startsWith("--framework="));
if (frameworkFlag) {
  const value = frameworkFlag.slice("--framework=".length).toLowerCase();
  if (!FRAMEWORKS.includes(value as Framework)) {
    console.error(`❌ Unknown framework "${value}". Use react or solid.`);
    process.exit(1);
  }
  framework = value as Framework;
}

if (command === "add") {
  const name = parseName(arg, "component");
  if (!name) {
    console.log(USAGE);
    process.exit(1);
  }
  const ok = await add(name, { overwrite, framework });
  if (!ok) process.exit(1);
} else {
  if (command) console.error(`Unknown command: "${command}".`);
  console.log(USAGE);
  process.exit(1);
}
