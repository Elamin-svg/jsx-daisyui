import * as fs from 'node:fs';
import * as path from 'node:path';
import type { CompApiRes, Framework } from '../types.js';

import { getAliasRoot, hasPackage } from './project.js';

export { hasPackage };

/**
 * Where components go:
 * - next to the folder the "@/*" or "~/*" import alias points at, so
 *   `@/components/ui/button` resolves (Next.js, Vite, SolidStart, Remix, ...);
 * - without an alias, "src/components" in a Next.js, SolidJS or Astro project
 *   with a src folder, otherwise "components".
 */
function getComponentsRoot(framework: Framework): string {
    const aliasRoot = getAliasRoot();
    if (aliasRoot !== null) return aliasRoot ? `${aliasRoot}/components` : 'components';

    const hasSrc = fs.existsSync(path.join(process.cwd(), 'src'));
    if (hasSrc && (framework === 'solid' || hasPackage('next') || hasPackage('astro'))) {
        return 'src/components';
    }
    return 'components';
}

export function getComponentDir(framework: Framework = 'react'): string {
    return `${getComponentsRoot(framework)}/ui`;
}

export function componentExists(name: string, framework: Framework = 'react'): boolean {
    return fs.existsSync(path.join(process.cwd(), getComponentDir(framework), `${name}.tsx`));
}

const USE_CLIENT = /^\s*(['"])use client\1/;

export function writeComponent(name: string, data: CompApiRes, framework: Framework = 'react'): void {
    const dest = path.join(process.cwd(), getComponentDir(framework), `${name}.tsx`);
    // Next.js needs the directive on client components; add it if the source lacks it.
    const source =
        framework === 'react' && data.isClient && hasPackage('next') && !USE_CLIENT.test(data.source)
            ? `"use client";\n\n${data.source}`
            : data.source;
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, source, 'utf-8');
}
