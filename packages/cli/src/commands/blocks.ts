import { fetchBlockList } from '../utils/registry.js';

/** Prints every block, or only those of one category. */
export async function listBlocks(category?: string): Promise<boolean> {
    const data = await fetchBlockList();
    if (!data) return false;

    const categories = category
        ? data.categories.filter((entry) => entry.slug === category)
        : data.categories;

    if (categories.length === 0) {
        const slugs = data.categories.map((entry) => entry.slug).join(', ');
        console.error(`❌ Unknown category "${category}". Available: ${slugs}`);
        return false;
    }

    for (const entry of categories) {
        console.log(`\n${entry.title} (${entry.slug})`);
        const width = Math.max(...entry.blocks.map((block) => block.name.length));
        for (const block of entry.blocks) {
            console.log(`  ${block.name.padEnd(width)}  ${block.title}`);
        }
    }

    console.log('\nAdd one with: npx jsx-daisyui add <block-name>');
    return true;
}
