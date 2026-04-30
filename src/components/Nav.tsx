'use client';

import { navData } from '@/data/nav.data';

export default function Nav() {
  return (
    <header className="h-[88px] flex items-center px-5 lg:px-10">
      <div className="flex items-center justify-between w-full">
        <a href="#" className="text-xl font-black tracking-tight text-foreground">
          {navData.logo}
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {navData.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a
            href={navData.cta.href}
            className="px-5 py-2 bg-foreground text-background font-semibold rounded-full hover:opacity-90 text-sm transition-all duration-200 active:scale-[0.97]"
          >
            {navData.cta.label}
          </a>
        </nav>
        <a
          href={navData.cta.href}
          className="md:hidden px-4 py-2 bg-foreground text-background font-semibold rounded-full text-sm"
        >
          {navData.cta.label}
        </a>
      </div>
    </header>
  );
}
