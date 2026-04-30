import { footerData } from '@/data/footer.data';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-5 lg:px-10 pb-5 lg:pb-10">
      <div className="bg-foreground text-background rounded-3xl p-8 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="text-2xl lg:text-3xl font-black tracking-tight">
              {footerData.brand}
            </div>
            <p className="text-sm text-background/60 mt-3 max-w-xs leading-relaxed">
              {footerData.tagline}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {footerData.columns.map((c) => (
              <div key={c.title}>
                <div className="text-xs uppercase tracking-[0.18em] font-semibold text-background mb-4">
                  {c.title}
                </div>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-sm text-background/60 hover:text-background transition-colors"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-background/15 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <p className="text-xs text-background/55">
            © {year} {footerData.brand}. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-background/55">
            Powered by{' '}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener"
              className="underline underline-offset-2 hover:text-background transition-colors"
            >
              tapy.to
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
