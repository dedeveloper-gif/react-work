import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-900 p-4 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4">

        <h2 className="mr-auto text-xl font-bold">
          Smart School
        </h2>

        <Link href="/">Home</Link>

        <Link href="/subjects">Subjects</Link>

        <Link href="/practice">Practice</Link>

        <Link href="/quiz" className="hover:text-blue-600">
          Quiz
        </Link>

        <Link href="/dashboard">Dashboard</Link>

        <Link href="/login">Login</Link>
        <Link href="/progress" className="hover:text-blue-600">
  Progress
</Link>

      </div>
    </nav>
  );
}