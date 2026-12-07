"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { getCourse } from "@/lib/course-data";
import ActivityFrame from "./activity-frame";
import useLessonProgress from "./use-lesson-progress";

function toyHash(value: string) {
  let first = 0x811c9dc5;
  for (const character of value) {
    first = Math.imul(first ^ character.charCodeAt(0), 0x01000193);
  }
  const second = Math.abs(first).toString(16).padStart(8, "0");
  return `${second.slice(0, 4)}...${second.slice(-4)}`;
}

export type LessonSlide = {
  number: string;
  label: string;
  title: string;
  text: string;
  prompt: string;
  answer: string;
  color: "mint" | "peach" | "lavender" | "blue";
  choices?: readonly string[];
  correctChoice?: number;
  feedback?: string;
  incorrectFeedback?: string;
  passwordGame?: readonly {
    password: string;
    hint: string;
    explanation: string;
  }[];
  hashGame?: readonly {
    question: string;
    context: string;
    choices: readonly string[];
    answer: number;
    hint: string;
    explanation: string;
  }[];
  mfaGame?: readonly {
    prompt: string;
    context: string;
    choices: readonly string[];
    answer: number;
    explanation: string;
  }[];
  passwordDemo?: {
    weak: { password: string; label: string; ingredients: string; guessTime: string };
    strong: { password: string; label: string; ingredients: string; guessTime: string };
  };
};

type LessonPageProps = {
  courseSlug: string;
  heading: ReactNode;
  summary: string;
  slides: readonly LessonSlide[];
  challengeSlug?: string;
  nextChallengeHref?: string;
  nextChallengeTitle?: string;
  assessmentHref?: string;
  assessmentLabel?: string;
};

