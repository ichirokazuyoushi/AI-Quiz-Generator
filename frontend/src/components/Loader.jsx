import React from "react";

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="h-14 w-14 border-4 border-gray-300 border-t-transparent rounded-full animate-spin"></div>
      <div className="mt-3 text-gray-600">{text}</div>
    </div>
  );
}