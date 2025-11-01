import React from "react";
import AssignmentCard from "../components/AssignmentCard";

export default function StudentDashboard({
  assignments,
  setAssignments,
  currentUser,
}) {
  function handleSubmit(assignmentId, studentId) {
    const updated = assignments.map((a) => {
      if (a.id === assignmentId) {
        return {
          ...a,
          submissions: a.submissions.map((s) =>
            s.studentId === studentId ? { ...s, status: "submitted" } : s
          ),
        };
      }
      return a;
    });
    setAssignments(updated);
  }

  const myAssignments = assignments.filter((a) =>
    a.submissions.some((s) => s.studentId === currentUser.id)
  );

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-semibold">My Assignments</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {myAssignments.map((a) => (
          <AssignmentCard
            key={a.id}
            assignment={a}
            onSubmit={handleSubmit}
            studentId={currentUser.id}
          />
        ))}
      </div>
    </div>
  );
}
