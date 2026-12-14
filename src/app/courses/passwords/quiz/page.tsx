"use client";

import Link from "next/link";
import { useState } from "react";
import CourseworkGate from "@/app/courses/_components/coursework-gate";

export default function PasswordQuiz() {
  return <CourseworkGate courseSlug="passwords" activityName="the quiz"><PasswordQuizContent /></CourseworkGate>;
}

type QuizQuestion = {
  category: string;
  prompt: string;
  choices: readonly string[];
  answer: number;
  explanation: string;
};

const questions: readonly QuizQuestion[] = [
  {
    category: "Passphrase builder",
    prompt: "Which is the better password for a new game account?",
    choices: ["Dragon2009", "violet-window-cactus-river", "your first name and birthday"],
    answer: 1,
    explanation: "The passphrase is longer and uses unrelated words instead of easy personal clues.",
  },
  {
    category: "Private secrets",
    prompt: "A friend asks for your password so they can help fix your account. What should you do?",
    choices: ["Send it because your friend promised to keep it secret.", "Say no and get help through a trusted adult or official support.", "Send it, then change it later."],
    answer: 1,
    explanation: "Passwords stay private, even with friends. Use a trusted method to get help instead.",
  },
  {
    category: "Easy clues",
    prompt: "Which detail should you avoid using in a password?",
    choices: ["Several unrelated words", "A random word combination", "Your pet's name and birth year"],
    answer: 2,
    explanation: "Pets, birthdays, school names, and teams may be easy for someone to learn or guess.",
  },
  {
    category: "Unique passwords",
    prompt: "Why should important accounts have different passwords?",
    choices: ["It makes every password shorter.", "A problem with one account is less likely to unlock the others.", "It lets friends remember your passwords."],
    answer: 1,
    explanation: "Unique passwords limit the damage when another website has a breach or account problem.",
  },
  {
    category: "Safe storage",
    prompt: "Where is the safest place for a password?",
    choices: ["On a public classroom note", "In a screenshot shared with friends", "In a trusted password manager or private place approved by an adult"],
    answer: 2,
    explanation: "Passwords should be stored where other people cannot see them. A trusted password manager can help.",
  },
  {
    category: "Extra protection",
    prompt: "What does an extra sign-in step do?",
    choices: ["It adds another proof that helps protect the account.", "It makes your password visible to support staff.", "It means you no longer need a password."],
    answer: 0,
    explanation: "An approved app prompt or security key adds another layer of protection.",
  },
  {
    category: "Password request",
    prompt: "A message says, “Tell me your password now or your account will be deleted.” What is the safest response?",
    choices: ["Share it quickly.", "Do not share it; close the message and tell a trusted adult.", "Ask the sender for your current password first."],
    answer: 1,
    explanation: "Pressure does not make a password request safe. Stop, keep the secret private, and get help.",
  },
  {
    category: "Recovery",
    prompt: "You accidentally shared a password. What should you do first?",
    choices: ["Hide the mistake.", "Tell a trusted adult, change the password from the real site, and get help.", "Send the password to one more person for advice."],
    answer: 1,
    explanation: "Getting help quickly can protect the account. Do not hide the mistake or share the password again.",
  },
];

const passingScore = 6;

function PasswordQuizContent() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const score = answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0);

  function selectAnswer(answer: number) {
    if (submitted) return;
    setAnswers((current) => {
      const next = [...current];
      next[currentQuestion] = answer;
      return next;
    });
  }

  async function saveAttempt() {
    setSaveStatus("saving");
    try {
      const response = await fetch("/api/quiz-attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: "password-pantry", score, maxScore: questions.length, answers }),
      });
      setSaveStatus(response.ok ? "saved" : "error");
    } catch {
      setSaveStatus("error");
    }

  }

  function moveNext() {
    if (currentQuestion === questions.length - 1) {
      setSubmitted(true);
      void saveAttempt();
      return;
    }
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
        <Link className="text-link" href="/courses/passwords">Back to lesson <span aria-hidden="true">&#8592;</span></Link>
      </header>
      <div className="quiz-content">
        <div className="quiz-intro">
          <div><p className="section-kicker">Grade 2 · Module 01 · Assessment</p><h1>Passphrase<br /><em>check.</em></h1></div>
          <p className="inner-lede">Choose the safest habit for each situation. Score at least 75% to pass.</p>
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
          <h2>{score >= passingScore ? "You built strong habits." : "A few habits need another look."}</h2>
          <p>{score >= passingScore ? "You know how to build a private passphrase, avoid easy clues, and protect every account with a unique secret." : `You needed ${passingScore} correct answers to pass. Review the explanations below and try the check again.`}</p>
          <div className="answer-review">{questions.map((item, index) => <div className="review-row" key={item.category}><span className={answers[index] === item.answer ? "review-mark right" : "review-mark"}>{answers[index] === item.answer ? "OK" : "Review"}</span><div><strong>{item.category}</strong><p>{answers[index] === item.answer ? item.explanation : `Best answer: ${item.choices[item.answer]} ${item.explanation}`}</p></div></div>)}</div>
          <p className="quiz-save-status" role="status">{saveStatus === "saving" ? "Saving your attempt..." : saveStatus === "saved" ? "Attempt saved to your explorer log." : saveStatus === "error" ? "Sign in to save this attempt to your explorer log." : ""}</p>
          <div className="result-actions"><button className="button button-dark" onClick={restart} type="button">Try again <span aria-hidden="true">&#8635;</span></button>{score >= passingScore && <Link className="button button-primary" href="/courses/social-engineering">Next challenge <span aria-hidden="true">&#8594;</span></Link>}<Link className="text-link" href="/courses/passwords">Return to lesson <span aria-hidden="true">&#8594;</span></Link></div>
        </section>}
      </div>
    </main>
  );
}
