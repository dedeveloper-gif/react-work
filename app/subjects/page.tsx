import SubjectCard from "../../components/SubjectCard";
import { subjects } from "../../data/subjects";

export default function SubjectsPage() {
  return (
    <main className="mx-auto max-w-6xl p-8">

      <h1 className="text-3xl font-bold text-blue-900">
        Available Subjects
      </h1>

      <p className="mt-3 text-gray-600">
        Select a subject to explore its learning materials.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">

        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            id={subject.id}
            name={subject.name}
            description={subject.description}
          />
        ))}

      </div>

    </main>
  );
}