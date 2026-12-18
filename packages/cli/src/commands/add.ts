import { fetchComponent } from '../utils/registry.js';
import { installDependencies } from '../utils/deps.js';
import { componentExists, writeComponent, getComponentDir } from '../utils/fs.js';
import { detectFrameworks, FRAMEWORK_MARKERS } from '../utils/project.js';
import type { Framework } from '../types.js';

export type AddOptions = {
    /** The framework to add the component for. Detected from package.json when left out. */
    framework?: Framework;
    /** Skip the project check (the caller already did it); needs `framework`. */
    checked?: boolean;
    /** Replace the file when the component is already installed. */
    overwrite?: boolean;
    /** Components already handled in this run, to stop dependency cycles. */
    seen?: Set<string>;
};

const FRAMEWORK_LABEL: Record<Framework, string> = { react: 'React', solid: 'SolidJS' };

/**
 * Finds the framework of the current project from package.json (see
 * FRAMEWORK_MARKERS). With `requested`, checks that framework is used instead.
 * When a project uses both (e.g. Astro with both integrations), asks for --framework.
 * Prints why and returns null when there is no usable framework.
 */
export function checkProject(requested?: Framework): Framework | null {
    const found = detectFrameworks();

    if (requested) {
        if (found.includes(requested)) return requested;
        console.error(
            `❌ No ${FRAMEWORK_LABEL[requested]} installation found (none of ${FRAMEWORK_MARKERS[requested].join(', ')} is in package.json).`,
        );
        return null;
    }

    if (found.length === 1) return found[0];

    if (found.length > 1) {
        console.error(
            '❌ This project uses both React and SolidJS. Choose one with --framework=react or --framework=solid.',
        );
        return null;
    }

    console.error('❌ No React or SolidJS installation found. Please set up a React or SolidJS project first.');
    return null;
}

/** Adds one component and the jsx-daisyui components it imports. Returns true on success. */
export async function add(name: string, options: AddOptions = {}): Promise<boolean> {
    const { overwrite = false, seen = new Set<string>() } = options;

    const framework =
        options.checked && options.framework ? options.framework : checkProject(options.framework);
    if (!framework) return false;

    if (seen.has(name)) return true;
    seen.add(name);

    const dir = getComponentDir(framework);

    if (!overwrite && componentExists(name, framework)) {
        console.log(`↺ ${name} already exists in ${dir}. Use --overwrite to replace it.`);
        return true;
    }

    const data = await fetchComponent(name, framework);
    if (!data) return false;

    // Components this one imports, e.g. theme-controller → swap. Existing ones are kept.
    for (const dependency of data.registryDependencies ?? []) {
        const ok = await add(dependency, { framework, checked: true, seen });
        if (!ok) {
            console.error(`❌ Could not add "${dependency}", which ${name} needs.`);
            return false;
        }
    }

    try {
        installDependencies(data.dependencies);
    } catch (err) {
        console.error(`❌ Failed to install dependencies: ${err instanceof Error ? err.message : err}`);
        return false;
    }

    try {
        writeComponent(name, data, framework);
    } catch (err) {
        console.error(`❌ Failed to write component: ${err instanceof Error ? err.message : err}`);
        return false;
    }

    console.log(`✅ ${name} (${FRAMEWORK_LABEL[framework]}) → ${dir}/${name}.tsx`);
    return true;
}
