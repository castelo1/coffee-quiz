'use client';

import { PersonalityType } from './QuizQuestion';

interface PersonalityInfo {
  name: string;
  coffee: string;
  tagline: string;
  emoji: string;
}

const personalityData: Record<PersonalityType, PersonalityInfo> = {
  boldAdventurer: {
    name: 'Bold Adventurer',
    coffee: 'Double Espresso',
    tagline: 'You live for intensity',
    emoji: '⚡',
  },
  sweetEnthusiast: {
    name: 'Sweet Enthusiast',
    coffee: 'Caramel Latte',
    tagline: "Life's too short for bitter",
    emoji: '🍰',
  },
  zenMinimalist: {
    name: 'Zen Minimalist',
    coffee: 'Black Coffee, Single Origin',
    tagline: 'Simple. Clean. Perfect.',
    emoji: '🧘',
  },
  socialButterfly: {
    name: 'Social Butterfly',
    coffee: 'Cappuccino',
    tagline: 'Coffee is better with company',
    emoji: '👯',
  },
};

interface ResultsProps {
  answers: PersonalityType[];
  onRetake: () => void;
}

export default function Results({ answers, onRetake }: ResultsProps) {
  const counts: Record<PersonalityType, number> = {
    boldAdventurer: 0,
    sweetEnthusiast: 0,
    zenMinimalist: 0,
    socialButterfly: 0,
  };

  answers.forEach((answer) => {
    counts[answer]++;
  });

  const totalQuestions = answers.length;

  const results = Object.entries(counts)
    .map(([personality, count]) => ({
      personality: personality as PersonalityType,
      count,
      percentage: Math.round((count / totalQuestions) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage);

  const topResult = results[0];

  return (
    <div className="quiz-card">
      <h2 className="quiz-heading text-3xl mb-2 text-center">
        Your Coffee Personality
      </h2>

      <p className="text-warm-brown/70 text-center mb-8">
        Based on your answers, here&apos;s your coffee personality breakdown:
      </p>

      <div className="mb-8 p-6 bg-warm-accent/20 rounded-2xl">
        <div className="text-center">
          <span className="text-5xl mb-3 block">{personalityData[topResult.personality].emoji}</span>
          <h3 className="quiz-heading text-2xl mb-1">
            {personalityData[topResult.personality].name}
          </h3>
          <p className="text-warm-accent font-medium text-lg mb-2">
            {personalityData[topResult.personality].coffee}
          </p>
          <p className="text-warm-brown/80 italic">
            &quot;{personalityData[topResult.personality].tagline}&quot;
          </p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        {results.map(({ personality, percentage }) => (
          <div key={personality} className="result-item">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-xl">{personalityData[personality].emoji}</span>
                <span className="font-medium text-warm-brown">
                  {personalityData[personality].name}
                </span>
              </div>
              <span className="font-bold text-warm-accent">{percentage}%</span>
            </div>
            <div className="w-full bg-warm-brown/10 rounded-full h-3">
              <div
                className="bg-warm-accent h-3 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="text-sm text-warm-brown/70 mt-1">
              {personalityData[personality].coffee} - &quot;{personalityData[personality].tagline}&quot;
            </p>
          </div>
        ))}
      </div>

      <button onClick={onRetake} className="retake-button">
        ☕ Retake Quiz
      </button>
    </div>
  );
}
