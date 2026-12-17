export type CompApiRes = {
    source: string;
    dependencies: string[];
    isClient: boolean;
};

export type BlockApiRes = {
    name: string;
    title: string;
    category: string;
    source: string;
    components: string[];
    assets: string[];
};

export type BlockListApiRes = {
    categories: {
        slug: string;
        title: string;
        blocks: { name: string; title: string }[];
    }[];
};
