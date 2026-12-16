import { estimateReadTime, formatDateLabel } from 'insights-cms/derive'
import budget2027 from '@/content/insights-budget-2027.mjs'

/**
 * Articles served from the repo rather than MongoDB — a stopgap for when a
 * post can't be imported yet (the 2027 Budget note was written while the
 * database URI was unavailable).
 *
 * lib/insights.js merges these into every public read. A database post with
 * the same slug wins, so importing the seed file with the CLI takes over
 * cleanly; after that, remove the entry here.
 *
 * Shaped like insights-cms's `toPublic`, so pages can't tell the difference.
 */
const toPublic = (p) => ({
  slug: p.slug,
  title: p.title,
  seoTitle: p.seoTitle || p.title,
  metaDescription: p.metaDescription,
  excerpt: p.excerpt,
  category: p.category,
  tags: p.tags ?? [],
  date: p.date,
  dateLabel: formatDateLabel(p.date),
  updated: p.updated ?? null,
  readTime: p.readTime ?? estimateReadTime(p.body),
  body: p.body,
})

export const staticInsights = [...budget2027].map(toPublic)

const withoutBody = ({ body, ...summary }) => summary

/** Adds the static posts to a database list, newest first. The database wins on a slug clash. */
export function mergeStatic(posts) {
  const slugs = new Set(posts.map((p) => p.slug))
  return [...posts, ...staticInsights.filter((p) => !slugs.has(p.slug)).map(withoutBody)].sort(
    (a, b) => b.date.localeCompare(a.date)
  )
}

export const getStaticInsight = (slug) => staticInsights.find((p) => p.slug === slug) ?? null
