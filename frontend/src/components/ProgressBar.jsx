import React from "react";

export default function ProgressBar({ value = 0 }) {
  return (
    <div className="w-full">
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-3 bg-gradient-to-r from-indigo-500 to-violet-400"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}