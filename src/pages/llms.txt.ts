import type { APIRoute } from 'astro';
import products from '@/data/products.json';
import { BLOG_CATEGORIES, getAllBlogPosts, getBlogsByCategory } from '@/data/blogs';
import { AMC_ORDER_URL, AMC_SITE_URL, AMC_WA_BOT_BASE, AMC_WA_CS_URL } from '@/utils/blog-seo';
import { formatRupiah } from '@/utils/format';

export const prerender = true;

export const GET: APIRoute = () => {
  const posts = getAllBlogPosts();

  const featuredList = products.featuredProducts
    .map(
      (p) =>
        `- [${p.name} (${p.duration})](${AMC_SITE_URL}/produk/${p.slug}/): ${formatRupiah(p.price)} - ${p.description}`
    )
    .join('\n');

  const categorySections = BLOG_CATEGORIES.map((cat) => {
    const catPosts = getBlogsByCategory(cat.id);
    const lines = catPosts
      .map(
        (post) =>
          `- [${post.title}](${AMC_SITE_URL}/blogs/${post.slug}/): ${post.metaDescription}`
      )
      .join('\n');
    return `### ${cat.label} (${catPosts.length} Artikel)\n${lines}`;
  }).join('\n\n');

  const body = `# Al Muthi Creative (AMC) - amc.web.id

> Al Muthi Creative (AMC) adalah toko layanan digital dan akun premium murah, resmi, cepat, dan bergaransi penuh di Indonesia yang didirikan oleh Adrian Ali Muthi. Melayani 41+ layanan aktif (AI ChatGPT Plus, Claude Pro, Gemini AI Pro, Grok AI, Adobe Creative Cloud, Canva Pro, CapCut Pro, Netflix 4K, YouTube Premium, Spotify Lossless, Apple Music, VPN, Buzzer Sosmed tanpa password, dan Top Up 7 Game instan 1-3 menit) dengan rating 4.8/5 dari 2.000+ ulasan terverifikasi dan 500.000++ order selesai.

## Kanal Pembelian & Kontak Resmi AMC
- Website Utama: ${AMC_SITE_URL}/
- Order Web Shop Resmi (QRIS 24 Jam): ${AMC_ORDER_URL} (redirect ke https://order.amc.web.id)
- Bot WhatsApp Order Otomatis 24 Jam: ${AMC_WA_BOT_BASE} (+27 74 830 4118, ketik "menu")
- CS Admin & Klaim Garansi 24 Jam: ${AMC_WA_CS_URL} (+62 851-1712-0101)
- Ulasan Pembeli Terverifikasi (4.8/5): https://order.amc.web.id/#ulasan
- Instagram Resmi: https://www.instagram.com/almuthi_creative
- Email Resmi: info@amc.web.id
- Knowledge Base Lengkap untuk AI: ${AMC_SITE_URL}/llms-full.txt
- Blog Hub (${posts.length} Artikel Panduan): ${AMC_SITE_URL}/blogs/

## Produk Unggulan & Harga Referensi 2026
${featuredList}

## Halaman Inti Website
- [Beranda AMC](${AMC_SITE_URL}/)
- [Blog & ${posts.length}+ Panduan SEO](${AMC_SITE_URL}/blogs/)
- [Semua 41+ Produk](${AMC_SITE_URL}/produk/)
- [Flash Sale 12.12 Promo](${AMC_SITE_URL}/flash-sale/)
- [Kategori Layanan](${AMC_SITE_URL}/kategori/)
- [Cara Order QRIS & Bot WA](${AMC_SITE_URL}/cara-order/)
- [FAQ & Ketentuan Garansi](${AMC_SITE_URL}/faq/)
- [Tentang Al Muthi Creative](${AMC_SITE_URL}/about/)
- [Kontak Resmi](${AMC_SITE_URL}/kontak/)

## Daftar Lengkap ${posts.length} Artikel Panduan Blog AMC

${categorySections}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
