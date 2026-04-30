'use client';

import Image from 'next/image';
import { useState } from 'react';
import { heroData } from '@/data/hero.data';

export default function Hero() {
  const [email, setEmail] = useState('');

  return (
    <section className="px-5 lg:px-10 pb-5 lg:pb-10">
      <div className="flex flex-col gap-3 lg:gap-4">
        {/* Üst satır: bento */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4">
          {/* Sol: ana başlık */}
          <div className="bg-card rounded-3xl flex flex-col justify-center p-8 lg:p-14 min-h-[420px] lg:min-h-[560px]">
            <h1 className="text-5xl lg:text-7xl font-black text-foreground leading-[0.95] tracking-tighter">
              {heroData.title}
            </h1>
            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed mt-6 max-w-md">
              {heroData.description}
            </p>
          </div>

          {/* Sağ: stat + görsel */}
          <div className="hidden lg:flex flex-col gap-3 lg:gap-4">
            <div className="bg-card rounded-3xl p-8 lg:p-10 flex-1 flex flex-col justify-end">
              <p className="text-xl lg:text-2xl font-black text-foreground leading-snug mb-4">
                {heroData.stat.title}
              </p>
              <p className="text-sm text-muted-foreground">{heroData.stat.meta}</p>
            </div>
            <div className="relative flex-1 min-h-[260px] rounded-3xl overflow-hidden">
              <Image
                src={heroData.feature.image}
                alt={heroData.feature.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10">
                <p className="text-xl lg:text-2xl font-black text-white leading-snug">
                  {heroData.feature.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Form bandı */}
        <form
          id="abone"
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="bg-card rounded-3xl flex flex-col sm:flex-row items-center gap-3 p-4 lg:p-5"
        >
          <span className="text-sm font-semibold text-foreground whitespace-nowrap shrink-0 pl-2">
            {heroData.form.label}
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={heroData.form.placeholder}
            className="flex-1 w-full px-5 py-3.5 text-sm rounded-full border border-black/10 bg-background/60 focus:border-foreground focus:ring-2 focus:ring-foreground/10 focus:outline-none transition-all placeholder:text-muted-foreground/60"
          />
          <button
            type="submit"
            className="px-7 py-3.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:opacity-90 transition-all duration-200 active:scale-[0.97] whitespace-nowrap shrink-0"
          >
            {heroData.form.button}
          </button>
        </form>
      </div>
    </section>
  );
}
