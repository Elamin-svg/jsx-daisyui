import { fetchComponent } from '../utils/registry.js';
import { installDependencies } from '../utils/deps.js';
import { hasPackage, writeComponent, getComponentDir } from '../utils/fs.js';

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

/** Adds one component. Returns true when it was written. */
export async function add(name: string, { checked = false } = {}): Promise<boolean> {
    if (!checked && !checkProject()) return false;

    const data = await fetchComponent(name);
    if (!data) return false;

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
