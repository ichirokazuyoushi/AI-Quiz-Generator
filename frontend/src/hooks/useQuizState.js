import { useState } from "react";
import { generateMockQuestions, generateMockFeedback } from "../lib/mockAI";

export default function useQuizState() {
  const [screen, setScreen] = useState(1);
  const [topic, setTopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  async function start(topicId) {
    setTopic(topicId);
    setLoading(true);
    setScreen(1.5);
    const q = await generateMockQuestions(topicId, 5);
    setQuestions(q);
    setIndex(0);
    setAnswers({});
    setLoading(false);
    setScreen(3);
  }

  function selectAnswer(qid, oid) {
    setAnswers((s)=>({...s, [qid]: oid}));
  }

  async function finish() {
    const score = questions.reduce((acc, q) => (answers[q.id] === q.answerId ? acc + 1 : acc), 0);
    setLoading(true);
    setScreen(3.5);
    const fb = await generateMockFeedback(score, questions.length, topic);
    setFeedback(fb);
    setLoading(false);
    setScreen(4);
  }

  function reset() {
    setScreen(1);
    setTopic(null);
    setQuestions([]);
    setAnswers({});
    setIndex(0);
    setFeedback("");
    setLoading(false);
  }

  return {
    screen, setScreen, topic, questions, answers, index, loading, feedback,
    start, selectAnswer, finish, reset, setIndex
  };
}