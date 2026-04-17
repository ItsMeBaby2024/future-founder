"use client";

import { useState } from "react";
import LandingHero from "@/components/LandingHero";
import QuestionWizard from "@/components/QuestionWizard";
import ResultPanel from "@/components/ResultPanel";
import { Locale } from "@/data/i18n";
import { TraitVector } from "@/data/archetypes";
import { resolveArchetype } from "@/lib/resolver";

type Phase = "landing" | "quiz" | "result";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [phase, setPhase] = useState<Phase>("landing");
  const [traits, setTraits] = useState<TraitVector | null>(null);

  const toggleLocale = () => setLocale((prev) => (prev === "en" ? "zh" : "en"));

  const handleQuizComplete = (finalTraits: TraitVector) => {
    setTraits(finalTraits);
    setPhase("result");
  };

  const handleRetake = () => {
    setTraits(null);
    setPhase("landing");
  };

  if (phase === "landing") {
    return (
      <LandingHero
        locale={locale}
        onStart={() => setPhase("quiz")}
        onToggleLocale={toggleLocale}
      />
    );
  }

  if (phase === "quiz") {
    return (
      <QuestionWizard
        locale={locale}
        onComplete={handleQuizComplete}
        onToggleLocale={toggleLocale}
      />
    );
  }

  if (phase === "result" && traits) {
    const { primary, secondary } = resolveArchetype(traits);
    return (
      <ResultPanel
        locale={locale}
        primary={primary}
        secondary={secondary}
        traits={traits}
        onRetake={handleRetake}
        onToggleLocale={toggleLocale}
      />
    );
  }

  return null;
}
