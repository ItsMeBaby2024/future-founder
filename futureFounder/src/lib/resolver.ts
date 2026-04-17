import { TraitVector, ARCHETYPES, Archetype } from "@/data/archetypes";

export function resolveArchetype(traits: TraitVector): {
  primary: Archetype;
  secondary: Archetype;
  scores: { archetype: Archetype; score: number }[];
} {
  const scores = ARCHETYPES.map((arch) => {
    const score = cosineSimilarity(traits, arch.traitVector);
    return { archetype: arch, score };
  }).sort((a, b) => b.score - a.score);

  return {
    primary: scores[0].archetype,
    secondary: scores[1].archetype,
    scores,
  };
}

function cosineSimilarity(a: TraitVector, b: TraitVector): number {
  const keys: (keyof TraitVector)[] = [
    "audacity",
    "systems",
    "mysticism",
    "chaos",
    "charisma",
    "focus",
  ];

  let dotProduct = 0;
  let magA = 0;
  let magB = 0;

  for (const key of keys) {
    dotProduct += a[key] * b[key];
    magA += a[key] * a[key];
    magB += b[key] * b[key];
  }

  const magnitude = Math.sqrt(magA) * Math.sqrt(magB);
  if (magnitude === 0) return 0;
  return dotProduct / magnitude;
}

export function accumulateTraits(
  current: TraitVector,
  modifiers: Partial<TraitVector>
): TraitVector {
  return {
    audacity: current.audacity + (modifiers.audacity ?? 0),
    systems: current.systems + (modifiers.systems ?? 0),
    mysticism: current.mysticism + (modifiers.mysticism ?? 0),
    chaos: current.chaos + (modifiers.chaos ?? 0),
    charisma: current.charisma + (modifiers.charisma ?? 0),
    focus: current.focus + (modifiers.focus ?? 0),
  };
}

export function emptyTraits(): TraitVector {
  return { audacity: 0, systems: 0, mysticism: 0, chaos: 0, charisma: 0, focus: 0 };
}
