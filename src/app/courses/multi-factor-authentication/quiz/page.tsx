"use client";

import Link from "next/link";
import { useState } from "react";
import CourseworkGate from "@/app/courses/_components/coursework-gate";

export default function MultiFactorAuthenticationQuiz() {
  return <CourseworkGate courseSlug="multi-factor-authentication" activityName="the quiz"><MultiFactorAuthenticationQuizContent /></CourseworkGate>;
}

type QuizQuestion = {
  category: string;
  prompt: string;
  choices: readonly string[];
  answer: number;
  explanation: string;
};

const questions: readonly QuizQuestion[] = [
  { category: "What MFA means", prompt: "What does multi-factor authentication add to a password?", choices: ["A second kind of proof", "A public copy of the password", "A way to skip every sign-in check"], answer: 0, explanation: "MFA asks for another proof, such as an approved device, security key, or biometric." },
  { category: "Unexpected prompt", prompt: "A sign-in prompt appears, but you did not try to sign in. What should you do?", choices: ["Approve it so the prompt disappears.", "Deny it and tell a trusted adult.", "Send the prompt to the person asking."], answer: 1, explanation: "An unexpected prompt may mean someone knows the password. Deny it and get help." },
  { category: "Private codes", prompt: "Someone calling themselves support asks for your one-time code. What is safest?", choices: ["Read it because they know your username.", "Post it in chat so someone can check it.", "End the call and use the official support path yourself."], answer: 2, explanation: "One-time codes are private. Use the official app or website that you open yourself." },
  { category: "Proof types", prompt: "Which is an example of something you have?", choices: ["A password", "An approved security key", "A fingerprint"], answer: 1, explanation: "A security key or approved phone is something you possess. Passwords are something you know, and fingerprints are something you are." },
  { category: "Account layers", prompt: "Why can MFA help if a password is exposed?", choices: ["The second proof can still block a stranger.", "The password becomes impossible to guess.", "The account no longer needs a password."], answer: 0, explanation: "MFA adds another check, so a password alone may not be enough to enter the account." },
  { category: "Safe setup", prompt: "How should you set up an authenticator app?", choices: ["Use official instructions and ask a trusted adult for help.", "Install any app a message recommends.", "Share the setup code with a friend."], answer: 0, explanation: "Use trusted instructions and approved app stores. Ask for help instead of following an unexpected request." },
  { category: "Recovery", prompt: "What is the purpose of a backup method?", choices: ["To make your account public.", "To help you recover the account if your usual device is unavailable.", "To let anyone bypass MFA."], answer: 1, explanation: "A private recovery plan can help you regain access without turning off account protection." },
  { category: "Safe habit", prompt: "Which habit gives MFA the strongest protection?", choices: ["Approve every prompt quickly.", "Keep passwords and codes private and approve only sign-ins you started.", "Turn off MFA whenever a sign-in is inconvenient."], answer: 1, explanation: "MFA works with careful decisions: protect the secrets and approve only a sign-in you recognize." },
];

const passingScore = 6;

function MultiFactorAuthenticationQuizContent() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const score = answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0);

  function selectAnswer(answer: number) {
    if (submitted) return;
    setAnswers((current) => { const next = [...current]; next[currentQuestion] = answer; return next; });
  }

  async function saveAttempt() {
    setSaveStatus("saving");
    try {
      const response = await fetch("/api/quiz-attempts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug: "second-lock", score, maxScore: questions.length, answers }) });
      setSaveStatus(response.ok ? "saved" : "error");
    } catch {
      setSaveStatus("error");
    }

  }

  function moveNext() {
    if (currentQuestion === questions.length - 1) { setSubmitted(true); void saveAttempt(); return; }
    setCurrentQuestion((current) => current + 1);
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
        <Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link>
        <Link className="text-link" href="/courses/multi-factor-authentication">Back to lesson <span aria-hidden="true">&#8592;</span></Link>
      </header>
      <div className="quiz-content">
        <div className="quiz-intro">
          <div><p className="section-kicker">Grade 5 · Module 01 · Assessment</p><h1>Second-lock<br /><em>check.</em></h1></div>
          <p className="inner-lede">Choose the safest action in each situation. Score at least 75% to pass.</p>
        </div>
        {!submitted ? <section className="quiz-card" aria-labelledby="question-title">
          <div className="quiz-progress"><span>Question {currentQuestion + 1} of {questions.length}</span><span>{answers.filter((answer) => answer !== undefined).length} answered</span></div>
          <div className="quiz-progress-bar"><span style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} /></div>
          <p className="quiz-category">{question.category}</p>
          <h2 id="question-title" aria-live="polite" aria-atomic="true">{question.prompt}</h2>
          <div className="quiz-choices">{question.choices.map((choice, index) => <button aria-pressed={selectedAnswer === index} className={`quiz-choice ${selectedAnswer === index ? "selected" : ""}`} key={choice} onClick={() => selectAnswer(index)} type="button"><span className="choice-letter">{String.fromCharCode(65 + index)}</span><span>{choice}</span></button>)}</div>
          <button className="button button-dark quiz-next" disabled={selectedAnswer === undefined} onClick={moveNext} type="button">{currentQuestion === questions.length - 1 ? "Submit answers" : "Next question"}<span aria-hidden="true">&#8594;</span></button>
        </section> : <section className={`quiz-result ${score >= passingScore ? "passed" : "needs-review"}`} aria-live="polite">
          <p className="section-kicker">Assessment complete</p>
          <div className="result-score"><strong>{score}/{questions.length}</strong><span>{score >= passingScore ? "Passed" : "Keep practicing"}</span></div>
          <h2>{score >= passingScore ? "You know how to use the second lock." : "Review the safe sign-in habits."}</h2>
          <p>{score >= passingScore ? "You can recognize MFA proofs, deny unexpected prompts, and keep codes private." : `You needed ${passingScore} correct answers to pass. Review the explanations and try again.`}</p>
          <div className="answer-review">{questions.map((item, index) => <div className="review-row" key={item.category}><span className={answers[index] === item.answer ? "review-mark right" : "review-mark"}>{answers[index] === item.answer ? "OK" : "Review"}</span><div><strong>{item.category}</strong><p>{answers[index] === item.answer ? item.explanation : `Best answer: ${item.choices[item.answer]} ${item.explanation}`}</p></div></div>)}</div>
          <p className="quiz-save-status" role="status">{saveStatus === "saving" ? "Saving your attempt..." : saveStatus === "saved" ? "Attempt saved to your explorer log." : saveStatus === "error" ? "We could not save this attempt. You can still review your results." : ""}</p>
          <button className="button button-dark" onClick={restart} type="button">Try again <span aria-hidden="true">&#8634;</span></button>
        </section>}
      </div>
    </main>
  );
}
