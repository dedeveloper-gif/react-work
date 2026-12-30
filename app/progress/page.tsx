"use client";

import { useEffect, useState } from "react";
import {
  getQuizResults,
  clearQuizResults,
  getSubjectStats,
  type QuizResult,
} from "../../utils/progress";

export default function ProgressPage() {
  const [results, setResults] = useState<QuizResult[]>([]);

useEffect(() => {
  const load = () => {
    setResults(getQuizResults());
  };
  load();
}, []);

  const totalQuizzes = results.length;
  const average =
    totalQuizzes > 0
      ? Math.round(
          results.reduce((sum, r) => sum + r.percentage, 0) / totalQuizzes
        )
      : 0;

  const mathStats = getSubjectStats("mathematics");
  const sdStats = getSubjectStats("software-development");

  function handleClear() {
    clearQuizResults();
    setResults([]);
  }

  return (
    <main className="mx-auto max-w-4xl p-8">
      <h1 className="text-3xl font-bold text-blue-900">My Progress</h1>
      <p className="mt-3 text-gray-600">
        Track your quiz results and see how you improve.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Quizzes Taken</p>
          <p className="mt-2 text-3xl font-bold text-blue-900">
            {totalQuizzes}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Average Score</p>
          <p className="mt-2 text-3xl font-bold text-blue-900">
            {average}%
          </p>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Subjects Practised</p>
          <p className="mt-2 text-3xl font-bold text-blue-900">
            {(mathStats.attempts > 0 ? 1 : 0) + (sdStats.attempts > 0 ? 1 : 0)}
          </p>
        </div>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-blue-900">
        Progress by Subject
      </h2>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-blue-800">Mathematics</h3>
          <p className="mt-2 text-gray-700">
            Attempts: {mathStats.attempts}
          </p>
          <p className="text-gray-700">Average: {mathStats.average}%</p>
          <p className="text-gray-700">Best: {mathStats.best}%</p>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-blue-800">
            Software Development
          </h3>
          <p className="mt-2 text-gray-700">
            Attempts: {sdStats.attempts}
          </p>
          <p className="text-gray-700">Average: {sdStats.average}%</p>
          <p className="text-gray-700">Best: {sdStats.best}%</p>
        </div>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-blue-900">Recent Attempts</h2>

      {results.length === 0 ? (
        <p className="mt-4 rounded-lg bg-yellow-50 p-4 text-gray-800">
          No quiz attempts yet. Go to the Quiz page and complete one.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {[...results].reverse().map((r, index) => (
            <li
              key={`${r.date}-${index}`}
              className="rounded-xl border bg-white p-4 shadow-sm"
            >
              <p className="font-semibold text-gray-900">{r.subjectName}</p>
              <p className="text-sm text-gray-600">
                {r.score}/{r.total} ({r.percentage}%) —{" "}
                {new Date(r.date).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}

      {results.length > 0 && (
        <button
          onClick={handleClear}
          className="mt-6 rounded-lg border border-red-500 px-4 py-2 text-red-600"
        >
          Clear Progress
        </button>
      )}
    </main>
  );
}