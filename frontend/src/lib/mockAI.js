export async function generateMockQuestions(topic, count = 5) {
  // simulate latency
  await new Promise((r) => setTimeout(r, 700));

  const base = {
    wellness: [
      {
        id: "w1",
        text: "Which of the following is a core element of mental wellness?",
        options: [
          { id: "a", text: "Chronic sleep deprivation" },
          { id: "b", text: "Regular social connection" },
          { id: "c", text: "Extreme isolation" },
          { id: "d", text: "Ignoring physical health" },
        ],
        answerId: "b",
      },
      // add more local examples...
    ],
    tech: [
      {
        id: "t1",
        text: "Which architecture is popular for microservices?",
        options: [
          { id: "a", text: "Monolithic" },
          { id: "b", text: "Layered MVC" },
          { id: "c", text: "Event-driven / Message-based" },
          { id: "d", text: "Single-tier" },
        ],
        answerId: "c",
      },
    ],
    art: [
      {
        id: "a1",
        text: "Which movement is associated with Salvador Dalí?",
        options: [
          { id: "a", text: "Cubism" },
          { id: "b", text: "Surrealism" },
          { id: "c", text: "Impressionism" },
          { id: "d", text: "Baroque" },
        ],
        answerId: "b",
      },
    ],
    science: [
      {
        id: "s1",
        text: "What is the chemical symbol for water?",
        options: [
          { id: "a", text: "WO" },
          { id: "b", text: "O2" },
          { id: "c", text: "H2O" },
          { id: "d", text: "HO2" },
        ],
        answerId: "c",
      },
    ],
  };

  const pool = base[topic] || base["science"];
  const out = [];
  for (let i = 0; i < count; i++) {
    const sample = pool[i % pool.length];
    out.push({ ...sample, id: `${sample.id}-${i}` });
  }
  return out;
}

export async function generateMockFeedback(score, total, topic) {
  await new Promise((r) => setTimeout(r, 400));
  const percent = Math.round((score / total) * 100);
  let text = "Great work!";
  if (percent < 40) text = "Keep practicing — you got this!";
  else if (percent < 70) text = "Nice effort — a little more practice will help.";
  return `${text} You scored ${score}/${total} (${percent}%) on ${topic}.`;
}