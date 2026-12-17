import * as fs from 'node:fs';
import * as path from 'node:path';
import type { CompApiRes } from '../types.js';

export function hasPackage(name: string): boolean {
    const pkg = JSON.parse(
        fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf-8')
    ) as { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };

    return !!(pkg.dependencies?.[name] || pkg.devDependencies?.[name]);
}

/** "src/components" in a Next.js project with a src folder, otherwise "components". */
function getComponentsRoot(): string {
    const hasSrc = fs.existsSync(path.join(process.cwd(), 'src'));
    if (hasPackage('next') && hasSrc) return 'src/components';
    return 'components';
}

export function getComponentDir(): string {
    return `${getComponentsRoot()}/ui`;
}

export function getBlockDir(): string {
    return `${getComponentsRoot()}/blocks`;
}

export function componentExists(name: string): boolean {
    return fs.existsSync(path.join(process.cwd(), getComponentDir(), `${name}.tsx`));
}

const USE_CLIENT = /^\s*(['"])use client\1/;

export function writeComponent(name: string, data: CompApiRes): void {
    const dest = path.join(process.cwd(), getComponentDir(), `${name}.tsx`);
    // Next.js needs the directive on client components; add it if the source lacks it.
    const source =
        data.isClient && hasPackage('next') && !USE_CLIENT.test(data.source)
            ? `"use client";\n\n${data.source}`
            : data.source;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, source, 'utf-8');
}

export function getBlockFile(name: string): string {
    return `${getBlockDir()}/${name}.tsx`;
}

export function blockExists(name: string): boolean {
    return fs.existsSync(path.join(process.cwd(), getBlockFile(name)));
}

/** Writes the block and returns its path relative to the project root. */
export function writeBlock(name: string, source: string): string {
    const relative = getBlockFile(name);
    const dest = path.join(process.cwd(), relative);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, source, 'utf-8');
    return relative;
}

const ASSET_PATH = /^\/images\/blocks\/[a-z0-9-]+\.svg$/;

/**
 * Writes an asset into public/. Returns false when the path is not an allowed
 * asset path or the file already exists (existing files are never overwritten).
 */
export function writeAsset(assetPath: string, content: Uint8Array): boolean {
    if (!ASSET_PATH.test(assetPath)) return false;
    const dest = path.join(process.cwd(), 'public', ...assetPath.split('/').filter(Boolean));
    if (fs.existsSync(dest)) return false;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content);
    return true;
}

export function assetExists(assetPath: string): boolean {
    return fs.existsSync(path.join(process.cwd(), 'public', ...assetPath.split('/').filter(Boolean)));
}
