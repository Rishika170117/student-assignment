import React, { useState } from "react";
import ProgressBar from "../components/ProgressBar";

export default function AdminDashboard({ assignments, setAssignments }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    driveLink: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleAddAssignment(e) {
    e.preventDefault();
    const newAssignment = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      dueDate: form.dueDate,
      driveLink: form.driveLink,
      submissions: [
        { studentId: 1, status: "not submitted" },
        { studentId: 2, status: "not submitted" },
      ],
    };
    setAssignments([newAssignment, ...assignments]);
    setForm({ title: "", description: "", dueDate: "", driveLink: "" });
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-semibold">Manage Assignments</h2>

      <form
        onSubmit={handleAddAssignment}
        className="bg-white p-4 rounded shadow grid gap-2"
      >
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          className="border p-2 rounded"
        />
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="border p-2 rounded"
        ></textarea>
        <input
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="driveLink"
          value={form.driveLink}
          onChange={handleChange}
          placeholder="Drive Link"
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-green-500 text-white py-1 rounded hover:bg-green-600"
        >
          Add Assignment
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {assignments.map((a) => {
          const total = a.submissions.length;
          const submitted = a.submissions.filter(
            (s) => s.status === "submitted"
          ).length;
          return (
            <div key={a.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">{a.title}</h3>
              <p className="text-sm text-gray-600">{a.description}</p>
              <p className="text-xs mt-1">Due: {a.dueDate}</p>
              <a
                href={a.driveLink}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 text-sm underline"
              >
                Drive Link
              </a>

              <div className="mt-3">
                <ProgressBar total={total} submitted={submitted} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