export default function LessonPage({ courseSlug, heading, summary, slides, challengeSlug, nextChallengeHref, nextChallengeTitle, assessmentHref, assessmentLabel = "Take the quiz" }: LessonPageProps) {
  const course = getCourse(courseSlug);
  const moduleLabel = `Grade ${course.grade} · Module ${course.module}`;
  const [activeSlideOverride, setActiveSlideOverride] = useState<number | null>(null);
  const [savingSlide, setSavingSlide] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [passwordGuess, setPasswordGuess] = useState("");
  const [passwordRound, setPasswordRound] = useState(0);
  const [passwordResult, setPasswordResult] = useState<"correct" | "incorrect" | "revealed" | null>(null);
  const [passwordScore, setPasswordScore] = useState(0);
  const [passwordScored, setPasswordScored] = useState(false);
  const [hashRound, setHashRound] = useState(0);
  const [hashChoice, setHashChoice] = useState<number | null>(null);
  const [hashSubmitted, setHashSubmitted] = useState(false);
  const [hashHintShown, setHashHintShown] = useState(false);
  const [hashScore, setHashScore] = useState(0);
  const [mfaRound, setMfaRound] = useState(0);
  const [mfaChoice, setMfaChoice] = useState<number | null>(null);
  const [mfaSubmitted, setMfaSubmitted] = useState(false);
  const [mfaScore, setMfaScore] = useState(0);
  const [passwordDemoChoice, setPasswordDemoChoice] = useState<"weak" | "strong" | null>(null);
  const lessonProgress = useLessonProgress(courseSlug, slides.length);
  const firstIncomplete = lessonProgress.completedSlideIndexes.length >= slides.length
    ? slides.length - 1
    : lessonProgress.completedSlideIndexes.length;
  const activeSlide = activeSlideOverride ?? firstIncomplete;
  const slide = slides[activeSlide];
  const passwordChallenge = slide.passwordGame?.[passwordRound];
  const hashChallenge = slide.hashGame?.[hashRound];
  const mfaChallenge = slide.mfaGame?.[mfaRound];

  function changeSlide(nextSlide: number) {
    if (!lessonProgress.isSlideUnlocked(nextSlide)) return;
    setActiveSlideOverride(nextSlide);
    setSelectedChoice(null);
    setPasswordGuess("");
    setPasswordRound(0);
    setPasswordResult(null);
    setPasswordScore(0);
    setPasswordScored(false);
    setHashRound(0);
    setHashChoice(null);
    setHashSubmitted(false);
    setHashHintShown(false);
    setHashScore(0);
    setMfaRound(0);
    setMfaChoice(null);
    setMfaSubmitted(false);
    setMfaScore(0);
    setPasswordDemoChoice(null);
  }

  function checkPasswordGuess() {
    if (!passwordChallenge || passwordResult === "correct") return;
    const guess = passwordGuess.trim().toLowerCase();
    const correct = guess === passwordChallenge.password;
    setPasswordResult(correct ? "correct" : "incorrect");
    if (correct && !passwordScored) {
      setPasswordScore((current) => current + 100);
      setPasswordScored(true);
    }
  }

  function revealPassword() {
    if (!passwordChallenge) return;
    setPasswordResult("revealed");
  }

  function nextPasswordRound() {
    if (!slide.passwordGame || passwordRound === slide.passwordGame.length - 1) return;
    setPasswordRound((current) => current + 1);
    setPasswordGuess("");
    setPasswordResult(null);
    setPasswordScored(false);
  }

  function submitHashAnswer() {
    if (!hashChallenge || hashChoice === null || hashSubmitted) return;
    setHashSubmitted(true);
    if (hashChoice === hashChallenge.answer) {
      setHashScore((current) => current + (hashHintShown ? 75 : 100));
    }
  }

  function nextHashRound() {
    if (!slide.hashGame || hashRound === slide.hashGame.length - 1) return;
    setHashRound((current) => current + 1);
    setHashChoice(null);
    setHashSubmitted(false);
    setHashHintShown(false);
  }

  function submitMfaAnswer() {
    if (!mfaChallenge || mfaChoice === null || mfaSubmitted) return;
    setMfaSubmitted(true);
    if (mfaChoice === mfaChallenge.answer) setMfaScore((current) => current + 100);
  }

  function nextMfaRound() {
    if (!slide.mfaGame || mfaRound === slide.mfaGame.length - 1) return;
    setMfaRound((current) => current + 1);
    setMfaChoice(null);
    setMfaSubmitted(false);
  }

  async function completeCurrentSlide() {
    if (savingSlide || lessonProgress.loading) return;
    if (lessonProgress.completedSlideIndexes.includes(activeSlide)) {
      if (activeSlide < slides.length - 1) changeSlide(activeSlide + 1);
      return;
    }

    setSavingSlide(true);
    const saved = await lessonProgress.completeSlide(activeSlide);
    setSavingSlide(false);
    if (saved && activeSlide < slides.length - 1) {
      setActiveSlideOverride(activeSlide + 1);
      setSelectedChoice(null);
      setPasswordGuess("");
      setPasswordRound(0);
      setPasswordResult(null);
      setPasswordScore(0);
      setPasswordScored(false);
      setHashRound(0);
      setHashChoice(null);
      setHashSubmitted(false);
      setHashHintShown(false);
      setHashScore(0);
      setMfaRound(0);
      setMfaChoice(null);
      setMfaSubmitted(false);
      setMfaScore(0);
      setPasswordDemoChoice(null);
    }
  }

  return (
    <main className="inner-page lesson-page">
      <header className="inner-header">
        <Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link>
        <div className="lesson-header-links">
          {assessmentHref && (lessonProgress.isComplete ? <Link className="text-link" href={assessmentHref}>{assessmentLabel} <span aria-hidden="true">&#8594;</span></Link> : <span className="locked-assessment"><span aria-hidden="true">&#128274;</span> {assessmentLabel} locked</span>)}
          <Link className="text-link" href="/courses">Back to courses <span aria-hidden="true">&#8592;</span></Link>
        </div>
      </header>
      <div className="lesson-shell">
        <aside className="lesson-sidebar" aria-label="Lesson slides">
          <p className="section-kicker">{moduleLabel}</p>
          <h1>{heading}</h1>
          <p className="lesson-summary">{summary}</p>
          <div className="lesson-objective">
            <p className="section-kicker">Learning objective</p>
            <p>{course.learningObjective}</p>
          </div>
          <div className="slide-list">
            {slides.map((item, index) => {
              const unlocked = lessonProgress.isSlideUnlocked(index);
              const completed = lessonProgress.completedSlideIndexes.includes(index);
              return <button aria-current={index === activeSlide ? "step" : undefined} className={`slide-tab ${index === activeSlide ? "active" : ""} ${unlocked ? "" : "locked"}`} disabled={!unlocked || lessonProgress.loading} key={item.number} onClick={() => changeSlide(index)} type="button"><span>{!unlocked ? <span aria-label="Locked">&#128274;</span> : completed ? <span aria-label="Completed">&#10003;</span> : item.number}</span><strong>{item.label}</strong></button>;
            })}
          </div>
        </aside>
        <section className={`lesson-slide ${slide.color}`} aria-live="polite">
          <div className="slide-topline"><span>{slide.number} / {String(slides.length).padStart(2, "0")}</span><span>{slide.label}</span></div>
          <div className="slide-content">
            <p className="slide-kicker">{slide.prompt}</p>
            <h2>{slide.title}</h2>
            <p className="slide-text">{slide.text}</p>
            {slide.passwordDemo ? <ActivityFrame title="Password recipe lab" status="Compare"><div className="password-demo">
              <div className="password-demo-status"><span>Choose a recipe</span><strong>{passwordDemoChoice ? `${passwordDemoChoice === "strong" ? "Strong" : "Weak"} smoothie selected` : "Compare the ingredients"}</strong></div>
              <div className="password-demo-cards">
                {(["weak", "strong"] as const).map((kind) => {
                  const recipe = slide.passwordDemo?.[kind];
                  if (!recipe) return null;
                  return <button className={`password-demo-card ${passwordDemoChoice === kind ? "selected" : ""}`} key={kind} onClick={() => setPasswordDemoChoice(kind)} type="button"><span>{recipe.label}</span><strong>{recipe.password}</strong><small>{recipe.ingredients}</small></button>;
                })}
              </div>
              {passwordDemoChoice && slide.passwordDemo[passwordDemoChoice] && <div className="password-demo-result"><strong>Same-size fingerprint: {toyHash(slide.passwordDemo[passwordDemoChoice].password)}</strong><p>Both recipes make a fixed-length fingerprint. The stronger passphrase is better because it is much harder to guess, not because its fingerprint is longer.</p><span>Estimated guessing difficulty: {slide.passwordDemo[passwordDemoChoice].guessTime}</span></div>}
            </div></ActivityFrame> : slide.hashGame ? <ActivityFrame title="Hash Hunt" status={`Round ${hashRound + 1} / ${slide.hashGame.length} · ${hashScore} / ${slide.hashGame.length * 100} pts`}><div className="hash-game">
              <div className="hash-game-context"><span>Evidence</span><p>{hashChallenge?.context}</p></div>
              <p className="scenario-label">{hashChallenge?.question}</p>
              <div className="hash-game-choices">{hashChallenge?.choices.map((choice, index) => <button className={`choice ${hashChoice === index ? "selected" : ""}`} disabled={hashSubmitted} key={choice} onClick={() => setHashChoice(index)} type="button"><span className="hash-choice-letter">{String.fromCharCode(65 + index)}</span>{choice}</button>)}</div>
              {!hashSubmitted && <div className="hash-game-actions"><button className="button button-dark" disabled={hashChoice === null} onClick={submitHashAnswer} type="button">Submit answer <span aria-hidden="true">&#8594;</span></button><button className="text-link hash-hint-button" onClick={() => setHashHintShown(true)} type="button">Need a hint?</button></div>}
              {hashHintShown && !hashSubmitted && <p className="hash-game-hint"><strong>Hint:</strong> {hashChallenge?.hint}</p>}
              {hashSubmitted && hashChallenge && <div className={`hash-game-result ${hashChoice === hashChallenge.answer ? "correct" : ""}`}><strong>{hashChoice === hashChallenge.answer ? "Correct!" : "Not quite."}</strong><p>{hashChoice === hashChallenge.answer ? `${hashChallenge.explanation} ${hashHintShown ? "You used a hint, so this round is worth 75 points." : "You earned 100 points."}` : `The best answer was ${String.fromCharCode(65 + hashChallenge.answer)}. ${hashChallenge.explanation}`}</p>{hashRound < slide.hashGame.length - 1 ? <button className="button button-light" onClick={nextHashRound} type="button">Next round <span aria-hidden="true">&#8594;</span></button> : <p className="hash-game-finished">Hash Hunt complete. Final score: {hashScore + (hashChoice === hashChallenge.answer ? hashHintShown ? 75 : 100 : 0)} / {slide.hashGame.length * 100} points.</p>}</div>}
            </div></ActivityFrame> : slide.mfaGame ? <ActivityFrame title="MFA Shield" status={`Round ${mfaRound + 1} / ${slide.mfaGame.length} · ${mfaScore} / ${slide.mfaGame.length * 100} pts`}><div className="hash-game">
              <div className="hash-game-context"><span>Sign-in alert</span><p>{mfaChallenge?.context}</p></div>
              <p className="scenario-label">{mfaChallenge?.prompt}</p>
              <div className="hash-game-choices">{mfaChallenge?.choices.map((choice, index) => <button className={`choice ${mfaChoice === index ? "selected" : ""}`} disabled={mfaSubmitted} key={choice} onClick={() => setMfaChoice(index)} type="button"><span className="hash-choice-letter">{String.fromCharCode(65 + index)}</span>{choice}</button>)}</div>
              {!mfaSubmitted && <div className="hash-game-actions"><button className="button button-dark" disabled={mfaChoice === null} onClick={submitMfaAnswer} type="button">Lock it in <span aria-hidden="true">&#8594;</span></button></div>}
              {mfaSubmitted && mfaChallenge && <div className={`hash-game-result ${mfaChoice === mfaChallenge.answer ? "correct" : ""}`}><strong>{mfaChoice === mfaChallenge.answer ? "Shield held!" : "The account needs a safer choice."}</strong><p>{mfaChoice === mfaChallenge.answer ? `${mfaChallenge.explanation} You earned 100 points.` : `Best answer: ${String.fromCharCode(65 + mfaChallenge.answer)}. ${mfaChallenge.explanation}`}</p>{mfaRound < slide.mfaGame.length - 1 ? <button className="button button-light" onClick={nextMfaRound} type="button">Next alert <span aria-hidden="true">&#8594;</span></button> : <p className="hash-game-finished">MFA Shield complete. Final score: {mfaScore + (mfaChoice === mfaChallenge.answer ? 100 : 0)} / {slide.mfaGame.length * 100} points.</p>}</div>}
            </div></ActivityFrame> : slide.passwordGame ? <ActivityFrame title="Password Detective" status={`Example ${passwordRound + 1} / ${slide.passwordGame.length} · ${passwordScore} / ${slide.passwordGame.length * 100} pts`}><div className="password-game">
              <p className="scenario-label">Guess the weak password from the hint</p>
              <p className="password-game-round">Example {passwordRound + 1} of {slide.passwordGame.length}</p>
              <div className="password-hint"><span>Hint</span><strong>{passwordChallenge?.hint}</strong></div>
              <label className="password-guess-label" htmlFor="password-guess">Your guess</label>
              <div className="password-guess-row">
                <input id="password-guess" value={passwordGuess} onChange={(event) => setPasswordGuess(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") checkPasswordGuess(); }} placeholder="Type a guess" autoComplete="off" />
                <button className="button button-dark" onClick={checkPasswordGuess} type="button">Check</button>
              </div>
              <button className="text-link password-reveal" onClick={revealPassword} type="button">Show the example <span aria-hidden="true">&#8594;</span></button>
              {passwordResult && <p className={`feedback ${passwordResult === "correct" ? "correct" : ""}`}>{passwordResult === "correct" ? `Correct: “${passwordChallenge?.password}” is a common weak password. ${passwordChallenge?.explanation}` : passwordResult === "revealed" ? `The example is “${passwordChallenge?.password}.” ${passwordChallenge?.explanation}` : "Not quite. Use the hint, then try again. These examples are for learning only and should never be used as real passwords."}</p>}
              {(passwordResult === "correct" || passwordResult === "revealed") && passwordRound < slide.passwordGame.length - 1 && <button className="button button-light" onClick={nextPasswordRound} type="button">Next example <span aria-hidden="true">&#8594;</span></button>}
            </div></ActivityFrame> : slide.choices ? <div className="scenario-check"><p className="scenario-label">Choose the safest answer</p>{slide.choices.map((choice, index) => <button className={`choice ${selectedChoice === index ? "selected" : ""}`} key={choice} onClick={() => setSelectedChoice(index)} type="button">{choice}<span aria-hidden="true">&#8594;</span></button>)}{selectedChoice !== null && <p className={`feedback ${slide.correctChoice === selectedChoice ? "correct" : ""}`}>{slide.correctChoice === selectedChoice ? slide.feedback : slide.incorrectFeedback ?? "Not quite. Look for a choice that protects the secret and makes the account harder to guess."}</p>}</div> : <div className="lesson-callout"><span>{slide.prompt}</span><strong>{slide.answer}</strong></div>}
          </div>
          <div className="slide-controls">
            <button className="slide-arrow" disabled={activeSlide === 0} onClick={() => changeSlide(activeSlide - 1)} type="button" aria-label="Previous slide">&#8592;</button>
            <div className="progress-dots" aria-label={`Slide ${activeSlide + 1} of ${slides.length}`}>{slides.map((item, index) => <span className={index === activeSlide ? "current" : ""} key={item.number} />)}</div>
            <button className="slide-arrow" disabled={activeSlide === slides.length - 1 || !lessonProgress.completedSlideIndexes.includes(activeSlide)} onClick={() => changeSlide(activeSlide + 1)} type="button" aria-label="Next slide">&#8594;</button>
          </div>
          <div className="lesson-actions"><div className="lesson-completion" aria-live="polite">
            <button className="button button-dark" disabled={savingSlide || lessonProgress.loading || !lessonProgress.ready || (lessonProgress.completedSlideIndexes.includes(activeSlide) && activeSlide === slides.length - 1)} onClick={completeCurrentSlide} type="button">
              {savingSlide ? "Saving page..." : lessonProgress.completedSlideIndexes.includes(activeSlide) ? activeSlide === slides.length - 1 ? "Lesson pages complete" : "Next page" : "Mark page read & continue"}
              <span aria-hidden="true">&#8594;</span>
            </button>
            {lessonProgress.error && <p className="form-error">{lessonProgress.error}</p>}
            {!lessonProgress.ready && !lessonProgress.loading && <button className="text-link" onClick={lessonProgress.retry} type="button">Retry progress check</button>}
            {!lessonProgress.signedIn && !lessonProgress.loading && <p className="lesson-progress-note">Guest progress lasts for this tab session. Sign in to save it.</p>}
            {lessonProgress.isComplete && <strong>Lesson complete. Practice is unlocked.</strong>}
          </div><div className="lesson-next-actions">
            {assessmentHref && (lessonProgress.isComplete ? <Link className="button button-light" href={assessmentHref}>{assessmentLabel} <span aria-hidden="true">&#8594;</span></Link> : <span className="locked-assessment"><span aria-hidden="true">&#128274;</span> Complete all pages to unlock the quiz</span>)}
            {challengeSlug && (lessonProgress.isComplete ? <Link className="button button-primary" href={`/challenges/${challengeSlug}`}>Try the challenge <span aria-hidden="true">&#8594;</span></Link> : <span className="locked-assessment"><span aria-hidden="true">&#128274;</span> Complete all pages to unlock the challenge</span>)}
            {nextChallengeHref && nextChallengeTitle && activeSlide === slides.length - 1 && lessonProgress.isComplete && <Link className="text-link" href={nextChallengeHref}>Next: {nextChallengeTitle} <span aria-hidden="true">&#8594;</span></Link>}
          </div></div>
        </section>
      </div>
    </main>
  );
}