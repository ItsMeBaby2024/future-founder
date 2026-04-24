"use client";

import { useState } from "react";
import { Locale, UI_TEXT } from "@/data/i18n";
import { getRandomQuestionSet, Question } from "@/data/questions";
import { TraitVector } from "@/data/archetypes";
import { accumulateTraits, emptyTraits } from "@/lib/resolver";

interface QuestionWizardProps {
  locale: Locale;
  onComplete: (traits: TraitVector) => void;
  onToggleLocale: () => void;
}

export default function QuestionWizard({
  locale,
  onComplete,
  onToggleLocale,
}: QuestionWizardProps) {
  const [questions] = useState<Question[]>(() => getRandomQuestionSet());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [traits, setTraits] = useState<TraitVector>(emptyTraits());
  const [isTransitioning, setIsTransitioning] = useState(false);

  const t = UI_TEXT.quiz;
  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  const handleChoice = (modifiers: Partial<TraitVector>) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const newTraits = accumulateTraits(traits, modifiers);
    setTraits(newTraits);

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setIsTransitioning(false);
      } else {
        onComplete(newTraits);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen flex flex-col px-6 py-8 relative">
      {/* Language toggle */}
      <button
        onClick={onToggleLocale}
        className="absolute top-6 right-6 text-xs tracking-[0.15em] text-[var(--cyan)] opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        style={{ fontFamily: "'Courier New', monospace" }}
      >
        {locale === "en" ? "繁中" : "EN"}
      </button>

      {/* Header with progress */}
      <div className="w-full max-w-xl mx-auto mb-12">
        <div className="flex justify-between items-center mb-3">
          <span
            className="text-[10px] tracking-[0.3em] uppercase opacity-40"
            style={{ color: "var(--cyan)" }}
          >
            {t.progress[locale]}
          </span>
          <span
            className="text-[10px] tracking-[0.2em] opacity-40"
            style={{ color: "var(--cyan)" }}
          >
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Question area */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-xl mx-auto w-full">
        <div
          key={question.id}
          className={`w-full transition-all duration-300 ${
            isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
          }`}
        >
          {/* Question label */}
          <div className="mb-6">
            <span
              className="text-[10px] tracking-[0.3em] uppercase opacity-30"
              style={{ color: "var(--cyan)" }}
            >
              {t.questionLabel[locale]} {String(currentIndex + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Question prompt */}
          <h2
            className="text-xl md:text-2xl font-bold leading-relaxed mb-3"
            style={{ color: "var(--foreground)" }}
          >
            {question.prompt[locale]}
          </h2>

          {/* Subtitle */}
          <p className="text-sm opacity-30 mb-10 italic">
            {question.subtitle[locale]}
          </p>

          {/* Choices */}
          <div className="space-y-3">
            {question.choices.map((choice, i) => (
              <button
                key={choice.id}
                onClick={() => handleChoice(choice.traitModifiers)}
                className="choice-btn animate-fade-in-up"
                style={{ animationDelay: `${i * 0.08}s` }}
                disabled={isTransitioning}
              >
                <span className="opacity-30 mr-3" style={{ color: "var(--cyan)" }}>
                  {String.fromCharCode(65 + i)}.
                </span>
                {choice.label[locale]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom decorative */}
      <div className="w-full max-w-xl mx-auto mt-8">
        <div
          className="h-px opacity-10"
          style={{
            background: `linear-gradient(to right, transparent, var(--cyan), transparent)`,
          }}
        />
      </div>
    </div>
  );
}
