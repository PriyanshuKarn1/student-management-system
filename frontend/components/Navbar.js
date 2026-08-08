import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-gray-800 text-white shadow-md">
      <Link
        href="/"
        className="text-xl font-bold text-white hover:text-blue-400 transition"
      >
        Student Management System
      </Link>

      <div className="flex gap-6">
        <Link href="/" className="text-white hover:text-blue-400 transition">
          Dashboard
        </Link>
        <Link
          href="/students"
          className="text-white hover:text-blue-400 transition"
        >
          Students
        </Link>
        <Link
          href="/students/add"
          className="text-white hover:text-blue-400 transition"
        >
          Add Student
        </Link>
      </div>
    </nav>
  );
}
