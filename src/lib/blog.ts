import type { CollectionEntry } from 'astro:content';
import { defaultLang, type Lang } from '../i18n/utils';

export type Post = CollectionEntry<'blog'>;

/** `en/dinacharya-daily-routine` → `en` */
export function postLang(id: string): Lang {
  const prefix = id.split('/')[0];
  return prefix === 'hi' ? 'hi' : defaultLang;
}

/** `en/dinacharya-daily-routine` → `dinacharya-daily-routine` */
export function postSlug(id: string): string {
  const segments = id.split('/');
  return segments.length > 1 ? segments.slice(1).join('/') : id;
}

/** Published posts for one language, newest first. */
export function postsForLang(posts: Post[], lang: Lang): Post[] {
  return posts
    .filter((post) => postLang(post.id) === lang && !post.data.draft)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/**
 * Rough reading time in minutes. Counts Devanagari and Latin words alike, at
 * 200 words per minute, with a floor of one minute.
 */
export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Every distinct tag across the given posts, alphabetically. */
export function allTags(posts: Post[]): string[] {
  return [...new Set(posts.flatMap((post) => post.data.tags))].sort((a, b) => a.localeCompare(b));
}

/**
 * Up to `limit` other posts in the same language, preferring ones that share a
 * tag with the current post.
 */
export function relatedPosts(posts: Post[], current: Post, limit = 3): Post[] {
  const lang = postLang(current.id);
  const pool = postsForLang(posts, lang).filter((post) => post.id !== current.id);
  const tags = new Set(current.data.tags);

  return pool
    .map((post) => ({
      post,
      overlap: post.data.tags.filter((tag) => tags.has(tag)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap || b.post.data.pubDate.getTime() - a.post.data.pubDate.getTime())
    .slice(0, limit)
    .map((entry) => entry.post);
}
