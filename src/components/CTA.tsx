'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { ctaData } from '@/data/cta.data';

export default function CTA() {
  const [email, setEmail] = useState('');

  return (
    <section className="px-5 lg:px-10 pb-5 lg:pb-10">
      <div className="bg-primary text-primary-foreground rounded-3xl p-8 lg:p-16 relative overflow-hidden">
        {/* dekoratif tipografi */}
        <div
          aria-hidden
          className="absolute -right-10 -bottom-20 text-[18rem] lg:text-[26rem] font-black leading-none tracking-tighter text-primary-foreground/10 select-none pointer-events-none"
        >
          07:00
        </div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold opacity-80">
              {ctaData.eyebrow}
            </span>
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter leading-[0.95] mt-4 max-w-xl">
              {ctaData.title}
            </h2>
            <p className="text-base lg:text-lg opacity-80 leading-relaxed mt-6 max-w-md">
              {ctaData.description}
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 mt-6">
              {ctaData.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm opacity-90">
                  <Check className="w-4 h-4" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-3 flex flex-col sm:flex-row gap-2 border border-primary-foreground/15"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={ctaData.placeholder}
                className="flex-1 w-full px-5 py-3.5 text-sm rounded-full bg-primary-foreground text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary-foreground/40"
              />
              <button
                type="submit"
                className="px-6 py-3.5 bg-foreground text-background text-sm font-semibold rounded-full hover:opacity-90 active:scale-[0.97] transition whitespace-nowrap"
              >
                {ctaData.button}
              </button>
            </form>
            <p className="text-xs opacity-70 mt-3 text-center sm:text-left">
              {ctaData.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
