'use client';

import { Coffee, Compass, Sparkles, ShieldCheck, type LucideIcon } from 'lucide-react';
import { benefitsData } from '@/data/benefits.data';

const iconMap: Record<string, LucideIcon> = {
  Coffee,
  Compass,
  Sparkles,
  ShieldCheck,
};

export default function Benefits() {
  return (
    <section id="avantajlar" className="px-5 lg:px-10 pb-5 lg:pb-10">
      <div className="bg-foreground text-background rounded-3xl p-8 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-background/60">
              {benefitsData.eyebrow}
            </span>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter leading-[0.95] mt-4">
              {benefitsData.title}
            </h2>
            <p className="text-base lg:text-lg text-background/70 leading-relaxed mt-6 max-w-md">
              {benefitsData.description}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-background/15 rounded-2xl overflow-hidden">
            {benefitsData.items.map((it, i) => {
              const Icon = iconMap[it.icon] ?? Sparkles;
              return (
                <div key={i} className="bg-foreground p-7 lg:p-8 flex flex-col gap-4">
                  <div className="w-11 h-11 rounded-full bg-primary/20 text-primary flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black mb-2">{it.title}</h3>
                    <p className="text-sm text-background/65 leading-relaxed">
                      {it.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
