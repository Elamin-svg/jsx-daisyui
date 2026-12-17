import { add, checkProject } from './add.js';
import { fetchAsset, fetchBlock } from '../utils/registry.js';
import { assetExists, blockExists, componentExists, getBlockFile, writeAsset, writeBlock } from '../utils/fs.js';

function toPascalCase(name: string): string {
    return name
        .split('-')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');
}

/** Adds a block, the components it uses and the images it references. */
export async function addBlock(name: string, { overwrite = false } = {}): Promise<boolean> {
    if (!checkProject()) return false;

    // Don't replace a block the user may have edited, unless asked to.
    if (!overwrite && blockExists(name)) {
        console.error(`⚠️  ${getBlockFile(name)} already exists. Use --overwrite to replace it.`);
        return false;
    }

    const block = await fetchBlock(name);
    if (!block) return false;

    // 1. Components the block imports. Installed ones are always kept as they are.
    const missing = block.components.filter((component) => !componentExists(component));
    const present = block.components.length - missing.length;
    if (present > 0) console.log(`↺ ${present} component(s) already installed, skipping.`);

    const seen = new Set<string>();
    for (const component of missing) {
        const ok = await add(component, { checked: true, seen });
        if (!ok) {
            console.error(`❌ Could not add "${component}", which ${name} needs. The block was not written.`);
            return false;
        }
    }

    // 2. The block itself.
    let file: string;
    try {
        file = writeBlock(block.name, block.source);
    } catch (err) {
        console.error(`❌ Failed to write block: ${err instanceof Error ? err.message : err}`);
        return false;
    }
    console.log(`✅ ${block.name} → ${file}`);

    // 3. Placeholder images in public/. Never overwrites existing files.
    for (const asset of block.assets) {
        if (assetExists(asset)) continue;
        const content = await fetchAsset(asset);
        if (content && writeAsset(asset, content)) {
            console.log(`🖼️  public${asset}`);
        } else {
            console.warn(`⚠️  Could not download ${asset}. Add your own image at public${asset}.`);
        }
    }

    const importPath = file.replace(/^src\//, '').replace(/\.tsx$/, '');
    console.log(`\nUse it:\n  import { ${toPascalCase(block.name)} } from "@/${importPath}";`);
    return true;
}
