import Link from "@registry/components/react/navigation/link";
import CodeBlock from "../display/code-block.astro";
import Preview from "../display/preview.astro";
import { PropsTable } from "../display/props-table";
import Installation from "../installation/installation.astro";
import blockquote from "./blockquote.astro";
import code from "./code.astro";
import h1 from "./h1.astro";
import h2 from "./h2.astro";
import h3 from "./h3.astro";
import hr from "./hr.astro";
import { NextLink } from "./next-link";
import p from "./p.astro";
import ul from "./ul.astro";

/** Elements and components available in every MDX file under src/content. */
export const mdxComponents = {
  h1, h2, h3, p, ul, code, hr, blockquote,
  CodeBlock, Installation, Link, NextLink, Preview, PropsTable,
};
