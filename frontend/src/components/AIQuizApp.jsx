import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SunIcon, CpuIcon, PaletteIcon, BeakerIcon, ArrowLeft, ArrowRight, XIcon } from "lucide-react";

import Loader from "../components/Loader";
import TopicCard from "../components/TopicCard";
import ProgressBar from "../components/ProgressBar";
import QuestionCard from "../components/QuestionCard";
import Results from "../components/Results";

import useQuizState from "../hooks/useQuizState"; // optional; you can inline state instead

const TOPICS = [
  { id: "wellness", label: "Wellness", icon: SunIcon, color: "bg-amber-200" },
  { id: "tech", label: "Tech Trends", icon: CpuIcon, color: "bg-sky-200" },
  { id: "art", label: "Art", icon: PaletteIcon, color: "bg-rose-200" },
  { id: "science", label: "Science", icon: BeakerIcon, color: "bg-lime-200" },
];

export default function AIQuizApp() {
  const {
    screen, topic, questions, answers, index, loading, feedback,
    start, selectAnswer, finish, reset, setIndex
  } = useQuizState();

  const progress = questions.length ? Math.round(((index + 1) / questions.length) * 100) : 0;

  function exitQuiz() {
    if (confirm("Are you sure you want to quit? Progress will be lost.")) reset();
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-white to-gray-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-extrabold">AI-Assisted Knowledge Quiz</h1>
            <p className="text-sm text-gray-500">Pick a topic — AI will generate 5 MCQs.</p>
          </div>
          <div>
            <button onClick={reset} className="px-3 py-2 rounded-lg bg-white ring-1 ring-gray-100">Restart</button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-10">
          <AnimatePresence mode="wait">
            {screen === 1 && (
              <motion.div key="topics" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <h2 className="text-lg font-semibold mb-4">Choose a topic</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {TOPICS.map(t => <TopicCard key={t.id} topic={t} onSelect={start} />)}
                </div>
              </motion.div>
            )}

            {loading && screen === 1.5 && <motion.div key="loading1"><Loader text="Contacting AI to generate quiz…" /></motion.div>}

            {screen === 3 && questions.length > 0 && (
              <motion.div key="quiz" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-full mr-4">
                    <ProgressBar value={progress} />
                    <div className="text-sm text-gray-500 mt-2">Question {index + 1} of {questions.length}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={exitQuiz} className="p-2 rounded-full hover:bg-gray-100"><XIcon className="w-5 h-5" /></button>
                  </div>
                </div>

                <QuestionCard
                  question={questions[index]}
                  selected={answers[questions[index].id]}
                  onSelect={selectAnswer}
                />

                <div className="mt-6 flex justify-between items-center">
                  <button onClick={() => setIndex(Math.max(0, index - 1))} disabled={index === 0} className="px-4 py-2 rounded-lg inline-flex items-center gap-2 text-sm bg-gray-100">
                    <ArrowLeft className="w-4 h-4" /> Previous
                  </button>

                  <div className="flex items-center gap-3">
                    <div className="text-sm text-gray-500">{Object.keys(answers).length}/{questions.length} answered</div>
                    <button onClick={() => { if (index < questions.length - 1) setIndex(index + 1); else finish(); }} className="px-4 py-2 rounded-lg inline-flex items-center gap-2 bg-indigo-600 text-white shadow-md">
                      {index === questions.length - 1 ? "Finish" : "Next"} <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {loading && screen === 3.5 && <motion.div key="loading2"><Loader text="Generating feedback…" /></motion.div>}

            {screen === 4 && (
              <motion.div key="results" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                <Results
                  topic={topic}
                  questions={questions}
                  answers={answers}
                  feedback={feedback}
                  onRestart={reset}
                  onReview={() => { /* go back to quiz review */ }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}