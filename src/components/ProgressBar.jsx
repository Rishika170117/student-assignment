import React from "react";

export default function ProgressBar({ total, submitted }) {
  const percent = Math.round((submitted / total) * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between text-sm mb-1">
        <span>Progress</span>
        <span>{percent}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded h-2">
        <div
          className="bg-green-500 h-2 rounded"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </div>
  );
}
