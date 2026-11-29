import { compile } from "@mdx-js/mdx"
import remarkFrontmatter from "remark-frontmatter"
import type { Plugin } from "vite"

// Compiles content/**/*.mdx to plain ES modules at build time, so calculator pages
// ship as ordinary React components and need no runtime eval (no 'unsafe-eval' in CSP).
// Mirrors what @content-collections/mdx (mdx-bundler) did at runtime: default MDX
// syntax, frontmatter stripped, components supplied via the `components` prop.
export const mdx = (): Plugin => ({
  name: "bioboost:mdx",
  enforce: "pre",
  async transform(value, id) {
    const path = id.split("?")[0]
    if (!path.endsWith(".mdx")) return null
    const file = await compile(
      { value, path },
      { jsxImportSource: "react", remarkPlugins: [remarkFrontmatter] },
    )
    return { code: String(file), map: null }
  },
})
