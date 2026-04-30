export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: { email?: string; telephone?: string; address?: string };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: { handle?: string; card?: 'summary' | 'summary_large_image' };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Pazartesi Postası',
  title: 'Pazartesi Postası — Türkiye’den haftalık iş ve fikir bülteni',
  titleTemplate: '%s · Pazartesi Postası',
  description:
    'Her pazartesi sabah 07:00’de gelen, Türkiye’de iş kuran ve fikir üreten 8.300 kişinin okuduğu bağımsız bülten. Yapay zekâ, ürün, kariyer ve para üzerine kısa, derin yazılar.',
  keywords: [
    'haftalık bülten',
    'türkiye girişimcilik',
    'iş bülteni',
    'yaratıcı profesyoneller',
    'ürün ve kariyer',
    'pazartesi postası',
  ],
  siteUrl: 'https://pazartesi-postasi.tapy.dev',
  locale: 'tr_TR',
  author: 'Pazartesi Postası',
  themeColor: '#866551',
  twitter: { card: 'summary_large_image' },
  organization: {
    name: 'Pazartesi Postası',
    logo: '/icon',
    description: 'Türkiye’den haftalık iş, ürün ve fikir bülteni.',
    sameAs: [],
  },
  routes: ['/'],
};
