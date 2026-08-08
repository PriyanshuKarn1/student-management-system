"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getStudents } from "../lib/api";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  async function fetchStudents() {
    try {
      const result = await getStudents();
      setStudents(result.data);
    } catch (err) {
      setError("Failed to load dashboard data. Is your backend running?");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p className="p-8 text-gray-500">Loading dashboard...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  // Count students per course
  const courseCounts = students.reduce((acc, student) => {
    acc[student.course] = (acc[student.course] || 0) + 1;
    return acc;
  }, {});

  // Get 5 most recently added students
  const recentStudents = [...students]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <Link
          href="/students/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Student
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <p className="text-sm text-gray-500 mb-1">Total Students</p>
          <p className="text-3xl font-bold text-gray-900">{students.length}</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <p className="text-sm text-gray-500 mb-1">Courses Offered</p>
          <p className="text-3xl font-bold text-gray-900">
            {Object.keys(courseCounts).length}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <p className="text-sm text-gray-500 mb-1">Avg. Semester</p>
          <p className="text-3xl font-bold text-gray-900">
            {students.length > 0
              ? (
                  students.reduce((sum, s) => sum + s.semester, 0) /
                  students.length
                ).toFixed(1)
              : "0"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Students per Course */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Students per Course
          </h2>
          {Object.keys(courseCounts).length === 0 ? (
            <p className="text-gray-500 text-sm">No data yet.</p>
          ) : (
            <div className="space-y-2">
              {Object.entries(courseCounts).map(([course, count]) => (
                <div key={course} className="flex justify-between text-sm">
                  <span className="text-gray-700">{course}</span>
                  <span className="font-medium text-gray-900">{count}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Students */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Recently Added
          </h2>
          {recentStudents.length === 0 ? (
            <p className="text-gray-500 text-sm">No students yet.</p>
          ) : (
            <div className="space-y-3">
              {recentStudents.map((student) => (
                <Link
                  key={student._id}
                  href={`/students/${student._id}`}
                  className="flex justify-between text-sm hover:bg-gray-50 rounded px-2 py-1 -mx-2 transition"
                >
                  <span className="text-gray-700">{student.name}</span>
                  <span className="text-gray-400">{student.studentId}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
