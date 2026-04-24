"use client";

import { useState } from "react";
import Image from "next/image";
import { Locale, UI_TEXT } from "@/data/i18n";
import { Archetype, TraitVector, ARCHETYPES } from "@/data/archetypes";

interface ResultPanelProps {
  locale: Locale;
  primary: Archetype;
  secondary: Archetype;
  traits: TraitVector;
  onRetake: () => void;
  onToggleLocale: () => void;
}

const TRAIT_KEYS: (keyof TraitVector)[] = [
  "audacity",
  "systems",
  "mysticism",
  "chaos",
  "charisma",
  "focus",
];

export default function ResultPanel({
  locale,
  primary,
  secondary,
  traits,
  onRetake,
  onToggleLocale,
}: ResultPanelProps) {
  const [showCodex, setShowCodex] = useState(false);
  const t = UI_TEXT.result;
  const traitLabels = UI_TEXT.traits;
  const maxTrait = Math.max(...TRAIT_KEYS.map((k) => traits[k]), 1);

  if (showCodex) {
    return (
      <ArchetypeCodex
        locale={locale}
        onBack={() => setShowCodex(false)}
        onToggleLocale={onToggleLocale}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-6 py-12 relative">
      {/* Language toggle */}
      <button
        onClick={onToggleLocale}
        className="absolute top-6 right-6 text-xs tracking-[0.15em] text-[var(--cyan)] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        style={{ fontFamily: "'Courier New', monospace" }}
      >
        {locale === "en" ? "繁中" : "EN"}
      </button>

      <div className="w-full max-w-lg mx-auto">
        {/* Header label */}
        <div className="text-center mb-8 animate-fade-in-up">
          <span
            className="text-[10px] tracking-[0.4em] uppercase opacity-40"
            style={{ color: "var(--cyan)" }}
          >
            {t.yourType[locale]}
          </span>
        </div>

        {/* Archetype name & glow */}
        <div
          className="text-center mb-4 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <h1
            className="text-4xl md:text-5xl font-bold tracking-wider neon-text"
            style={{ color: primary.color }}
          >
            {primary.name[locale]}
          </h1>
        </div>

        {/* Codename */}
        <div
          className="text-center mb-2 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-30" style={{ color: "var(--cyan)" }}>
            {t.codename[locale]}
          </span>
        </div>
        <div
          className="text-center mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.35s" }}
        >
          <span className="text-lg tracking-widest opacity-70" style={{ color: primary.color }}>
            {primary.codename[locale]}
          </span>
        </div>

        {/* Hero Image */}
        <div
          className="flex justify-center mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.38s" }}
        >
          <div
            className="relative w-64 h-80 md:w-72 md:h-96 rounded-lg overflow-hidden"
            style={{
              boxShadow: `0 0 30px ${primary.glowColor}, 0 0 60px ${primary.glowColor}`,
              border: `1px solid ${primary.color}40`,
            }}
          >
            <Image
              src={`/hero-${primary.id}.png`}
              alt={primary.name[locale]}
              fill
              className="object-cover"
              priority
            />
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to bottom, transparent 60%, ${primary.color}15 100%)`,
              }}
            />
          </div>
        </div>

        {/* Tagline */}
        <div
          className="text-center mb-2 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <p className="text-sm italic opacity-50">{primary.tagline[locale]}</p>
        </div>

        {/* Synopsis */}
        <div
          className="cyber-border p-6 mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}
        >
          <p className="text-sm leading-relaxed opacity-70">
            {primary.synopsis[locale]}
          </p>
        </div>

        {/* Secondary archetype mention */}
        <div
          className="text-center mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.55s" }}
        >
          <span className="text-[10px] tracking-[0.2em] uppercase opacity-30">
            {locale === "en" ? "SECONDARY INFLUENCE" : "次要影響"}:
          </span>
          <span className="ml-2 text-sm opacity-50" style={{ color: secondary.color }}>
            {secondary.name[locale]}
          </span>
        </div>

        {/* Trait Profile */}
        <div
          className="mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <h3
            className="text-[10px] tracking-[0.3em] uppercase mb-6 opacity-40"
            style={{ color: "var(--cyan)" }}
          >
            {t.traitProfile[locale]}
          </h3>
          <div className="space-y-4">
            {TRAIT_KEYS.map((key, i) => {
              const val = traits[key];
              const pct = (val / maxTrait) * 100;
              return (
                <div key={key}>
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] tracking-[0.15em] uppercase opacity-50">
                      {traitLabels[key][locale]}
                    </span>
                    <span className="text-[10px] opacity-30">{val}</span>
                  </div>
                  <div
                    className="h-1 rounded-full overflow-hidden"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <div
                      className="h-full rounded-full animate-bar-fill"
                      style={{
                        width: `${pct}%`,
                        background: primary.color,
                        boxShadow: `0 0 8px ${primary.glowColor}`,
                        animationDelay: `${0.7 + i * 0.1}s`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Signature Drink */}
        <div
          className="cyber-border p-6 mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.9s" }}
        >
          <h3
            className="text-[10px] tracking-[0.3em] uppercase mb-4 opacity-40"
            style={{ color: "var(--cyan)" }}
          >
            {t.signatureDrink[locale]}
          </h3>
          <h4
            className="text-xl font-bold mb-4 neon-text"
            style={{ color: primary.color }}
          >
            {primary.signatureDrink.name[locale]}
          </h4>

          <div className="mb-4">
            <span
              className="text-[10px] tracking-[0.2em] uppercase opacity-30 block mb-2"
              style={{ color: "var(--cyan)" }}
            >
              {t.ingredients[locale]}
            </span>
            <div className="flex flex-wrap gap-2">
              {primary.signatureDrink.ingredients.map((ing) => (
                <span
                  key={ing}
                  className="text-xs px-3 py-1 rounded-sm"
                  style={{
                    border: `1px solid ${primary.color}40`,
                    color: primary.color,
                    background: `${primary.color}10`,
                  }}
                >
                  {ing}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span
              className="text-[10px] tracking-[0.2em] uppercase opacity-30 block mb-2"
              style={{ color: "var(--cyan)" }}
            >
              {t.flavorNote[locale]}
            </span>
            <p className="text-sm italic opacity-50 leading-relaxed">
              {primary.signatureDrink.flavorNote[locale]}
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div
          className="flex flex-col items-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "1.1s" }}
        >
          <button onClick={onRetake} className="cyber-btn">
            {t.retake[locale]}
          </button>
          <button
            onClick={() => setShowCodex(true)}
            className="text-xs tracking-[0.2em] uppercase opacity-30 hover:opacity-70 transition-opacity cursor-pointer"
            style={{ color: "var(--cyan)" }}
          >
            {t.allTypes[locale]}
          </button>
        </div>
      </div>

      {/* Bottom decorative */}
      <div
        className="mt-12 w-32 h-px opacity-10"
        style={{
          background: `linear-gradient(to right, transparent, ${primary.color}, transparent)`,
        }}
      />
    </div>
  );
}

function ArchetypeCodex({
  locale,
  onBack,
  onToggleLocale,
}: {
  locale: Locale;
  onBack: () => void;
  onToggleLocale: () => void;
}) {
  const t = UI_TEXT.result;

  return (
    <div className="min-h-screen px-6 py-12">
      {/* Language toggle */}
      <button
        onClick={onToggleLocale}
        className="absolute top-6 right-6 text-xs tracking-[0.15em] text-[var(--cyan)] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        style={{ fontFamily: "'Courier New', monospace" }}
      >
        {locale === "en" ? "繁中" : "EN"}
      </button>

      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-2xl font-bold tracking-[0.3em] neon-text mb-4"
            style={{ color: "var(--cyan)" }}
          >
            {locale === "en" ? "FOUNDER CODEX" : "創辦人圖鑑"}
          </h2>
          <div
            className="w-16 h-px mx-auto opacity-20"
            style={{ background: "var(--cyan)" }}
          />
        </div>

        {/* All archetypes */}
        <div className="space-y-8">
          {ARCHETYPES.map((arch, i) => (
            <div
              key={arch.id}
              className="cyber-border p-6 animate-fade-in-up"
              style={{
                animationDelay: `${i * 0.1}s`,
                borderColor: `${arch.color}30`,
                boxShadow: `inset 0 0 20px ${arch.color}08, 0 0 15px ${arch.color}10`,
              }}
            >
              <div className="flex items-start gap-4 mb-3">
                <div
                  className="relative w-16 h-20 rounded-sm overflow-hidden flex-shrink-0"
                  style={{ border: `1px solid ${arch.color}40` }}
                >
                  <Image
                    src={`/hero-${arch.id}.png`}
                    alt={arch.name[locale]}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold" style={{ color: arch.color }}>
                    {arch.name[locale]}
                  </h3>
                  <span className="text-[10px] tracking-[0.2em] uppercase opacity-40">
                    {arch.codename[locale]}
                  </span>
                </div>
              </div>

              <p className="text-xs italic opacity-40 mb-3">{arch.tagline[locale]}</p>
              <p className="text-sm opacity-60 leading-relaxed mb-4">
                {arch.synopsis[locale]}
              </p>

              {/* Drink */}
              <div
                className="p-3 rounded-sm"
                style={{ background: `${arch.color}08`, border: `1px solid ${arch.color}15` }}
              >
                <span className="text-[10px] tracking-[0.2em] uppercase opacity-30 block mb-1">
                  {t.signatureDrink[locale]}
                </span>
                <span className="text-sm font-bold" style={{ color: arch.color }}>
                  {arch.signatureDrink.name[locale]}
                </span>
                <span className="text-xs opacity-40 ml-2">
                  — {arch.signatureDrink.ingredients.join(", ")}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Back */}
        <div className="text-center mt-12">
          <button onClick={onBack} className="cyber-btn">
            {t.backToResult[locale]}
          </button>
        </div>
      </div>
    </div>
  );
}
