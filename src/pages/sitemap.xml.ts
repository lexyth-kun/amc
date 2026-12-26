import type { APIRoute } from 'astro';
import { detail } from '@/data/catalog';
import products from '@/data/products.json';
import { getAllBlogPosts } from '@/data/blogs';
import { existsSync } from 'node:fs';
import { AMC_SITE_URL } from '@/utils/blog-seo';
import { catalogUpdated } from '@/data/site';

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
  const today = catalogUpdated;
  const blogPosts = getAllBlogPosts();

  const staticPages: { loc: string; priority: string; changefreq: string; lastmod: string; image?: string }[] = [
    { loc: `${AMC_SITE_URL}/`, priority: '1.0', changefreq: 'daily', lastmod: today },
    { loc: `${AMC_SITE_URL}/blogs/`, priority: '0.95', changefreq: 'daily', lastmod: today },
    { loc: `${AMC_SITE_URL}/paket-tim/`, priority: '0.9', changefreq: 'weekly', lastmod: today },
    { loc: `${AMC_SITE_URL}/prompts/`, priority: '0.9', changefreq: 'weekly', lastmod: today },
    { loc: `${AMC_SITE_URL}/produk/`, priority: '0.95', changefreq: 'daily', lastmod: today },
    { loc: `${AMC_SITE_URL}/harga/`, priority: '0.95', changefreq: 'daily', lastmod: today },
    { loc: `${AMC_SITE_URL}/flash-sale/`, priority: '0.9', changefreq: 'daily', lastmod: today },
    { loc: `${AMC_SITE_URL}/kategori/`, priority: '0.85', changefreq: 'weekly', lastmod: today },
    { loc: `${AMC_SITE_URL}/cara-order/`, priority: '0.85', changefreq: 'weekly', lastmod: today },
    { loc: `${AMC_SITE_URL}/faq/`, priority: '0.8', changefreq: 'weekly', lastmod: today },
    { loc: `${AMC_SITE_URL}/about/`, priority: '0.8', changefreq: 'monthly', lastmod: today },
    { loc: `${AMC_SITE_URL}/kontak/`, priority: '0.75', changefreq: 'monthly', lastmod: today },
  ];

  const productPages = products.map((svc) => ({
    loc: `${AMC_SITE_URL}${detail(svc)}`,
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: today > '2026-12-26' ? today : '2026-12-26',
    image: existsSync(`public/showcase/${svc.slug}.webp`) ? `${AMC_SITE_URL}/showcase/${svc.slug}.webp` : undefined,
  }));

  const blogPages = blogPosts.map((post) => ({
    loc: `${AMC_SITE_URL}/blogs/${post.slug}/`,
    priority: post.featured ? '0.9' : '0.8',
    changefreq: 'weekly',
    lastmod: post.updatedAt.slice(0, 10),
    image: AMC_SITE_URL + post.coverImage,
  }));

  const allUrls: typeof staticPages = [...staticPages, ...productPages, ...blogPages];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${allUrls
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>${entry.image ? `
    <image:image><image:loc>${escapeXml(entry.image)}</image:loc></image:image>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
