"use client";

import Link from "next/link";
import { useState } from "react";
import CourseworkGate from "@/app/courses/_components/coursework-gate";

export default function SocialEngineeringQuiz() {
  return <CourseworkGate courseSlug="social-engineering" activityName="the quiz"><SocialEngineeringQuizContent /></CourseworkGate>;
}

type QuizQuestion = {
  category: string;
  sender: string;
  subject: string;
  message: string;
  choices: readonly string[];
  answer: number;
  explanation: string;
};

const questions: readonly QuizQuestion[] = [
  {
    category: "Free stuff",
    sender: "Game Rewards <rewards@game-g1ft.example>",
    subject: "You won 10,000 free coins!",
    message: "Claim your prize in the next 10 minutes. Sign in with your username and password to unlock it.",
    choices: ["Click the link quickly before the prize disappears.", "Report it using the approved method, then delete it if instructed.", "Forward it to friends so they can win too."],
    answer: 1,
    explanation: "A prize, countdown, and password request combine excitement with pressure. Reporting gives security evidence they can use to protect other recipients; deleting alone only cleans one inbox.",
  },
  {
    category: "Report or delete?",
    sender: "Unknown Sender <notice@account-check.example>",
    subject: "Action required: confirm your account",
    message: "The message asks you to click a link and confirm your password. You did not expect it, and the sender is unfamiliar.",
    choices: ["Delete it immediately and do not tell anyone.", "Report it first so security can investigate, then follow the approved cleanup steps.", "Reply and ask whether the sender is really from the company."],
    answer: 1,
    explanation: "Deleting removes one copy but does not alert the team or protect other recipients. Reporting preserves useful evidence and helps security investigate.",
  },
  {
    category: "Sender check",
    sender: "School IT Help <school-it-help@gmail.com>",
    subject: "Your school account will be closed today",
    message: "We need you to verify your account immediately. Reply with your password so we can keep your files safe.",
    choices: ["Reply with the password because it says it is from school IT.", "Check the sender using the school's official directory, then tell a trusted adult.", "Ask the sender to send the password request again."],
    answer: 1,
    explanation: "A free email address and a password request are warning signs. Verify through a trusted school contact, not by replying.",
  },
  {
    category: "Real or risky?",
    sender: "Ms. Rivera <mrivera@school.example>",
    subject: "Tomorrow's project reminder",
    message: "Please remember to bring your science notes tomorrow. There is no link, password request, or urgent action in this message.",
    choices: ["Read it, then check the class calendar if you are unsure.", "Report it because every unexpected email is a scam.", "Reply with your password to confirm you saw it."],
    answer: 0,
    explanation: "Not every unexpected email is phishing. This one has a normal reminder and no request for secrets, money, or risky actions.",
  },
  {
    category: "Safe links",
    sender: "Library Support <library-help@citylib.example>",
    subject: "Your account needs a quick check",
    message: "We noticed a sign-in from a new device. Use the button below to review your account before access is limited.",
    choices: ["Open the library app yourself and check for the same notice.", "Click the button and enter your library password.", "Reply with your address and date of birth."],
    answer: 0,
    explanation: "Even a familiar-looking service can be copied. Open the official app or type the known website yourself instead of using an unexpected link.",
  },
  {
    category: "Impersonation",
    sender: "Coach Jordan <coach.jordan.team@gmail.com>",
    subject: "Can you buy gift cards for the team?",
    message: "I am stuck in a meeting. Please buy four gift cards and email me the codes. Keep this between us.",
    choices: ["Buy the cards because the sender uses your coach's name.", "Ask which store and send the codes privately.", "Do not reply; verify with your coach in person or through a saved contact."],
    answer: 2,
    explanation: "Names can be copied. Gift cards, secrecy, and urgency are common impersonation tricks. Verify unusual requests another way.",
  },
  {
    category: "Tiny details",
    sender: "Streaming Support <help@streaming-service.example.net>",
    subject: "Payment problem: update now",
    message: "Your subscription will end in 5 minutes. The link goes to stream1ng-service.example. Sign in to keep watching.",
    choices: ["Open the service's official app yourself and check your account.", "Use the link because the message includes the service logo.", "Send a screenshot of your payment card to support."],
    answer: 0,
    explanation: "A look-alike domain and urgency are clues. Logos are easy to copy, so use the official app or a saved website bookmark.",
  },
  {
    category: "After a click",
    sender: "Account Security <security-alert@example.net>",
    subject: "New sign-in detected",
    message: "You entered your password on the page before noticing the address looked wrong. What should you do next?",
    choices: ["Keep it secret so nobody gets in trouble.", "Tell a trusted adult, change the password from the real site, and report the message.", "Reply to the email and explain what happened."],
    answer: 1,
    explanation: "Mistakes can be fixed. Get help quickly, change the password through the real site, sign out other sessions, and report the phishing attempt.",
  },
];

