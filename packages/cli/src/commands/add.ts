import { fetchComponent } from '../utils/registry.js';
import { installDependencies } from '../utils/deps.js';
import { componentExists, hasPackage, writeComponent, getComponentDir } from '../utils/fs.js';

export type AddOptions = {
    /** Skip the React project check (the caller already did it). */
    checked?: boolean;
    /** Replace the file when the component is already installed. */
    overwrite?: boolean;
    /** Components already handled in this run, to stop dependency cycles. */
    seen?: Set<string>;
};

/** Checks that the current folder is a React project. Prints why when it isn't. */
export function checkProject(): boolean {
    if (hasPackage('solid-js')) {
        console.error('⚠️  SolidJS detected – only React is supported currently.');
        return false;
    }

    if (!hasPackage('react')) {
        console.error('❌ No React installation found. Please set up a React project first.');
        return false;
    }

    return true;
}

/** Adds one component and the jsx-daisyui components it imports. Returns true on success. */
export async function add(name: string, options: AddOptions = {}): Promise<boolean> {
    const { overwrite = false, seen = new Set<string>() } = options;

    if (!options.checked && !checkProject()) return false;

    if (seen.has(name)) return true;
    seen.add(name);

    if (!overwrite && componentExists(name)) {
        console.log(`↺ ${name} already exists in ${getComponentDir()}. Use --overwrite to replace it.`);
        return true;
    }

    const data = await fetchComponent(name);
    if (!data) return false;

    // Components this one imports, e.g. theme-controller → swap. Existing ones are kept.
    for (const dependency of data.registryDependencies ?? []) {
        const ok = await add(dependency, { checked: true, seen });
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
        writeComponent(name, data);
    } catch (err) {
        console.error(`❌ Failed to write component: ${err instanceof Error ? err.message : err}`);
        return false;
    }

    console.log(`✅ ${name} → ${getComponentDir()}/${name}.tsx`);
    return true;
}
