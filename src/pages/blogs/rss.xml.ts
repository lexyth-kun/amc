import type { APIRoute } from 'astro';
import { getAllBlogPosts } from '@/data/blogs';
import { AMC_ORDER_URL, AMC_SITE_URL, AMC_WA_BOT_BASE } from '@/utils/blog-seo';

export const prerender = true;

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = () => {
  const posts = getAllBlogPosts();
  const lastBuildDate = new Date(posts[0]?.updatedAt || '2026-12-10T10:00:00+07:00').toUTCString();

  const itemsXml = posts
    .map((post) => {
      const url = `${AMC_SITE_URL}/blogs/${post.slug}/`;
      const pubDate = new Date(post.publishedAt).toUTCString();
      const desc = `${post.quickAnswer} Order resmi: ${AMC_ORDER_URL} atau Bot WA ${AMC_WA_BOT_BASE}`;
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.categoryLabel)}</category>
      <description>${escapeXml(desc)}</description>
    </item>`;
    })
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog Al Muthi Creative (AMC) - Tren AI, Vibe Coding, Akun Premium &amp; Top Up Game</title>
    <link>${AMC_SITE_URL}/blogs/</link>
    <description>${posts.length}+ panduan lengkap 2026: cara buat animasi video AI, website &amp; aplikasi pakai Claude, Codex dan Google Antigravity, serta cara beli ChatGPT Plus, Claude Pro, Gemini AI Pro, Adobe CC, Canva, CapCut, Netflix, Spotify, VPN, Buzzer &amp; Top Up Game via QRIS.</description>
    <language>id-ID</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${AMC_SITE_URL}/blogs/rss.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
