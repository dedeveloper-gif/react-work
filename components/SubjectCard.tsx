import Link from "next/link";

type SubjectCardProps = {
  id: string;
  name: string;
  description: string;
};

export default function SubjectCard({
  id,
  name,
  description
}: SubjectCardProps) {

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">

      <h2 className="text-xl font-bold text-blue-900">
        {name}
      </h2>

      <p className="mt-3 text-gray-600">
        {description}
      </p>

      <Link
        href={`/subjects/${id}`}
        className="mt-5 inline-block rounded-lg bg-blue-700 px-4 py-2 text-white"
      >
        View Subject
      </Link>

    </div>
  );
}