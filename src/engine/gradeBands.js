export const GRADE_BANDS = [
  {
    id: 'explorer',
    label: 'Explorer',
    grades: 'Grades 5–6',
    tagline: 'Story-first intuition & everyday analogies',
    icon: 'compass',
    accent: '#34D399',
    novaStyle:
      'Use warm, vivid storytelling, short sentences, and everyday school/playground analogies suitable for a curious 5th–6th grader. Avoid heavy jargon.'
  },
  {
    id: 'voyager',
    label: 'Voyager',
    grades: 'Grades 7–8',
    tagline: 'Clear cause-and-effect & core models',
    icon: 'rocket',
    accent: '#38BDF8',
    novaStyle:
      'Use crisp cause-and-effect explanations, relatable middle-school analogies, and clear conceptual models (grades 7–8).'
  },
  {
    id: 'navigator',
    label: 'Navigator',
    grades: 'Grades 9–10',
    tagline: 'High school mastery & deep conceptual links',
    icon: 'orbit',
    accent: '#A78BFA',
    novaStyle:
      'Coach a bright high-school freshman/sophomore turning a B into an A: emphasize deep conceptual intuition, real mechanisms, and plain-English decoding.'
  },
  {
    id: 'scholar',
    label: 'Scholar',
    grades: 'Grades 11–12',
    tagline: 'Deep analytical synthesis, primary evidence & derivations',
    icon: 'graduation-cap',
    accent: '#FBBF24',
    novaStyle:
      'Speak with advanced seminar depth: highlight trade-offs, edge cases, primary evidence or quantitative scaling laws, and crisp Socratic extensions.'
  }
];

export function getGradeBand(id) {
  return GRADE_BANDS.find((g) => g.id === id) || GRADE_BANDS[2];
}
