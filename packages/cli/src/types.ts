export type CompApiRes = {
    source: string;
    dependencies: string[];
    /** Other jsx-daisyui components this one imports. Missing on older registries. */
    registryDependencies?: string[];
    isClient: boolean;
};

export type Framework = "react" | "solid";
