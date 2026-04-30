'use client';

import { ArrowUpRight, Clock } from 'lucide-react';
import { issuesData } from '@/data/issues.data';

export default function Issues() {
  return (
    <section id="sayilar" className="px-5 lg:px-10 pb-5 lg:pb-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 lg:mb-8">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary">
            {issuesData.eyebrow}
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-foreground tracking-tight mt-3 max-w-2xl leading-[1.05]">
            {issuesData.title}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
        {issuesData.items.map((it, i) => (
          <article
            key={i}
            className="group bg-card rounded-3xl p-8 lg:p-10 flex flex-col justify-between min-h-[340px] cursor-pointer hover:bg-card/70 transition-colors"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-primary">
                {it.category}
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-muted-foreground">
                {it.issue}
              </span>
            </div>

            <div className="mt-10">
              <h3 className="text-xl lg:text-2xl font-black text-foreground leading-tight mb-3">
                {it.title}
              </h3>
              <p className="text-sm text-foreground/60 leading-relaxed mb-6">
                {it.excerpt}
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-black/10">
                <span className="flex items-center gap-1.5 text-xs text-foreground/50">
                  <Clock className="w-3.5 h-3.5" />
                  {it.readTime}
                </span>
                <span className="text-sm text-foreground font-semibold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  Oku
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
