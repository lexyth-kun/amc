import type { BlogCategoryId, BlogPost } from '@/types/blog';
import { TEAM_POSTS } from './paket-tim';
import { TRENDING_AI_VIBE_CODING_POSTS } from './trending-ai-vibe-coding';
import { AI_PRODUCTIVITY_POSTS } from './ai-productivity';
import { DESIGN_EDITING_POSTS } from './design-editing';
import { STREAMING_MUSIC_POSTS } from './streaming-music';
import { VPN_SECURITY_POSTS } from './vpn-security';
import { BUZZER_SOSMED_POSTS } from './buzzer-sosmed';
import { TOPUP_GAME_POSTS } from './topup-game';
import { GUIDES_AMC_POSTS } from './guides-amc';

export { BLOG_CATEGORIES } from '@/utils/blog-seo';

export const ALL_BLOG_POSTS: BlogPost[] = [
  ...TEAM_POSTS,
  ...TRENDING_AI_VIBE_CODING_POSTS,
  ...AI_PRODUCTIVITY_POSTS,
  ...DESIGN_EDITING_POSTS,
  ...STREAMING_MUSIC_POSTS,
  ...VPN_SECURITY_POSTS,
  ...BUZZER_SOSMED_POSTS,
  ...TOPUP_GAME_POSTS,
  ...GUIDES_AMC_POSTS,
].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

const POST_MAP = new Map<string, BlogPost>(ALL_BLOG_POSTS.map((post) => [post.slug, post]));

export function getAllBlogPosts(): BlogPost[] {
  return ALL_BLOG_POSTS;
}

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return POST_MAP.get(slug);
}

export function getBlogsByCategory(category: BlogCategoryId): BlogPost[] {
  return ALL_BLOG_POSTS.filter((post) => post.category === category);
}

export function getFeaturedBlogs(limit = 4): BlogPost[] {
  const marked = ALL_BLOG_POSTS.filter((post) => post.featured);
  if (marked.length >= limit) return marked.slice(0, limit);
  const rest = ALL_BLOG_POSTS.filter((post) => !post.featured);
  return [...marked, ...rest].slice(0, limit);
}

export function getRelatedBlogs(post: BlogPost, limit = 4): BlogPost[] {
  const results: BlogPost[] = [];
  const seen = new Set<string>([post.slug]);

  if (post.relatedSlugs) {
    for (const relSlug of post.relatedSlugs) {
      const found = POST_MAP.get(relSlug);
      if (found && !seen.has(found.slug)) {
        results.push(found);
        seen.add(found.slug);
      }
      if (results.length >= limit) return results;
    }
  }

  for (const candidate of ALL_BLOG_POSTS) {
    if (candidate.category === post.category && !seen.has(candidate.slug)) {
      results.push(candidate);
      seen.add(candidate.slug);
    }
    if (results.length >= limit) return results;
  }

  for (const candidate of ALL_BLOG_POSTS) {
    if (!seen.has(candidate.slug)) {
      results.push(candidate);
      seen.add(candidate.slug);
    }
    if (results.length >= limit) return results;
  }

  return results;
}

export function getAdjacentBlogs(slug: string): { prev: BlogPost | null; next: BlogPost | null } {
  const idx = ALL_BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_BLOG_POSTS[idx - 1] : null,
    next: idx < ALL_BLOG_POSTS.length - 1 ? ALL_BLOG_POSTS[idx + 1] : null,
  };
}
