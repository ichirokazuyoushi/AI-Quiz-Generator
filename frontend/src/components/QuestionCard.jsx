import React from "react";

export default function QuestionCard({ question, selected, onSelect }) {
  return (
    <div className="p-6 bg-gray-50 rounded-2xl border">
      <h3 className="text-lg font-medium">{question.text}</h3>

      <div className="mt-4 grid gap-3">
        {question.options.map((opt) => {
          const isSel = selected === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onSelect(question.id, opt.id)}
              className={`w-full p-3 rounded-xl flex justify-between items-center text-left transition ${
                isSel ? "border-indigo-500 bg-indigo-50" : "bg-white border border-gray-200 hover:shadow"
              }`}
              aria-pressed={isSel}
            >
              <div className="text-sm font-medium">{opt.text}</div>
              {isSel && <div className="text-xs text-indigo-600">Selected</div>}
            </button>
          );
        })}
      </div>
    </div>
  );
}