'use client';

import Image from 'next/image';
import { aboutData } from '@/data/about.data';

export default function About() {
  return (
    <section id="hakkinda" className="px-5 lg:px-10 pb-5 lg:pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4">
        <div className="lg:col-span-7 bg-card rounded-3xl p-8 lg:p-14 flex flex-col justify-between min-h-[480px]">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary">
              {aboutData.eyebrow}
            </span>
            <h2 className="text-3xl lg:text-5xl font-black tracking-tight leading-[1.05] mt-3 max-w-xl">
              {aboutData.title}
            </h2>
            <div className="space-y-4 mt-6 max-w-xl">
              {aboutData.paragraphs.map((p, i) => (
                <p key={i} className="text-base text-foreground/70 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-black/10">
            {aboutData.stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">
                  {s.label}
                </dt>
                <dd className="text-3xl lg:text-4xl font-black text-foreground mt-2 tracking-tight">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[480px] rounded-3xl overflow-hidden bg-card">
          <Image
            src={aboutData.portrait.image}
            alt={aboutData.portrait.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
