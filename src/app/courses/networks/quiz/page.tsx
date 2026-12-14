"use client";

import Link from "next/link";
import { useState } from "react";
import CourseworkGate from "@/app/courses/_components/coursework-gate";

export default function NetworksQuiz() {
  return <CourseworkGate courseSlug="networks" activityName="the quiz"><NetworksQuizContent /></CourseworkGate>;
}

const questions = [
  {
    category: "Networks",
    prompt: "What is a computer network?",
    choices: [
      "A group of connected devices that can share information",
      "A password that opens every website",
      "A single computer with no connections",
    ],
    answer: 0,
    explanation: "A network connects devices so they can exchange information and use shared services.",
  },
  {
    category: "Routers",
    prompt: "What does a home router help do?",
    choices: [
      "Read and understand every message",
      "Direct information between connected networks and devices",
      "Guarantee that every website is safe",
    ],
    answer: 1,
    explanation: "Routers help direct network traffic between a local network and other networks.",
  },
  {
    category: "Packets",
    prompt: "Why might a message travel as packets?",
    choices: [
      "Information can be sent in smaller pieces and put back together at its destination.",
      "Packets make passwords public.",
      "Each packet is a separate website.",
    ],
    answer: 0,
    explanation: "Packets are smaller pieces of information that can be sent across a network and reassembled.",
  },
  {
    category: "DNS",
    prompt: "What does DNS help a device do?",
    choices: [
      "Decide whether a website is honest",
      "Find the network address linked to a website name",
      "Create a new password for the user",
    ],
    answer: 1,
    explanation: "DNS helps find the numerical network address associated with a human-friendly website name.",
  },
  {
    category: "HTTPS",
    prompt: "What does HTTPS tell you about a website?",
    choices: [
      "The site is guaranteed to be honest.",
      "The connection is protected while information travels, but the site still needs checking.",
      "You should share your password with the site.",
    ],
    answer: 1,
    explanation: "HTTPS helps protect information in transit; it does not prove that a website or its offers are trustworthy.",
  },
  {
    category: "Safer Wi-Fi",
    prompt: "An unknown Wi-Fi network asks you to install an app before connecting. What is safest?",
    choices: [
      "Install it quickly so you can get online.",
      "Enter your school password to test the network.",
      "Pause, use a network confirmed by a trusted source, and ask for help if unsure.",
    ],
    answer: 2,
    explanation: "Confirm the network with library or school staff and do not install unexpected software or enter credentials into unknown prompts.",
  },
] as const;

const passingScore = 5;

function NetworksQuizContent() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const score = answers.reduce(
    (total, answer, index) => total + (answer === questions[index].answer ? 1 : 0),
    0,
  );

  function selectAnswer(answer: number) {
    if (submitted) return;
    setAnswers((current) => {
      const next = [...current];
      next[currentQuestion] = answer;
      return next;
    });
  }

  async function saveAttempt(finalScore: number, finalAnswers: number[]) {
    setSaveStatus("saving");
    try {
      const response = await fetch("/api/quiz-attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: "packet-path",
          score: finalScore,
          maxScore: questions.length,
          answers: finalAnswers,
        }),
      });
      setSaveStatus(response.ok ? "saved" : "error");
    } catch {
      setSaveStatus("error");
    }

  }

  function moveNext() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((current) => current + 1);
      return;
    }

    const finalAnswers = [...answers];
    const finalScore = finalAnswers.reduce(
      (total, answer, index) => total + (answer === questions[index].answer ? 1 : 0),
      0,
    );
    setSubmitted(true);
    void saveAttempt(finalScore, finalAnswers);
  }

  function restart() {
    setCurrentQuestion(0);
    setAnswers([]);
    setSubmitted(false);
    setSaveStatus("idle");
  }

  return (
    <main className="inner-page quiz-page">
      <header className="inner-header">
        <Link className="brand" href="/">
          <span className="brand-mark">CQ</span>
          <span>CipherQuest</span>
        </Link>
        <Link className="text-link" href="/courses/networks">
          Back to lesson <span aria-hidden="true">&#8592;</span>
        </Link>
      </header>
      <div className="quiz-content">
        <div className="quiz-intro">
          <div>
            <p className="section-kicker">Grade 6 · Module 01 · Assessment</p>
            <h1>Packet Path<br /><em>check.</em></h1>
          </div>
          <p className="inner-lede">Choose the best explanation for each network idea. Score at least 75% to pass.</p>
        </div>
        {!submitted ? (
          <section className="quiz-card" aria-labelledby="question-title">
            <div className="quiz-progress">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{answers.filter((answer) => answer !== undefined).length} answered</span>
            </div>
            <div className="quiz-progress-bar">
              <span style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} />
            </div>
            <p className="quiz-category">{question.category}</p>
            <h2 id="question-title" aria-live="polite" aria-atomic="true">{question.prompt}</h2>
            <div className="quiz-choices">
              {question.choices.map((choice, index) => (
                <button
                  className={`quiz-choice ${selectedAnswer === index ? "selected" : ""}`}
                  aria-pressed={selectedAnswer === index}
                  key={choice}
                  onClick={() => selectAnswer(index)}
                  type="button"
                >
                  <span className="choice-letter">{String.fromCharCode(65 + index)}</span>
                  <span>{choice}</span>
                </button>
              ))}
            </div>
            <button
              className="button button-dark quiz-next"
              disabled={selectedAnswer === undefined}
              onClick={moveNext}
              type="button"
            >
              {currentQuestion === questions.length - 1 ? "Submit answers" : "Next question"}
              <span aria-hidden="true">&#8594;</span>
            </button>
          </section>
        ) : (
          <section className={`quiz-result ${score >= passingScore ? "passed" : "needs-review"}`} aria-live="polite">
            <p className="section-kicker">Assessment complete</p>
            <div className="result-score">
              <strong>{score}/{questions.length}</strong>
              <span>{score >= passingScore ? "Passed" : "Keep practicing"}</span>
            </div>
            <h2>{score >= passingScore ? "You traced the network journey." : "Review the route and try again."}</h2>
            <p>
              {score >= passingScore
                ? "You can explain how devices, routers, packets, DNS, and HTTPS work together."
                : `You needed ${passingScore} correct answers to pass. Review the lesson, then try the check again.`}
            </p>
            <div className="answer-review">
              {questions.map((item, index) => (
                <div className="review-row" key={item.category}>
                  <span className={answers[index] === item.answer ? "review-mark right" : "review-mark"}>
                    {answers[index] === item.answer ? "OK" : "Review"}
                  </span>
                  <div>
                    <strong>{item.category}</strong>
                    <p>
                      {answers[index] === item.answer
                        ? item.explanation
                        : `Best answer: ${item.choices[item.answer]} ${item.explanation}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="quiz-save-status" role="status">
              {saveStatus === "saving"
                ? "Saving your attempt..."
                : saveStatus === "saved"
                  ? "Attempt saved to your explorer log."
                  : saveStatus === "error"
                    ? "We could not save this attempt. Sign in, then try again."
                    : ""}
            </p>
            <div className="result-actions">
              <button className="button button-dark" onClick={restart} type="button">
                Try again <span aria-hidden="true">&#8634;</span>
              </button>
              {score >= passingScore && (
                <Link className="button button-primary" href="/courses/encryption">
                  Next course <span aria-hidden="true">&#8594;</span>
                </Link>
              )}
              <Link className="text-link" href="/courses/networks">
                Return to lesson <span aria-hidden="true">&#8594;</span>
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
