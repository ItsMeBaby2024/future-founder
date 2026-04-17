"use client";

import { Locale } from "@/data/i18n";
import { UI_TEXT } from "@/data/i18n";
import { ARCHETYPES } from "@/data/archetypes";

interface LandingHeroProps {
  locale: Locale;
  onStart: () => void;
  onToggleLocale: () => void;
}

export default function LandingHero({ locale, onStart, onToggleLocale }: LandingHeroProps) {
  const t = UI_TEXT.landing;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative">
      {/* Language toggle */}
      <button
        onClick={onToggleLocale}
        className="absolute top-6 right-6 text-xs tracking-[0.15em] text-[var(--cyan)] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        style={{ fontFamily: "'Courier New', monospace" }}
      >
        {locale === "en" ? "繁中" : "EN"}
      </button>

      {/* Decorative grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-0 left-1/2 w-px h-full opacity-5"
          style={{ background: "var(--cyan)" }}
        />
        <div
          className="absolute top-1/2 left-0 w-full h-px opacity-5"
          style={{ background: "var(--cyan)" }}
        />
      </div>

      {/* Main content */}
      <div className="text-center animate-fade-in-up relative z-10">
        {/* Glowing dot */}
        <div
          className="w-2 h-2 rounded-full mx-auto mb-8 animate-pulse-glow"
          style={{ background: "var(--cyan)", boxShadow: "0 0 20px var(--cyan)" }}
        />

        {/* Title */}
        <h1
          className="text-5xl md:text-7xl font-bold tracking-[0.3em] mb-4 neon-text"
          style={{ color: "var(--cyan)" }}
        >
          {t.title[locale]}
        </h1>

        {/* Subtitle */}
        <p
          className="text-sm tracking-[0.4em] uppercase mb-12 opacity-50"
          style={{ color: "var(--cyan)" }}
        >
          {t.subtitle[locale]}
        </p>

        {/* Description */}
        <p className="max-w-md mx-auto text-sm leading-relaxed opacity-60 mb-16">
          {t.description[locale]}
        </p>

        {/* Archetype preview grid */}
        <div className="flex justify-center gap-4 mb-16">
          {ARCHETYPES.map((arch, i) => (
            <div
              key={arch.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              <div
                className="w-10 h-10 md:w-12 md:h-12 rounded-sm flex items-center justify-center text-lg font-bold opacity-40 hover:opacity-100 transition-all duration-300"
                style={{
                  border: `1px solid ${arch.color}`,
                  color: arch.color,
                  boxShadow: `0 0 10px ${arch.glowColor}`,
                }}
                title={arch.name[locale]}
              >
                {arch.name[locale][0]}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="cyber-btn animate-fade-in-up"
          style={{ animationDelay: "0.8s" }}
        >
          {t.cta[locale]}
        </button>
      </div>

      {/* Bottom decorative line */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-px opacity-20"
        style={{ background: `linear-gradient(to right, transparent, var(--cyan), transparent)` }}
      />
    </div>
  );
}
