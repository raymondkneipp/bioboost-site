import type { MDXContent } from "mdx/types"

// Every calculator body, compiled at build time by mdx-plugin.ts. Keyed "group/slug"
// to match the content-collections metadata (directory + file name).
const modules = import.meta.glob<{ default: MDXContent }>(
  "../../content/calculators/*/*.mdx",
  { eager: true },
)

const byKey = new Map(
  Object.entries(modules).map(([path, mod]) => {
    const [group, file] = path.split("/").slice(-2)
    return [`${group}/${file.replace(/\.mdx$/, "")}`, mod.default] as const
  }),
)

export const getCalculatorMdx = (group: string, slug: string) =>
  byKey.get(`${group}/${slug}`)
