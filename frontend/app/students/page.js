"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStudents, deleteStudent } from "../../lib/api";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchStudents(search, currentPage);
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [search, currentPage]);

  // Reset to page 1 whenever the search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  async function fetchStudents(searchTerm, page) {
    try {
      setLoading(true);
      const result = await getStudents(searchTerm, page);
      setStudents(result.data);
      setTotalPages(result.totalPages);
    } catch (err) {
      setError("Failed to load students. Is your backend running?");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?",
    );
    if (!confirmed) return;

    try {
      await deleteStudent(id);
      setStudents(students.filter((s) => s._id !== id));
    } catch (err) {
      alert("Failed to delete student.");
    }
  }

  if (loading) return <p style={{ padding: "2rem" }}>Loading students...</p>;
  if (error) return <p style={{ padding: "2rem", color: "red" }}>{error}</p>;

  if (loading) return <p className="p-8 text-gray-500">Loading students...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">All Students</h1>
        <Link
          href="/students/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Student
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search by name, ID, or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 w-full max-w-sm mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {students.length === 0 ? (
        <p className="text-gray-500">
          No students found. Add one to get started.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm uppercase">
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Semester</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr
                  key={student._id}
                  className="border-t border-gray-200 hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">{student.studentId}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {student.name}
                  </td>
                  <td className="px-4 py-3">{student.course}</td>
                  <td className="px-4 py-3">{student.semester}</td>
                  <td className="px-4 py-3 space-x-3">
                    <Link
                      href={`/students/${student._id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                    <Link
                      href={`/students/${student._id}/edit`}
                      className="text-green-600 hover:underline"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(student._id)}
                      className="text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Previous
          </button>

          <span className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
