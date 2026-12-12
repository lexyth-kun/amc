import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  ALL_BLOG_POSTS,
  BLOG_CATEGORIES,
  getAdjacentBlogs,
  getBlogBySlug,
  getBlogsByCategory,
  getRelatedBlogs,
} from '@/data/blogs';
import { getProductDetailBySlug } from '@/data/product-details';
import {
  AMC_ORDER_URL,
  AMC_WA_BOT_BASE,
  buildBlogIndexJsonLd,
  buildBlogPostJsonLd,
  buildBlogWaBotUrl,
} from '@/utils/blog-seo';
import { resolveFooterNextPage } from '@/utils/next-page-scroll';

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings);
  }
  return [];
}

describe('AMC SEO & AI-Search Blog System (68+ Articles)', () => {
  it('contains 68+ unique SEO blog articles spanning all 8 topic clusters including trending Claude, Codex & Antigravity guides', () => {
    expect(ALL_BLOG_POSTS.length).toBeGreaterThanOrEqual(68);
    expect(BLOG_CATEGORIES).toHaveLength(8);

    const requiredTrendingSlugs = [
      'cara-buat-animasi-video-ai-pakai-claude-remotion-manim',
      'cara-buat-animasi-video-ai-pakai-codex-dan-chatgpt-plus',
      'cara-buat-animasi-video-ai-pakai-google-antigravity-gemini',
      'cara-buat-website-pakai-claude-dari-nol-sampai-online',
      'cara-buat-aplikasi-android-ios-web-pakai-claude-code',
      'vibe-coding-2026-claude-vs-codex-vs-google-antigravity',
    ];
    for (const reqSlug of requiredTrendingSlugs) {
      expect(getBlogBySlug(reqSlug), `Missing trending article: ${reqSlug}`).toBeDefined();
    }

    const slugSet = new Set<string>();
    for (const post of ALL_BLOG_POSTS) {
      expect(post.slug).toMatch(/^[a-z0-9-]+$/);
      expect(slugSet.has(post.slug), `Duplicate blog slug: ${post.slug}`).toBe(false);
      slugSet.add(post.slug);
      expect(getBlogBySlug(post.slug)).toBeDefined();
    }

    for (const cat of BLOG_CATEGORIES) {
      expect(
        getBlogsByCategory(cat.id).length,
        `Category ${cat.id} must have at least 4 articles`
      ).toBeGreaterThanOrEqual(4);
    }
  });

  it('directs every single blog article closing CTA to amc.web.id/order and Bot WhatsApp without exposing raw wa.me text', () => {
    expect(AMC_ORDER_URL).toBe('https://amc.web.id/order');
    expect(AMC_WA_BOT_BASE).toBe('https://wa.me/27748304118');

    for (const post of ALL_BLOG_POSTS) {
      expect(
        post.closingSummary,
        `Missing amc.web.id/order in closingSummary of ${post.slug}`
      ).toContain('amc.web.id/order');
      expect(
        post.closingSummary,
        `Missing Bot WhatsApp / Bot WA reference in closingSummary of ${post.slug}`
      ).toMatch(/Bot (WhatsApp|WA)/i);
      expect(
        post.quickAnswer,
        `quickAnswer of ${post.slug} should be rich (>= 120 chars) for AI Overviews`
      ).toBeTruthy();
      expect(post.quickAnswer.length).toBeGreaterThanOrEqual(120);
      expect(post.quickFacts.length).toBe(4);
      expect(post.aiSearchQueries.length).toBeGreaterThanOrEqual(3);
      expect(post.faqs.length).toBeGreaterThanOrEqual(3);
      expect(post.sections.length).toBeGreaterThanOrEqual(2);

      const botUrl = buildBlogWaBotUrl(post.botKeyword);
      expect(botUrl.startsWith('https://wa.me/27748304118?text=')).toBe(true);
      expect(botUrl).not.toContain('6285117120101');
    }

    const allStrings = collectStrings(ALL_BLOG_POSTS);
    for (const str of allStrings) {
      expect(str, `Found raw wa.me/27748304118 text in blog copy: "${str}"`).not.toContain(
        'wa.me/27748304118'
      );
    }
  });

  it('references valid public assets, valid related product slugs, and valid related blog slugs', () => {
    const publicDir = resolve(process.cwd(), 'public');
    for (const post of ALL_BLOG_POSTS) {
      const coverRel = post.coverImage.replace(/^\//, '');
      const logoRel = post.serviceLogo.replace(/^\//, '');
      expect(existsSync(resolve(publicDir, coverRel)), `Missing public/${coverRel}`).toBe(true);
      expect(existsSync(resolve(publicDir, logoRel)), `Missing public/${logoRel}`).toBe(true);

      if (post.relatedProductSlug) {
        expect(
          getProductDetailBySlug(post.relatedProductSlug),
          `Invalid relatedProductSlug "${post.relatedProductSlug}" in ${post.slug}`
        ).toBeDefined();
      }

      if (post.relatedSlugs) {
        for (const relSlug of post.relatedSlugs) {
          expect(
            getBlogBySlug(relSlug),
            `Invalid relatedSlug "${relSlug}" in ${post.slug}`
          ).toBeDefined();
        }
      }

      const related = getRelatedBlogs(post, 4);
      expect(related).toHaveLength(4);
      expect(related.some((r) => r.slug === post.slug)).toBe(false);
    }

    const firstAdj = getAdjacentBlogs(ALL_BLOG_POSTS[0].slug);
    expect(firstAdj.prev).toBeNull();
    expect(firstAdj.next).toBeDefined();
  });

  it('enforces zero em dashes (R-02) and zero forbidden portfolio terms across all 56 blog articles', () => {
    const allStrings = collectStrings(ALL_BLOG_POSTS);
    const forbiddenWords = /\b(project|projects|portofolio|klien studio|case study)\b/i;

    for (const str of allStrings) {
      expect(str, `Found forbidden em dash in blog data: "${str}"`).not.toContain('—');
      expect(str, `Found forbidden portfolio word in blog data: "${str}"`).not.toMatch(forbiddenWords);
    }
  });

  it('enforces Bing & Google SEO length limits on metaTitle (30-60 chars) and metaDescription (115-155 chars) for every blog article', () => {
    const titleSet = new Set<string>();
    const descSet = new Set<string>();

    for (const post of ALL_BLOG_POSTS) {
      const rawTitleLen = post.metaTitle.replace(/&/g, '&amp;').length;
      const rawDescLen = post.metaDescription.replace(/&/g, '&amp;').length;

      expect(
        post.metaTitle.length,
        `metaTitle too short in ${post.slug}: "${post.metaTitle}"`
      ).toBeGreaterThanOrEqual(30);
      expect(
        rawTitleLen,
        `metaTitle too long (> 60 raw chars) in ${post.slug}: "${post.metaTitle}"`
      ).toBeLessThanOrEqual(60);
      expect(titleSet.has(post.metaTitle), `Duplicate metaTitle in ${post.slug}`).toBe(false);
      titleSet.add(post.metaTitle);

      expect(
        post.metaDescription.length,
        `metaDescription too short (< 115 chars) in ${post.slug}`
      ).toBeGreaterThanOrEqual(115);
      expect(
        rawDescLen,
        `metaDescription too long (> 155 raw chars) in ${post.slug}`
      ).toBeLessThanOrEqual(155);
      expect(descSet.has(post.metaDescription), `Duplicate metaDescription in ${post.slug}`).toBe(false);
      descSet.add(post.metaDescription);
    }
  });

  it('generates valid structured JSON-LD for /blogs/ index and /blogs/[slug]/ articles and routes blog footer gate to amc.web.id/order', () => {
    const indexLd = buildBlogIndexJsonLd(ALL_BLOG_POSTS);
    expect(indexLd.map((n) => n['@type'])).toEqual([
      'CollectionPage',
      'Blog',
      'ItemList',
      'BreadcrumbList',
    ]);

    const samplePost = ALL_BLOG_POSTS[0];
    const postLd = buildBlogPostJsonLd(samplePost);
    expect(postLd.map((n) => n['@type'])).toEqual(['BlogPosting', 'BreadcrumbList', 'FAQPage']);

    const fromBlogIndex = resolveFooterNextPage('/blogs/', '/');
    expect(fromBlogIndex.href).toBe('https://amc.web.id/order');
    expect(fromBlogIndex.external).toBe(true);

    const fromBlogPost = resolveFooterNextPage(`/blogs/${samplePost.slug}/`, '/');
    expect(fromBlogPost.href).toBe('https://amc.web.id/order');
    expect(fromBlogPost.external).toBe(true);
  });
});
