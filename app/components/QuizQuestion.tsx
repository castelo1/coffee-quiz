'use client';

export type PersonalityType = 'boldAdventurer' | 'sweetEnthusiast' | 'zenMinimalist' | 'socialButterfly';

export interface Answer {
  emoji: string;
  text: string;
  personality: PersonalityType;
}

export interface Question {
  question: string;
  answers: Answer[];
}

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (personality: PersonalityType) => void;
}

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
}: QuizQuestionProps) {
  const progressCups = Array.from({ length: totalQuestions }, (_, i) => (
    <span key={i} className={`text-2xl ${i < questionNumber ? 'opacity-100' : 'opacity-30'}`}>
      ☕
    </span>
  ));

  return (
    <div className="quiz-card">
      <div className="flex justify-center gap-1 mb-6">
        {progressCups}
      </div>

      <p className="text-sm text-warm-brown/70 mb-2 text-center">
        Question {questionNumber} of {totalQuestions}
      </p>

      <h2 className="quiz-heading text-2xl mb-8 text-center">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.answers.map((answer, index) => (
          <button
            key={index}
            onClick={() => onAnswer(answer.personality)}
            className="answer-button"
          >
            <span className="text-2xl mr-3">{answer.emoji}</span>
            <span>{answer.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
