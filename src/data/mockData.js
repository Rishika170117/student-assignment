export const mockAssignments = [
  {
    id: 1,
    title: "React Basics",
    description: "Create a simple to-do app using React.",
    dueDate: "2025-11-05",
    driveLink: "https://drive.google.com/",
    submissions: [
      { studentId: 1, status: "not submitted" },
      { studentId: 2, status: "submitted" },
    ],
  },
  {
    id: 2,
    title: "Responsive Design",
    description: "Make a responsive page using Tailwind.",
    dueDate: "2025-11-10",
    driveLink: "https://drive.google.com/",
    submissions: [
      { studentId: 1, status: "not submitted" },
      { studentId: 2, status: "not submitted" },
    ],
  },
];

export const users = [
  { id: 1, name: "Rishika", role: "student" },
  { id: 2, name: "Aman", role: "student" },
  { id: 3, name: "Prof. Sharma", role: "admin" },
];
