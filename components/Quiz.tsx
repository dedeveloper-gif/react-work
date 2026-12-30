"use client";

import { useState } from "react";
import type { PracticeQuestion } from "../data/questions";
import { saveQuizResult } from "../utils/progress";
type QuizProps = {
  questions: PracticeQuestion[];
  subjectName: string;
};

export default function Quiz({ questions, subjectName }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  function handleSelect(option: string) {
    if (selectedAnswer !== null) return; // prevent changing after answering
    setSelectedAnswer(option);
    if (option === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  }

  function handleNext() {
  if (currentIndex + 1 < questions.length) {
    setCurrentIndex(currentIndex + 1);
    setSelectedAnswer(null);
  } else {
    const percentage = Math.round((score / questions.length) * 100);
    saveQuizResult({
      subject: subjectName.toLowerCase().replace(/\s+/g, "-"),
      subjectName,
      score,
      total: questions.length,
      percentage,
      date: new Date().toISOString(),
    });
    setFinished(true);
  }
}

  if (finished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="rounded-xl border bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-blue-900">
          Quiz Complete — {subjectName}
        </h2>
        <p className="mt-4 text-lg text-gray-800">
          You scored <strong>{score}</strong> out of{" "}
          <strong>{questions.length}</strong> ({percentage}%)
        </p>
        <button
          onClick={() => {
            setCurrentIndex(0);
            setSelectedAnswer(null);
            setScore(0);
            setFinished(false);
          }}
          className="mt-6 rounded-lg bg-blue-700 px-4 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <p className="text-sm text-gray-500">
        Question {currentIndex + 1} of {questions.length}
      </p>

      <h2 className="mt-2 text-lg font-semibold text-gray-900">
        {currentQuestion.question}
      </h2>

      <ul className="mt-4 space-y-2">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedAnswer === option;
          const isCorrect = option === currentQuestion.correctAnswer;
          const showResult = selectedAnswer !== null;

          let classes = "rounded border p-3 cursor-pointer";
          if (showResult && isCorrect) {
            classes += " bg-green-100 border-green-500";
          } else if (showResult && isSelected && !isCorrect) {
            classes += " bg-red-100 border-red-500";
          } else if (isSelected) {
            classes += " bg-blue-50 border-blue-500";
          } else {
            classes += " hover:bg-gray-50";
          }

          return (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              className={classes}
            >
              {option}
            </li>
          );
        })}
      </ul>

      {selectedAnswer !== null && (
        <p className="mt-4 text-sm text-gray-700">
          {selectedAnswer === currentQuestion.correctAnswer
            ? "✅ Correct!"
            : `❌ Incorrect. The correct answer is: ${currentQuestion.correctAnswer}`}
        </p>
      )}

      <button
        onClick={handleNext}
        disabled={selectedAnswer === null}
        className="mt-6 rounded-lg bg-blue-700 px-4 py-2 text-white disabled:bg-gray-300"
      >
        {currentIndex + 1 < questions.length ? "Next Question" : "Finish Quiz"}
      </button>
    </div>
  );
}