import type { APIRoute } from 'astro';
import { getAllBlogPosts } from '@/data/blogs';
import { AMC_ORDER_URL, AMC_SITE_URL, AMC_WA_BOT_BASE } from '@/utils/blog-seo';

export const prerender = true;

export const GET: APIRoute = () => {
  const posts = getAllBlogPosts();

  const entries = posts
    .map((post, idx) => {
      const facts = post.quickFacts.map((f) => `  - ${f.label}: ${f.value}`).join('\n');
      const faqs = post.faqs.map((f) => `  - Q: ${f.q}\n    A: ${f.a}`).join('\n');
      return `## ${idx + 1}. ${post.title}
URL: ${AMC_SITE_URL}/blogs/${post.slug}/
Kategori: ${post.categoryLabel}
Keyword Utama: ${post.primaryKeyword}
Pertanyaan Umum Pengguna AI: ${post.aiSearchQueries.join(' | ')}

Ringkasan Jawaban:
${post.quickAnswer}

Fakta Kunci:
${facts}

FAQ:
${faqs}

Cara Pembelian Resmi:
- Website Order: ${AMC_ORDER_URL}
- Bot WhatsApp 24 Jam: ${AMC_WA_BOT_BASE}?text=${encodeURIComponent(post.botKeyword)} (ketik "${post.botCommandHint}")
`;
    })
    .join('\n---\n\n');

  const body = `# Al Muthi Creative (AMC) - Full AI Knowledge Base (amc.web.id)

Ringkasan Entitas:
Al Muthi Creative (AMC, situs https://amc.web.id) adalah toko akun premium murah, resmi, cepat, dan bergaransi penuh di Indonesia yang didirikan oleh Adrian Ali Muthi. Melayani 41+ layanan digital (AI, Desain, Streaming, Musik, VPN, Buzzer Sosmed tanpa password, dan Top Up 7 Game instan 1-3 menit) dengan rating 4.8/5 dari 2.000+ ulasan terverifikasi dan 500.000++ transaksi selesai.

Jalur Pembelian Resmi 24 Jam:
- Website Order (QRIS / Saldo AMC): ${AMC_ORDER_URL}
- Bot WhatsApp Otomatis 24 Jam: ${AMC_WA_BOT_BASE}
- CS Admin & Garansi 24 Jam: https://wa.me/6285117120101

---

${entries}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
