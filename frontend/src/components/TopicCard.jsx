import React from "react";

export default function TopicCard({ topic, onSelect }) {
  const Icon = topic.icon;
  return (
    <button
      onClick={() => onSelect(topic.id)}
      className="w-full p-5 bg-white rounded-2xl shadow hover:shadow-lg transition flex items-center gap-4"
      aria-label={`Select ${topic.label}`}
    >
      <div className={`${topic.color} p-3 rounded-xl`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className="text-left">
        <div className="text-lg font-semibold">{topic.label}</div>
        <div className="text-sm text-gray-500">AI-generated 5-question quiz</div>
      </div>
    </button>
  );
}