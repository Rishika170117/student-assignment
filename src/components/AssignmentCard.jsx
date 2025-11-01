import React, { useState } from "react";

export default function AssignmentCard({ assignment, onSubmit, studentId }) {
  const [confirm, setConfirm] = useState(false);

  const submission = assignment.submissions.find(
    (s) => s.studentId === studentId
  );

  return (
    <div className="bg-white p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="text-lg font-semibold">{assignment.title}</h2>
      <p className="text-gray-600 text-sm">{assignment.description}</p>
      <p className="text-xs mt-1">Due: {assignment.dueDate}</p>
      <a
        href={assignment.driveLink}
        target="_blank"
        rel="noreferrer"
        className="text-blue-600 text-sm underline"
      >
        Drive Link
      </a>

      <div className="mt-3 flex justify-between items-center">
        <span
          className={`text-sm font-medium ${
            submission.status === "submitted"
              ? "text-green-600"
              : "text-yellow-600"
          }`}
        >
          {submission.status}
        </span>

        {submission.status === "not submitted" && (
          <button
            onClick={() =>
              confirm
                ? onSubmit(assignment.id, studentId)
                : setConfirm(true)
            }
            className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
          >
            {confirm ? "Yes, confirm" : "I’ve submitted"}
          </button>
        )}
      </div>
    </div>
  );
}
