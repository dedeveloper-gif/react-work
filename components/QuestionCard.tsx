import type { PracticeQuestion } from "../data/questions";

type QuestionCardProps = {
  question: PracticeQuestion;
};

export default function QuestionCard({
  question
}: QuestionCardProps) {
  return (
    <article className="rounded-xl border bg-white p-6 shadow-sm">

      <div className="mb-3 flex flex-wrap gap-2">
        <span className="rounded bg-blue-100 px-3 py-1 text-sm text-blue-800">
          {question.subject}
        </span>

        <span className="rounded bg-gray-100 px-3 py-1 text-sm text-gray-800">
          {question.difficulty}
        </span>
      </div>

      <h2 className="text-lg font-semibold text-gray-900">
        {question.question}
      </h2>

      <ul className="mt-4 space-y-2">
        {question.options.map((option) => (
          <li
            key={option}
            className="rounded border p-3 text-gray-700"
          >
            {option}
          </li>
        ))}
      </ul>

    </article>
  );
}