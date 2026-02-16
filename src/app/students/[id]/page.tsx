import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { students, documents, academicRecords, enrollments } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const studentId = parseInt(id);

  // Fetch student data
  const student = await db.select().from(students).where(eq(students.id, studentId)).limit(1);
  
  if (student.length === 0) {
    notFound();
  }

  const studentData = student[0];

  // Fetch related data
  const studentDocuments = await db.select().from(documents).where(eq(documents.studentId, studentId));
  const studentRecords = await db.select().from(academicRecords).where(eq(academicRecords.studentId, studentId));
  const studentEnrollments = await db.select().from(enrollments).where(eq(enrollments.studentId, studentId));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/students" className="text-blue-600 hover:text-blue-800 text-sm mb-2 inline-block">
            ← Back to Students
          </Link>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {studentData.firstName} {studentData.lastName}
              </h1>
              <p className="mt-2 text-gray-600">{studentData.email}</p>
            </div>
            <Link
              href={`/students/${studentId}/edit`}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Edit Student
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Student Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd className="mt-1">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      studentData.status === "active" 
                        ? "bg-green-100 text-green-800" 
                        : studentData.status === "graduated"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}>
                      {studentData.status}
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Phone</dt>
                  <dd className="mt-1 text-sm text-gray-900">{studentData.phone || "Not provided"}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Date of Birth</dt>
                  <dd className="mt-1 text-sm text-gray-900">{studentData.dateOfBirth || "Not provided"}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Address</dt>
                  <dd className="mt-1 text-sm text-gray-900">{studentData.address || "Not provided"}</dd>
                </div>
              </dl>
            </div>

            {/* Academic Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Academic Information</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Academic Level</dt>
                  <dd className="mt-1 text-sm text-gray-900">{studentData.academicLevel || "Not specified"}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">GPA</dt>
                  <dd className="mt-1 text-sm text-gray-900">{studentData.gpa || "N/A"}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Enrollment Date</dt>
                  <dd className="mt-1 text-sm text-gray-900">
                    {studentData.enrollmentDate ? new Date(studentData.enrollmentDate).toLocaleDateString() : "N/A"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column - Documents and Records */}
          <div className="lg:col-span-2 space-y-6">
            {/* Documents */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Documents</h2>
                <Link
                  href={`/documents/new?studentId=${studentId}`}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  + Add Document
                </Link>
              </div>
              {studentDocuments.length === 0 ? (
                <p className="text-gray-500 text-sm">No documents uploaded yet.</p>
              ) : (
                <div className="space-y-2">
                  {studentDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                      <div className="flex items-center">
                        <svg className="w-8 h-8 text-blue-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                          <p className="text-xs text-gray-500">{doc.category} • {doc.fileType}</p>
                        </div>
                      </div>
                      <Link href={`/documents/${doc.id}`} className="text-sm text-blue-600 hover:text-blue-800">
                        View
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Academic Records */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Academic Records</h2>
                <Link
                  href={`/students/${studentId}/records/new`}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  + Add Record
                </Link>
              </div>
              {studentRecords.length === 0 ? (
                <p className="text-gray-500 text-sm">No academic records yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                      <tr>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Semester</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                        <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {studentRecords.map((record) => (
                        <tr key={record.id}>
                          <td className="px-3 py-2 text-sm text-gray-900">{record.courseName}</td>
                          <td className="px-3 py-2 text-sm text-gray-500">{record.semester} {record.year}</td>
                          <td className="px-3 py-2 text-sm text-gray-900">{record.grade || "N/A"}</td>
                          <td className="px-3 py-2 text-sm text-gray-500">{record.credits || "N/A"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Enrollments */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Enrollments</h2>
              {studentEnrollments.length === 0 ? (
                <p className="text-gray-500 text-sm">No enrollment records yet.</p>
              ) : (
                <div className="space-y-3">
                  {studentEnrollments.map((enrollment) => (
                    <div key={enrollment.id} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-gray-900">{enrollment.programName}</p>
                          <p className="text-sm text-gray-500">
                            {enrollment.startDate ? new Date(enrollment.startDate).toLocaleDateString() : "N/A"}
                            {enrollment.endDate && ` - ${new Date(enrollment.endDate).toLocaleDateString()}`}
                          </p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          enrollment.enrollmentStatus === "enrolled"
                            ? "bg-green-100 text-green-800"
                            : enrollment.enrollmentStatus === "completed"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}>
                          {enrollment.enrollmentStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
