import * as fs from 'node:fs';
import * as path from 'node:path';
import type { Framework } from '../types.js';

type PackageJson = {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
};

function readPackageJson(): PackageJson {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf-8')) as PackageJson;
}

export function hasPackage(name: string): boolean {
    const pkg = readPackageJson();
    return !!(pkg.dependencies?.[name] || pkg.devDependencies?.[name]);
}

/**
 * Packages that mark a project as SolidJS or React: the libraries themselves and
 * the meta-frameworks / build plugins around them (SolidStart, Solid + Vite,
 * Next.js, React + Vite, React Router, Remix, Astro integrations).
 */
export const FRAMEWORK_MARKERS: Record<Framework, string[]> = {
    solid: ['solid-js', '@solidjs/start', 'vite-plugin-solid', '@astrojs/solid-js'],
    react: [
        'react',
        'react-dom',
        'next',
        '@vitejs/plugin-react',
        '@vitejs/plugin-react-swc',
        '@react-router/dev',
        '@remix-run/react',
        '@astrojs/react',
    ],
};

/** The frameworks this project uses, judged by the packages in package.json. */
export function detectFrameworks(): Framework[] {
    return (Object.keys(FRAMEWORK_MARKERS) as Framework[]).filter((framework) =>
        FRAMEWORK_MARKERS[framework].some(hasPackage),
    );
}

/** Reads a tsconfig/jsconfig, tolerating comments and trailing commas. */
function readConfig(file: string): { compilerOptions?: { baseUrl?: string; paths?: Record<string, string[]> } } | null {
    const full = path.join(process.cwd(), file);
    if (!fs.existsSync(full)) return null;
    try {
        const text = String(fs.readFileSync(full, 'utf-8'))
            .replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_, str) => str ?? '')
            .replace(/,(\s*[}\]])/g, '$1');
        return JSON.parse(text);
    } catch {
        return null;
    }
}

/**
 * The folder the project's import alias points at, e.g. "src" for
 * `"@/*": ["./src/*"]` (Next.js, Vite) or `"~/*": ["./src/*"]` (SolidStart),
 * "app" for `"~/*": ["./app/*"]` (Remix, React Router). Null without an alias.
 */
export function getAliasRoot(): string | null {
    // Vite templates keep compilerOptions in tsconfig.app.json.
    for (const file of ['tsconfig.json', 'tsconfig.app.json', 'jsconfig.json']) {
        const options = readConfig(file)?.compilerOptions;
        const paths = options?.paths;
        if (!paths) continue;
        const target = (paths['@/*'] ?? paths['~/*'])?.[0];
        if (!target) continue;
        const dir = path.posix.normalize(
            path.posix.join(options.baseUrl ?? '.', target.replace(/\/?\*$/, '')),
        );
        return dir === '.' ? '' : dir.replace(/^\.\//, '');
    }
    return null;
}
