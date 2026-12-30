"use client";

import { useState } from "react";
import Quiz from "../../components/Quiz";
import { questions } from "../../data/questions";

export default function QuizPage() {
  const [started, setStarted] = useState(false);
  const [subject, setSubject] = useState("mathematics");

  const subjectQuestions = questions.filter(
    (q) => q.subject === subject
  );

  const subjectName =
    subject === "mathematics" ? "Mathematics" : "Software Development";

  if (!started) {
    return (
      <main className="mx-auto max-w-3xl p-8">
        <h1 className="text-3xl font-bold text-blue-900">
          Interactive Quiz
        </h1>
        <p className="mt-3 text-gray-600">
          Choose a subject and test your knowledge.
        </p>

        <div className="mt-6 space-y-4">
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            aria-label="Select quiz subject"
            className="w-full rounded-lg border p-3 text-gray-900"
          >
            <option value="mathematics">Mathematics</option>
            <option value="software-development">
              Software Development
            </option>
          </select>

          <button
            onClick={() => setStarted(true)}
            className="rounded-lg bg-blue-700 px-5 py-2 text-white"
          >
            Start Quiz ({subjectQuestions.length} questions)
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold text-blue-900">
        {subjectName} Quiz
      </h1>
      <div className="mt-6">
        <Quiz questions={subjectQuestions} subjectName={subjectName} />
      </div>
    </main>
  );
}