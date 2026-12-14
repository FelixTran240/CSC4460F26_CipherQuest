"use client";

import Link from "next/link";
import { useState } from "react";
import CourseworkGate from "@/app/courses/_components/coursework-gate";

const questions = [
  ["Encryption", "Which tool is designed to hide a message so an authorized reader can recover it?", ["Hashing", "Encryption", "A public fingerprint"], 1],
  ["Hashing", "What does a hash create?", ["A one-way fingerprint for comparison", "A readable copy of the original", "A password that can be shared"], 0],
  ["Integrity", "Two files have different trusted hashes. What is safest to conclude?", ["They are not identical and should be verified.", "The hash tells you who changed the file.", "Both files are definitely safe."], 0],
  ["Passwords", "Why do password systems use a unique salt?", ["To make identical passwords produce different stored results.", "To let staff read the password.", "To decrypt the password later."], 0],
  ["Key idea", "Which statement is correct?", ["Hashing and encryption are the same.", "Encryption can be reversed with a key; hashing is designed for one-way comparison.", "A hash is a password written backward."], 1],
] as const;

function EncryptionQuizContent() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const question = questions[current];
  const score = answers.reduce((total, answer, index) => total + (answer === questions[index][3] ? 1 : 0), 0);

  function choose(answer: number) {
    if (submitted) return;
    setAnswers((existing) => { const next = [...existing]; next[current] = answer; return next; });
  }

  async function saveAttempt(finalScore: number, finalAnswers: number[]) {
    setSaveStatus("saving");
    try {
      const response = await fetch("/api/quiz-attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: "hash-hunt", score: finalScore, maxScore: questions.length, answers: finalAnswers }),
      });
      setSaveStatus(response.ok ? "saved" : "error");
    } catch {
      setSaveStatus("error");
    }
  }

  function next() {
    if (current === questions.length - 1) {
      const finalAnswers = [...answers];
      const finalScore = finalAnswers.reduce((total, answer, index) => total + (answer === questions[index][3] ? 1 : 0), 0);
      setSubmitted(true);
      void saveAttempt(finalScore, finalAnswers);
      return;
    }
    setCurrent((value) => value + 1);
  }

  function restart() {
    setCurrent(0);
    setAnswers([]);
    setSubmitted(false);
    setSaveStatus("idle");
  }

  return <main className="inner-page quiz-page">
    <header className="inner-header">
      <Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link>
      <Link className="text-link" href="/courses/encryption">Back to lesson <span aria-hidden="true">&#8592;</span></Link>
    </header>
    <div className="quiz-content">
      <div className="quiz-intro"><div><p className="section-kicker">Grade 7 · Module 01 · Assessment</p><h1>Hash Hunt<br /><em>check.</em></h1></div><p className="inner-lede">Choose the best explanation for each security idea. Score at least 75% to pass.</p></div>
      {!submitted ? <section className="quiz-card" aria-labelledby="question-title">
        <div className="quiz-progress"><span>Question {current + 1} of {questions.length}</span><span>{answers.length} answered</span></div>
        <div className="quiz-progress-bar"><span style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div>
        <p className="quiz-category">{question[0]}</p><h2 id="question-title" aria-live="polite" aria-atomic="true">{question[1]}</h2>
        <div className="quiz-choices">{question[2].map((choice, index) => <button aria-pressed={answers[current] === index} className={`quiz-choice ${answers[current] === index ? "selected" : ""}`} key={choice} onClick={() => choose(index)} type="button"><span className="choice-letter">{String.fromCharCode(65 + index)}</span><span>{choice}</span></button>)}</div>
        <button className="button button-dark quiz-next" disabled={answers[current] === undefined} onClick={next} type="button">{current === questions.length - 1 ? "Submit answers" : "Next question"}<span aria-hidden="true">&#8594;</span></button>
      </section> : <section className={`quiz-result ${score >= 4 ? "passed" : "needs-review"}`} aria-live="polite"><p className="section-kicker">Assessment complete</p><div className="result-score"><strong>{score}/{questions.length}</strong><span>{score >= 4 ? "Passed" : "Keep practicing"}</span></div><h2>{score >= 4 ? "You can explain the fingerprint." : "Review the hash clues."}</h2><p>{score >= 4 ? "You can distinguish encryption from hashing and use hashes for careful comparisons." : "Review the lesson, then try the check again."}</p><p className="quiz-save-status" role="status">{saveStatus === "saving" ? "Saving your attempt..." : saveStatus === "saved" ? "Attempt saved to your explorer log." : saveStatus === "error" ? "We could not save this attempt. Sign in, then try again." : ""}</p><div className="result-actions"><button className="button button-dark" onClick={restart} type="button">Try again <span aria-hidden="true">&#8634;</span></button><Link className="text-link" href="/challenges">Back to challenges <span aria-hidden="true">&#8594;</span></Link></div></section>}
    </div>
  </main>;
}

export default function EncryptionQuiz() {
  return <CourseworkGate courseSlug="encryption" activityName="the quiz"><EncryptionQuizContent /></CourseworkGate>;
}
