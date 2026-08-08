"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getStudentById } from "../../../lib/api";

export default function StudentDetailsPage() {
  const { id } = useParams();
  const router = useRouter();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStudent();
  }, [id]);

  async function fetchStudent() {
    try {
      setLoading(true);
      const result = await getStudentById(id);
      setStudent(result.data);
    } catch (err) {
      setError("Student not found.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p style={{ padding: "2rem" }}>Loading...</p>;
  if (error) return <p style={{ padding: "2rem", color: "red" }}>{error}</p>;

  if (loading) return <p className="p-8 text-gray-500">Loading...</p>;
  if (error) return <p className="p-8 text-red-500">{error}</p>;

  return (
    <div className="p-8 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Student Details</h1>

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
        <div className="space-y-3">
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-sm font-medium text-gray-500">
              Student ID
            </span>
            <span className="text-gray-900">{student.studentId}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-sm font-medium text-gray-500">Name</span>
            <span className="text-gray-900">{student.name}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-sm font-medium text-gray-500">Email</span>
            <span className="text-gray-900">{student.email}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-sm font-medium text-gray-500">Phone</span>
            <span className="text-gray-900">{student.phone}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-sm font-medium text-gray-500">Address</span>
            <span className="text-gray-900">{student.address || "N/A"}</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 pb-2">
            <span className="text-sm font-medium text-gray-500">Course</span>
            <span className="text-gray-900">{student.course}</span>
          </div>
          <div className="flex justify-between pb-2">
            <span className="text-sm font-medium text-gray-500">Semester</span>
            <span className="text-gray-900">{student.semester}</span>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Link
            href={`/students/${student._id}/edit`}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Edit
          </Link>
          <Link
            href="/students"
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
          >
            Back to List
          </Link>
        </div>
      </div>
    </div>
  );
}
