import React from "react";

export default function Home() {
  return (
    <div className="p-8 bg-white rounded-lg shadow-md border border-blue-100">
      <h1 className="text-3xl font-bold text-blue-800 mb-4">🏥 Welcome to the Clinic Management System</h1>
      <p className="text-gray-700 mb-6">
        This system helps manage patients, laboratory diagnostics, and consultation scheduling efficiently.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Patient Management */}
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-md hover:shadow">
          <h2 className="text-xl font-semibold text-blue-700 mb-2">👤 Patient Management</h2>
          <p className="text-sm text-gray-600">Register, update, and manage patient records with ease.</p>
        </div>

        {/* Laboratory Diagnostic */}
        <div className="bg-green-50 border border-green-200 p-4 rounded-md hover:shadow">
          <h2 className="text-xl font-semibold text-green-700 mb-2">🧪 Laboratory Diagnostic</h2>
          <p className="text-sm text-gray-600">Record and view diagnostic results for lab tests.</p>
        </div>

        {/* Consultation Scheduling */}
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md hover:shadow">
          <h2 className="text-xl font-semibold text-yellow-700 mb-2">📅 Consultation Scheduling</h2>
          <p className="text-sm text-gray-600">Manage consultation appointments and doctor availability.</p>
        </div>
      </div>
    </div>
  );
}
