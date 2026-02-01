'use client';

import { useState } from 'react';
import QuizQuestion, { Question, PersonalityType } from './components/QuizQuestion';
import Results from './components/Results';

const questions: Question[] = [
  {
    question: "What's your ideal weekend morning?",
    answers: [
      { emoji: '🌅', text: 'Up early for an adventure', personality: 'boldAdventurer' },
      { emoji: '🍰', text: 'Sleeping in, then something sweet for breakfast', personality: 'sweetEnthusiast' },
      { emoji: '🧘', text: 'Quiet meditation or journaling time', personality: 'zenMinimalist' },
      { emoji: '👯', text: 'Brunch with friends', personality: 'socialButterfly' },
    ],
  },
  {
    question: "You're planning a vacation. What matters most?",
    answers: [
      { emoji: '🏔️', text: 'Thrill and new experiences', personality: 'boldAdventurer' },
      { emoji: '🏖️', text: 'Relaxation and indulgence', personality: 'sweetEnthusiast' },
      { emoji: '🛖', text: 'Peace and simplicity', personality: 'zenMinimalist' },
      { emoji: '🎉', text: 'Great company and nightlife', personality: 'socialButterfly' },
    ],
  },
  {
    question: "It's Friday night. You're most likely...",
    answers: [
      { emoji: '🎸', text: 'Trying that new bar or event in town', personality: 'boldAdventurer' },
      { emoji: '🎬', text: 'Cozy movie night with snacks', personality: 'sweetEnthusiast' },
      { emoji: '📚', text: 'Home alone with a good book', personality: 'zenMinimalist' },
      { emoji: '🍕', text: 'Hosting or joining a dinner party', personality: 'socialButterfly' },
    ],
  },
  {
    question: 'How do you handle a stressful day?',
    answers: [
      { emoji: '🏃', text: 'Intense workout or physical activity', personality: 'boldAdventurer' },
      { emoji: '🍫', text: 'Comfort food and self-care treats', personality: 'sweetEnthusiast' },
      { emoji: '🌿', text: 'Quiet walk or breathing exercises', personality: 'zenMinimalist' },
      { emoji: '📞', text: 'Calling a friend to vent', personality: 'socialButterfly' },
    ],
  },
  {
    question: 'Pick a food philosophy:',
    answers: [
      { emoji: '🌶️', text: 'Bold flavors, spicy food, try everything', personality: 'boldAdventurer' },
      { emoji: '🧁', text: "Life's short, eat dessert first", personality: 'sweetEnthusiast' },
      { emoji: '🥗', text: 'Clean, simple, quality ingredients', personality: 'zenMinimalist' },
      { emoji: '🍽️', text: 'Food is best when shared', personality: 'socialButterfly' },
    ],
  },
  {
    question: 'Your ideal workspace is...',
    answers: [
      { emoji: '⚡', text: 'Fast-paced, high-energy environment', personality: 'boldAdventurer' },
      { emoji: '🎨', text: 'Cozy with snacks within reach', personality: 'sweetEnthusiast' },
      { emoji: '🪴', text: 'Minimal, clutter-free, peaceful', personality: 'zenMinimalist' },
      { emoji: '💬', text: 'Open plan with lots of collaboration', personality: 'socialButterfly' },
    ],
  },
];

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityType[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);

  const handleAnswer = (personality: PersonalityType) => {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setQuizStarted(false);
  };

  const startQuiz = () => {
    setQuizStarted(true);
  };

  if (!quizStarted) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="quiz-card text-center">
          <span className="text-6xl mb-4 block">☕</span>
          <h1 className="quiz-heading text-4xl mb-4">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-warm-brown/80 mb-8 text-lg">
            Discover your perfect coffee match based on your lifestyle and preferences.
            Answer 6 quick questions to find out!
          </p>
          <button onClick={startQuiz} className="retake-button">
            Start Quiz
          </button>
        </div>
      </main>
    );
  }

  if (showResults) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <Results answers={answers} onRetake={handleRetake} />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <QuizQuestion
        question={questions[currentQuestion]}
        questionNumber={currentQuestion + 1}
        totalQuestions={questions.length}
        onAnswer={handleAnswer}
      />
    </main>
  );
}
