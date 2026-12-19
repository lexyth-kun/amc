export type BlogCategoryId =
  | 'tren-ai-vibe-coding'
  | 'ai-produktivitas'
  | 'desain-editing'
  | 'streaming-musik'
  | 'vpn-keamanan'
  | 'buzzer-sosmed'
  | 'topup-game'
  | 'panduan-amc';

export interface BlogCategoryMeta {
  id: BlogCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  icon: string;
}

export interface BlogTableData {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
  callout?: {
    title: string;
    body: string;
  };
  table?: BlogTableData;
}

export interface BlogFaqItem {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: BlogCategoryId;
  categoryLabel: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  /** Search queries that users commonly ask Google or AI assistants (ChatGPT, Gemini, Perplexity) */
  aiSearchQueries: string[];
  excerpt: string;
  /** Concise direct-answer summary optimized for Google Featured Snippets & AI Overviews */
  quickAnswer: string;
  quickFacts: { label: string; value: string }[];
  publishedAt: string;
  updatedAt: string;
  readTimeMinutes: number;
  featured?: boolean;
  coverImage: string;
  coverImageAlt: string;
  serviceLogo: string;
  relatedProductSlug?: string;
  botKeyword: string;
  botCommandHint: string;
  sections: BlogSection[];
  faqs: BlogFaqItem[];
  closingSummary: string;
  relatedSlugs?: string[];
}
