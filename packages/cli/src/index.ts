#!/usr/bin/env node
import { add } from "./commands/add.js";
import { addBlock } from "./commands/add-block.js";
import { listBlocks } from "./commands/blocks.js";

const USAGE = `Usage:
  jsx-daisyui add <component>     Add a component, e.g. button
  jsx-daisyui add <block>         Add a block and the components it uses, e.g. block-hero-overlay
  jsx-daisyui blocks [category]   List blocks, e.g. blocks hero

Options:
  --overwrite                     Replace a component or block that already exists`;

const NAME = /^[a-z0-9-]+$/;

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

const unknownFlag = flags.find((flag) => flag !== "--overwrite");
if (unknownFlag) {
  console.error(`Unknown option: "${unknownFlag}".`);
  console.log(USAGE);
  process.exit(1);
}
const overwrite = flags.includes("--overwrite");

if (command === "add") {
  const name = parseName(arg, "component");
  if (!name) {
    console.log(USAGE);
    process.exit(1);
  }
  const ok = name.startsWith("block-")
    ? await addBlock(name, { overwrite })
    : await add(name, { overwrite });
  if (!ok) process.exit(1);
} else if (command === "blocks") {
  const category = parseName(arg, "category") ?? undefined;
  if (!(await listBlocks(category))) process.exit(1);
} else {
  if (command) console.error(`Unknown command: "${command}".`);
  console.log(USAGE);
  process.exit(1);
}
