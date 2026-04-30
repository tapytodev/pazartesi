export const footerData = {
  brand: 'Pazartesi Postası',
  tagline: 'Türkiye’den haftalık iş ve fikir bülteni.',
  columns: [
    {
      title: 'Bülten',
      links: [
        { label: 'Son sayı', href: '#sayilar' },
        { label: 'Arşiv', href: '#sayilar' },
        { label: 'Konular', href: '#avantajlar' },
      ],
    },
    {
      title: 'Kurum',
      links: [
        { label: 'Hakkında', href: '#hakkinda' },
        { label: 'İletişim', href: 'mailto:merhaba@pazartesipostasi.com' },
        { label: 'Gizlilik', href: '#' },
      ],
    },
    {
      title: 'Takip',
      links: [
        { label: 'LinkedIn', href: '#' },
        { label: 'X / Twitter', href: '#' },
        { label: 'RSS', href: '#' },
      ],
    },
  ],
} as const;