const passingScore = 7;

function SocialEngineeringQuizContent() {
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
        body: JSON.stringify({ slug: "helpful-stranger", score, maxScore: questions.length, answers }),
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
        <Link className="text-link" href="/courses/social-engineering">Back to lesson <span aria-hidden="true">&#8592;</span></Link>
      </header>
      <div className="quiz-content">
        <div className="quiz-intro">
          <p className="section-kicker">Grade 4 · Module 01 · Assessment</p>
          <h1>Phishing<br /><em>field test.</em></h1>
          <p className="inner-lede">Read each message carefully. Find the clues, explain why the action matters, and score at least 80% to pass.</p>
        </div>

        {!submitted ? <section className="quiz-card" aria-labelledby="question-title">
          <div className="quiz-progress"><span>Question {currentQuestion + 1} of {questions.length}</span><span>{answers.filter((answer) => answer !== undefined).length} answered</span></div>
          <div className="quiz-progress-bar"><span style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} /></div>
          <p className="quiz-category">{question.category}</p>
          <h2 id="question-title" aria-live="polite" aria-atomic="true">What is the safest response?</h2>
          <div className="quiz-email"><div className="email-meta"><span>INBOX / REVIEW CAREFULLY</span><span aria-hidden="true">&#9993;</span></div><p><strong>From:</strong> {question.sender}</p><p><strong>Subject:</strong> {question.subject}</p><p className="email-body">{question.message}</p></div>
          <div className="quiz-choices">{question.choices.map((choice, index) => <button aria-pressed={selectedAnswer === index} className={`quiz-choice ${selectedAnswer === index ? "selected" : ""}`} key={choice} onClick={() => selectAnswer(index)} type="button"><span className="choice-letter">{String.fromCharCode(65 + index)}</span><span>{choice}</span></button>)}</div>
          <button className="button button-dark quiz-next" disabled={selectedAnswer === undefined} onClick={moveNext} type="button">{currentQuestion === questions.length - 1 ? "Submit answers" : "Next question"}<span aria-hidden="true">&#8594;</span></button>
        </section> : <section className={`quiz-result ${score >= passingScore ? "passed" : "needs-review"}`} aria-live="polite">
          <p className="section-kicker">Assessment complete</p>
          <div className="result-score"><strong>{score}/{questions.length}</strong><span>{score >= passingScore ? "Passed" : "Keep practicing"}</span></div>
          <h2>{score >= passingScore ? "You spotted the signals." : "A few clues need another look."}</h2>
          <p>{score >= passingScore ? "You reached the 80% passing score. You know how to slow down, report suspicious messages, and protect private information." : `You needed ${passingScore} correct answers to pass. Review the explanations below and try the field test again.`}</p>
          <div className="answer-review">{questions.map((item, index) => <div className="review-row" key={item.subject}><span className={answers[index] === item.answer ? "review-mark right" : "review-mark"}>{answers[index] === item.answer ? "OK" : "Review"}</span><div><strong>{item.category}</strong><p>{answers[index] === item.answer ? item.explanation : `Best response: ${item.choices[item.answer]} ${item.explanation}`}</p></div></div>)}</div>
          <p className="quiz-save-status" role="status">{saveStatus === "saving" ? "Saving your attempt..." : saveStatus === "saved" ? "Attempt saved to your explorer log." : saveStatus === "error" ? "Sign in to save this attempt to your explorer log." : ""}</p>
          <div className="result-actions"><button className="button button-dark" onClick={restart} type="button">Try again <span aria-hidden="true">&#8635;</span></button>{score >= passingScore && <Link className="button button-primary" href="/courses/encryption">Next challenge <span aria-hidden="true">&#8594;</span></Link>}<Link className="text-link" href="/courses/social-engineering">Return to lesson <span aria-hidden="true">&#8594;</span></Link></div>
        </section>}
      </div>
    </main>
  );
}