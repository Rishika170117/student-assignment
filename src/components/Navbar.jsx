import React from "react";

export default function Navbar({ currentUser, setCurrentUser, users }) {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">🎓 Assignment Dashboard</h1>
      <div className="flex gap-2 items-center">
        <select
          className="border rounded px-2 py-1"
          value={currentUser.id}
          onChange={(e) =>
            setCurrentUser(users.find((u) => u.id === parseInt(e.target.value)))
          }
        >
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name} ({u.role})
            </option>
          ))}
        </select>
      </div>
    </nav>
  );
}
