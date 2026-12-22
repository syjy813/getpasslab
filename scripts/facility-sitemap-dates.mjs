import { readdirSync, readFileSync } from 'node:fs';
import { join, basename } from 'node:path';

// Only published article dates reflect known significant content edits.
// Static pages do not get an artificial build-time lastmod.
export function facilitySitemapDates(directory = './src/content/facility') {
  const dates = new Map();
  const field = (front, key) => front.match(new RegExp(`^${key}:\\s*['"]?([^'"\n]+?)['"]?\\s*$`, 'm'))?.[1].trim();
  for (const filename of readdirSync(directory).filter(name => name.endsWith('.md'))) {
    const raw = readFileSync(join(directory, filename), 'utf8');
    const front = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\s*$/m)?.[1];
    if (!front) throw new Error(`Missing article frontmatter: ${filename}`);
    if (field(front, 'status') !== 'published') continue;
    const category = field(front, 'category');
    const publishedAt = field(front, 'publishedAt');
    const updatedAt = field(front, 'updatedAt');
    const valid = date => /^\d{4}-\d{2}-\d{2}$/.test(date ?? '') && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0,10) === date;
    if (!category || !/^[a-z-]+$/.test(category) || !valid(publishedAt) || !valid(updatedAt) || updatedAt < publishedAt) {
      throw new Error(`Invalid article dates or category: ${filename}`);
    }
    const route = `/facility-management/${category}/${basename(filename, '.md')}/`;
    if (dates.has(route)) throw new Error(`Duplicate published route: ${route}`);
    dates.set(route, updatedAt);
  }
  return dates;
}
