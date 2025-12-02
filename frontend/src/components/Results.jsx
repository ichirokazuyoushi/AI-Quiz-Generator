import React from "react";

export default function Results({ topic, questions, answers, feedback, onRestart, onReview }) {
  const score = questions.reduce((acc, q) => (answers[q.id] === q.answerId ? acc + 1 : acc), 0);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Results</h2>
      <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-gray-50 border">
        <div className="text-sm text-gray-500 mb-2">Topic: <strong className="text-gray-800">{topic}</strong></div>

        <div className="text-lg font-bold mb-2">Score: {score} / {questions.length}</div>

        <div className="text-sm text-gray-700 mb-4">{feedback}</div>

        <div className="grid gap-3">
          {questions.map((q, i) => (
            <div key={q.id} className="p-3 rounded-lg bg-white shadow-sm">
              <div className="text-sm font-medium">{i + 1}. {q.text}</div>
              <div className="mt-2 text-xs text-gray-600">
                Your answer: <strong>{(q.options.find(o => o.id === answers[q.id]) || {}).text || '—'}</strong>
                <br/>Correct answer: <strong>{q.options.find(o => o.id === q.answerId).text}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          <button onClick={onRestart} className="px-4 py-2 rounded-lg bg-white ring-1 ring-gray-100">Take another quiz</button>
          <button onClick={onReview} className="px-4 py-2 rounded-lg bg-indigo-600 text-white">Review answers</button>
        </div>
      </div>
    </div>
  );
}