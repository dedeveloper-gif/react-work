"use client";

import { useState } from "react";
import QuestionCard from "../../components/QuestionCard";
import { questions } from "../../data/questions";

export default function PracticePage() {
  const [search, setSearch] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("all");

  const filteredQuestions = questions.filter((question) => {
    const matchesSearch = question.question
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesSubject =
      selectedSubject === "all" ||
      question.subject === selectedSubject;

    return matchesSearch && matchesSubject;
  });

  return (
    <main className="mx-auto max-w-6xl p-6">

      <h1 className="text-3xl font-bold text-blue-900">
        National Examination Practice
      </h1>

      <p className="mt-3 text-gray-600">
        Search and filter examination practice questions.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search questions..."
          aria-label="Search practice questions"
          className="rounded-lg border p-3 text-gray-900"
        />

        <select
          value={selectedSubject}
          onChange={(event) => setSelectedSubject(event.target.value)}
          aria-label="Filter questions by subject"
          className="rounded-lg border p-3 text-gray-900"
        >
          <option value="all">All Subjects</option>
          <option value="mathematics">Mathematics</option>
          <option value="software-development">
            Software Development
          </option>
        </select>

      </div>

      <p className="mt-5 text-gray-700">
        Questions found: {filteredQuestions.length}
      </p>

      <div className="mt-6 grid gap-6">
        {filteredQuestions.length > 0 ? (
          filteredQuestions.map((question) => (
            <QuestionCard
              key={question.id}
              question={question}
            />
          ))
        ) : (
          <p className="rounded-lg bg-yellow-50 p-4 text-gray-800">
            No questions match your search.
          </p>
        )}
      </div>

    </main>
  );
}
