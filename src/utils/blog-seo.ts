import type { BlogCategoryMeta, BlogPost } from '@/types/blog';

export const AMC_SITE_URL = 'https://amc.web.id';
export const AMC_ORDER_URL = 'https://amc.web.id/order';
export const AMC_WA_BOT_BASE = 'https://wa.me/27748304118';
export const AMC_WA_CS_URL = 'https://wa.me/6285117120101';

export const BLOG_CATEGORIES: BlogCategoryMeta[] = [
  {
    id: 'tren-ai-vibe-coding',
    label: 'Tren AI & Vibe Coding',
    shortLabel: 'Tren AI & Coding',
    description: 'Tutorial viral 2026: buat animasi video AI, website, aplikasi, dan bot otomatis pakai Claude, OpenAI Codex & Google Antigravity.',
    icon: '/logos/claude.svg',
  },
  {
    id: 'ai-produktivitas',
    label: 'AI & Produktivitas',
    shortLabel: 'AI & Produktivitas',
    description: 'Panduan ChatGPT Plus, Claude Pro, Gemini AI Pro, Grok AI, Zoom Pro, Google Drive & tools produktivitas 2026.',
    icon: '/logos/chatgpt.svg',
  },
  {
    id: 'desain-editing',
    label: 'Desain & Editing',
    shortLabel: 'Desain & Editing',
    description: 'Tips & cara beli Adobe Creative Cloud, Adobe Express, Canva Pro, CapCut Pro, Alight Motion, Wink & Picsart.',
    icon: '/logos/adobe.svg',
  },
  {
    id: 'streaming-musik',
    label: 'Streaming & Musik',
    shortLabel: 'Streaming & Musik',
    description: 'Panduan hemat Netflix 4K, YouTube Premium, Spotify Lossless, Apple Music, Viu, WeTV, Vidio & HBO Max.',
    icon: '/logos/netflix.svg',
  },
  {
    id: 'vpn-keamanan',
    label: 'VPN & Keamanan',
    shortLabel: 'VPN & Keamanan',
    description: 'Perbandingan dan panduan privasi ExpressVPN, Surfshark VPN, serta proteksi koneksi Wi-Fi publik.',
    icon: '/logos/expressvpn.svg',
  },
  {
    id: 'buzzer-sosmed',
    label: 'Buzzer Sosmed',
    shortLabel: 'Buzzer Sosmed',
    description: 'Strategi pertumbuhan akun Instagram, TikTok, Shopee, Facebook & Telegram aman tanpa password.',
    icon: '/logos/instagram.svg',
  },
  {
    id: 'topup-game',
    label: 'Top Up Game',
    shortLabel: 'Top Up Game',
    description: 'Panduan top up legal 1 sampai 3 menit untuk Mobile Legends, Roblox, Valorant, Free Fire, PUBG, Genshin & HOK.',
    icon: '/logo-mlbb.webp',
  },
  {
    id: 'panduan-amc',
    label: 'Panduan & Promo AMC',
    shortLabel: 'Panduan AMC',
    description: 'Cara order lewat Bot WA 24 jam, bayar QRIS tanpa kartu kredit, klaim garansi penuh, dan peluang reseller AMC.',
    icon: '/logo-amc.webp',
  },
];

export function buildBlogWaBotUrl(keyword = 'menu'): string {
  const clean = keyword.trim() || 'menu';
  return `${AMC_WA_BOT_BASE}?text=${encodeURIComponent(clean)}`;
}

export function formatIndonesianDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);
}

export function buildBlogIndexJsonLd(posts: BlogPost[]): Record<string, unknown>[] {
  const blogUrl = `${AMC_SITE_URL}/blogs/`;
  return [
    {
      '@type': 'CollectionPage',
      '@id': `${blogUrl}#webpage`,
      url: blogUrl,
      name: 'Blog Al Muthi Creative (AMC): Panduan Tren AI, Vibe Coding, Akun Premium & Top Up Game 2026',
      description:
        `Kumpulan ${posts.length}+ artikel tren AI 2026 (animasi video AI, website & aplikasi pakai Claude, Codex, Google Antigravity) serta panduan lengkap akun premium AI, desain, streaming, VPN, buzzer sosmed, dan top up game murah di Al Muthi Creative (amc.web.id).`,
      inLanguage: 'id-ID',
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${AMC_SITE_URL}/#website`,
        name: 'Al Muthi Creative',
        url: AMC_SITE_URL,
      },
      publisher: { '@id': `${AMC_SITE_URL}/#organization` },
    },
    {
      '@type': 'Blog',
      '@id': `${blogUrl}#blog`,
      url: blogUrl,
      name: 'Blog Resmi Al Muthi Creative (AMC)',
      inLanguage: 'id-ID',
      publisher: { '@id': `${AMC_SITE_URL}/#organization` },
      blogPost: posts.slice(0, 20).map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: `${AMC_SITE_URL}/blogs/${post.slug}/`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        description: post.metaDescription,
        image: `${AMC_SITE_URL}${post.coverImage}`,
      })),
    },
    {
      '@type': 'ItemList',
      name: 'Daftar Artikel Blog Al Muthi Creative',
      numberOfItems: posts.length,
      itemListElement: posts.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${AMC_SITE_URL}/blogs/${post.slug}/`,
        name: post.title,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Beranda',
          item: `${AMC_SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: blogUrl,
        },
      ],
    },
  ];
}

export function buildBlogPostJsonLd(post: BlogPost): Record<string, unknown>[] {
  const articleUrl = `${AMC_SITE_URL}/blogs/${post.slug}/`;
  const keywords = [post.primaryKeyword, ...post.secondaryKeywords].join(', ');

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${articleUrl}#article`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      headline: post.title,
      description: post.metaDescription,
      image: `${AMC_SITE_URL}${post.coverImage}`,
      inLanguage: 'id-ID',
      articleSection: post.categoryLabel,
      keywords,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        '@type': 'Person',
        name: 'Adrian Ali Muthi',
        url: `${AMC_SITE_URL}/about/`,
      },
      publisher: {
        '@type': 'Organization',
        '@id': `${AMC_SITE_URL}/#organization`,
        name: 'Al Muthi Creative',
        url: AMC_SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${AMC_SITE_URL}/logo-amc.png`,
        },
      },
      about: {
        '@type': 'Thing',
        name: post.primaryKeyword,
      },
      mentions: [
        {
          '@type': 'WebPage',
          name: 'Web Shop Order Al Muthi Creative',
          url: AMC_ORDER_URL,
        },
        {
          '@type': 'ContactPoint',
          name: 'Bot WhatsApp Otomatis Al Muthi Creative',
          url: AMC_WA_BOT_BASE,
          telephone: '+27-74-830-4118',
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Beranda',
          item: `${AMC_SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: `${AMC_SITE_URL}/blogs/`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: articleUrl,
        },
      ],
    },
  ];

  if (post.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${articleUrl}#faq`,
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    });
  }

  return graph;
}
