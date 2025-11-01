import React, { useState } from "react";
import Navbar from "./components/Navbar";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import { mockAssignments, users } from "./data/mockData";

export default function App() {
  const [assignments, setAssignments] = useState(mockAssignments);
  const [currentUser, setCurrentUser] = useState(users[0]); // default = student

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
        users={users}
      />
      <main className="flex-1">
        {currentUser.role === "student" ? (
          <StudentDashboard
            assignments={assignments}
            setAssignments={setAssignments}
            currentUser={currentUser}
          />
        ) : (
          <AdminDashboard
            assignments={assignments}
            setAssignments={setAssignments}
          />
        )}
      </main>
    </div>
  );
}
