import { Suspense } from "react";
import { notFound } from "next/navigation";
import { subjects } from "../../../data/subjects";

type SubjectPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function SubjectContent({ params }: SubjectPageProps) {

  const { id } = await params;

  const subject = subjects.find(
    (item) => item.id === id
  );

  if (!subject) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl p-8">

      <h1 className="text-3xl font-bold text-blue-900">
        {subject.name}
      </h1>

      <p className="mt-4 text-gray-600">
        {subject.description}
      </p>

      <h2 className="mt-8 text-2xl font-bold">
        Learning Topics
      </h2>

      <div className="mt-6 space-y-5">

        {subject.topics.map((topic) => (

          <div
            key={topic.id}
            className="rounded-xl border bg-white p-6 shadow-sm"
          >

            <h3 className="text-xl font-semibold text-blue-800">
              {topic.title}
            </h3>

            <p className="mt-3 text-gray-700">
              {topic.content}
            </p>

          </div>

        ))}

      </div>

    </main>
  );
}
export default function SubjectPage({ params }: SubjectPageProps) {
  return (
    <Suspense fallback={<p className="p-8">Loading subject...</p>}>
      <SubjectContent params={params} />
    </Suspense>
  );
}