"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ChallengeResponse = {
  challenge: {
    slug: string;
    title: string;
    category: string;
    gradeBand: string;
    points: number;
    lessonPath: string;
  };
  activity: {
    prompt: string;
    choices: string[];
    hint: string;
  };
};

type SubmissionResult = {
  correct: boolean;
  explanation: string;
  saved: boolean;
};

export default function ChallengeActivity({ slug }: { slug: string }) {
  const [challenge, setChallenge] = useState<ChallengeResponse | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [hintUsed, setHintUsed] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/challenges/${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then(async (response) => {
        const data = (await response.json()) as ChallengeResponse & { error?: string };
        if (!response.ok) throw new Error(data.error ?? "Could not load this challenge.");
        if (active) setChallenge(data);
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load this challenge.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  async function submitAnswer() {
    if (selectedChoice === null || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch(`/api/challenges/${encodeURIComponent(slug)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ choice: selectedChoice, hintUsed }),
      });
      const data = (await response.json()) as SubmissionResult & { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Could not submit this answer.");
      setResult(data);
    } catch (cause: unknown) {
      setError(cause instanceof Error ? cause.message : "Could not submit this answer.");
    } finally {
      setSubmitting(false);
    }
  }

  function tryAgain() {
    setSelectedChoice(null);
    setResult(null);
  }

  if (loading) return <main className="inner-page"><div className="inner-content narrow"><p className="section-kicker">Challenge loading</p><h1>Preparing<br /><em>your quest.</em></h1></div></main>;
  if (!challenge) return <main className="inner-page"><div className="inner-content narrow"><p className="section-kicker">Challenge unavailable</p><h1>We could not load<br /><em>this activity.</em></h1><p className="form-error">{error}</p><Link className="button button-dark" href="/challenges">Back to challenges</Link></div></main>;

  return <main className="inner-page quiz-page">
    <header className="inner-header">
      <Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link>
      <Link className="text-link" href="/challenges">Back to challenges <span aria-hidden="true">&#8592;</span></Link>
    </header>
    <div className="quiz-content">
      <div className="quiz-intro">
        <div><p className="section-kicker">Grade {challenge.challenge.gradeBand} · Challenge</p><h1>{challenge.challenge.title}<br /><em>mission.</em></h1></div>
        <p className="inner-lede">{challenge.challenge.category} · Earn {challenge.challenge.points} points by choosing a safe response.</p>
      </div>
      <section className="quiz-card" aria-labelledby="challenge-prompt">
        <p className="quiz-category">Read the situation</p>
        <h2 id="challenge-prompt">{challenge.activity.prompt}</h2>
        <div className="quiz-choices">
          {challenge.activity.choices.map((choice, index) => <button className={`quiz-choice ${selectedChoice === index ? "selected" : ""}`} disabled={result !== null} key={choice} onClick={() => setSelectedChoice(index)} type="button"><span className="choice-letter">{String.fromCharCode(65 + index)}</span><span>{choice}</span></button>)}
        </div>
        {!result && <div className="challenge-actions">
          <button className="text-link" onClick={() => setHintUsed(true)} type="button">Need a hint?</button>
          {hintUsed && <p className="hash-game-hint"><strong>Hint:</strong> {challenge.activity.hint}</p>}
          <button className="button button-dark" disabled={selectedChoice === null || submitting} onClick={submitAnswer} type="button">{submitting ? "Checking..." : "Submit answer"} <span aria-hidden="true">&#8594;</span></button>
        </div>}
        {result && <div className={`hash-game-result ${result.correct ? "correct" : ""}`} aria-live="polite">
          <strong>{result.correct ? "Challenge complete!" : "Not quite. Review the clue and try again."}</strong>
          <p>{result.explanation}</p>
          <p className="quiz-save-status">{result.saved ? "Attempt saved to your explorer log." : "This guest attempt was not saved. Sign in to keep your progress."}</p>
          <div className="result-actions">
            {!result.correct && <button className="button button-light" onClick={tryAgain} type="button">Try again</button>}
            {result.correct && <Link className="button button-primary" href="/progress">View progress <span aria-hidden="true">&#8594;</span></Link>}
            <Link className="text-link" href={challenge.challenge.lessonPath}>Return to lesson</Link>
          </div>
        </div>}
        {error && <p className="form-error" role="alert">{error}</p>}
      </section>
    </div>
  </main>;
}
