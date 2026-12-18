// scripts/build-solid-demos.mjs
// Run: node scripts/build-solid-demos.mjs (from the repo root)
//
// Generates registry/previews/solid/__sources__.ts: the SolidJS code shown in
// the docs when the framework switch is set to SolidJS.
//
// Every React demo in registry/demos/react gets a Solid version:
//   - a hand-written file at the same path in registry/demos/solid wins
//     (needed for demos with state, refs or effects);
//   - otherwise the React demo is converted (className → class, SVG attributes
//     to kebab-case, uncontrolled defaults to Solid props, ...).
// The live preview stays the React render: both produce the same daisyUI markup.

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const REACT_DEMOS = path.join(ROOT, "registry/demos/react");
const SOLID_DEMOS = path.join(ROOT, "registry/demos/solid");
const OUT_SOURCES = path.join(ROOT, "registry/previews/solid/__sources__.ts");

// Library components whose own `defaultValue` / `defaultChecked` props exist in
// the Solid port too; on every other element the prop becomes `value` / `checked`.
const KEEPS_DEFAULT_VALUE = new Set(["Tabs", "Pagination", "Rating", "Dock"]);
const KEEPS_DEFAULT_CHECKED = new Set(["Swap"]);

function collect(dir, rel = "") {
  const out = [];
  for (const item of fs.readdirSync(dir)) {
    const full = path.join(dir, item);
    const childRel = rel ? `${rel}/${item}` : item;
    if (fs.statSync(full).isDirectory()) out.push(...collect(full, childRel));
    else if (item.endsWith(".tsx")) out.push(childRel);
  }
  return out;
}

/** Name of the JSX tag that an attribute at `index` belongs to. */
function tagAt(source, index) {
  const open = source.lastIndexOf("<", index);
  const match = /^<([A-Za-z][\w.]*)/.exec(source.slice(open));
  return match ? match[1].split(".")[0] : "";
}

function replaceAttr(source, attr, replacement, keepOn) {
  return source.replace(new RegExp(`\\b${attr}(?=[\\s=/>])`, "g"), (match, offset) =>
    keepOn.has(tagAt(source, offset)) ? match : replacement,
  );
}

const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

export function toSolid(source) {
  let s = source.replace(/\r\n/g, "\n");
  s = s.replace(/^"use client";\s*\n/m, "");
  s = s.replace(/^import \* as React from "react";\n/m, "");
  s = s.replace(/^import React(, \{[^}]*\})? from "react";\n/m, "");
  s = s.replace(/<React\.Fragment[^>]*>/g, "<>").replace(/<\/React\.Fragment>/g, "</>");
  s = s.replace(/\s+key=\{(?:[^{}]|\{[^{}]*\})*\}/g, "");
  s = s.replace(/\bwrapperClassName=/g, "wrapperClass=");
  s = s.replace(/\bclassName=/g, "class=");
  s = s.replace(/\bhtmlFor=/g, "for=");
  s = s.replace(/\bautoComplete=/g, "autocomplete=");
  s = s.replace(/\b((?:stroke|fill|clip)[A-Z]\w*)=/g, (_, name) => `${kebab(name)}=`);
  s = replaceAttr(s, "defaultValue", "value", KEEPS_DEFAULT_VALUE);
  s = replaceAttr(s, "defaultChecked", "checked", KEEPS_DEFAULT_CHECKED);
  // useDrawer().open is a signal in Solid.
  s = s.replace(/\bopen=\{(\w+)\.open\}/g, "open={$1.open()}");
  s = s.replace(/\n{3,}/g, "\n\n");
  return s;
}

function toDisplaySource(source) {
  return source.replace(/@registry\/components\/(?:react|solid)\/[^/]+\//g, "@/components/ui/");
}

const entries = [];
for (const rel of collect(REACT_DEMOS)) {
  const name = path.basename(rel, ".tsx");
  const handWritten = path.join(SOLID_DEMOS, rel);
  const source = fs.existsSync(handWritten)
    ? fs.readFileSync(handWritten, "utf-8")
    : toSolid(fs.readFileSync(path.join(REACT_DEMOS, rel), "utf-8"));

  if (/\bReact\.|from "react"|\buse(State|Effect|Ref|Memo|Callback)\(/.test(source)) {
    throw new Error(
      `${rel} still uses React after conversion; add a hand-written version at registry/demos/solid/${rel}`,
    );
  }
  entries.push({ name, rel, raw: source, source: toDisplaySource(source) });
}

const lines = [
  `// AUTO-GENERATED — do not edit by hand.`,
  `// Run: node scripts/build-solid-demos.mjs`,
  `// SERVER-ONLY — do not import this file from any client component.`,
  ``,
  `export const sources: Record<string, string> = {`,
];
for (const { name, source } of entries) {
  const escaped = source.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  lines.push(`  "${name}": \`${escaped}\`,`);
}
lines.push(`};`, ``);

// --emit <dir>: also write each Solid demo as a file (imports pointing at the
// Solid registry) so it can be typechecked against the Solid components.
const emitIndex = process.argv.indexOf("--emit");
if (emitIndex !== -1) {
  const emitDir = path.resolve(process.argv[emitIndex + 1]);
  for (const { rel, raw } of entries) {
    const file = path.join(emitDir, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, raw.replace(/@registry\/components\/react\//g, "@registry/components/solid/"), "utf-8");
  }
}

fs.mkdirSync(path.dirname(OUT_SOURCES), { recursive: true });
fs.writeFileSync(OUT_SOURCES, lines.join("\n"), "utf-8");
console.log(`✓  Generated registry/previews/solid/__sources__.ts (${entries.length} demos)`);
