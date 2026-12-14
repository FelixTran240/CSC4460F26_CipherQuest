"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  getNextLearningStep,
  getTopicsToReview,
  type DashboardCourse,
} from "@/lib/student-dashboard";

type ProgressItem = {
  id: string;
  completed: boolean;
  score: number;
  challenge: { title: string; category: string; slug: string };
};
type CourseProgress = DashboardCourse & {
  percentage: number;
};
type QuizAttempt = {
  id: string;
  score: number;
  maxScore: number;
  passed: boolean;
  createdAt: string;
  challenge: { title: string; slug: string };
};
type ChallengeAttempt = {
  id: string;
  correct: boolean;
  createdAt: string;
  challenge: { title: string; slug: string };
};
type Student = { displayName: string; gradeBand: string };

function PageHeader({ children }: { children: ReactNode }) {
  return (
    <header className="inner-header">
      <Link className="brand" href="/">
        <span className="brand-mark">CQ</span>
        <span>CipherQuest</span>
      </Link>
      {children}
    </header>
  );
}

function BackHomeLink() {
  return (
    <Link className="text-link" href="/">
      Back home <span aria-hidden="true">&#8592;</span>
    </Link>
  );
}

export default function ProgressPage() {
  const [student, setStudent] = useState<Student | null>(null);
  const [progress, setProgress] = useState<ProgressItem[]>([]);
  const [courses, setCourses] = useState<CourseProgress[]>([]);
  const [attempts, setAttempts] = useState<QuizAttempt[]>([]);
  const [challengeAttempts, setChallengeAttempts] = useState<ChallengeAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [loadVersion, setLoadVersion] = useState(0);
  const [signOutError, setSignOutError] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    async function loadDashboard() {
      setLoading(true);
      setLoadError("");
      try {
        const [progressResponse, courseResponse] = await Promise.all([
          fetch("/api/progress", { cache: "no-store" }),
          fetch("/api/course-progress", { cache: "no-store" }),
        ]);
        if (progressResponse.status === 401) {
          if (active) setStudent(null);
          return;
        }
        if (!progressResponse.ok || !courseResponse.ok) {
          throw new Error("Could not load your saved progress.");
        }

        const [progressData, courseData] = await Promise.all([
          progressResponse.json(),
          courseResponse.json(),
        ]);
        if (!active) return;
        setStudent(progressData.student);
        setProgress(progressData.progress);
        setAttempts(progressData.attempts ?? []);
        setChallengeAttempts(progressData.challengeAttempts ?? []);
        setCourses(courseData.courses);
      } catch (error) {
        console.error("Student dashboard failed to load", error);
        if (active) setLoadError("We could not load your progress. Please try again.");
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadDashboard();
    return () => {
      active = false;
    };
  }, [loadVersion]);

  async function signOut() {
    setSignOutError("");
    try {
      const response = await fetch("/api/auth/session", { method: "DELETE" });
      if (!response.ok) throw new Error(`Sign out failed (${response.status}).`);
      router.push("/login");
    } catch (error) {
      console.error("Sign out failed", error);
      setSignOutError("Could not sign out. Please try again.");
    }
  }

  async function deleteAccount(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDeleting(true);
    setDeleteError("");
    try {
      const response = await fetch("/api/auth/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: deletePassword, confirmation: deleteConfirmation }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(data.error ?? "Unable to delete your account.");
      router.replace("/");
    } catch (error) {
      console.error("Account deletion failed", error);
      setDeleteError(error instanceof Error ? error.message : "Unable to delete your account.");
    } finally {
      setDeleting(false);
    }
  }

  const completedChallenges = progress.filter((item) => item.completed);
  const nextStep = getNextLearningStep(courses, attempts, progress);
  const topicsToReview = getTopicsToReview(courses, attempts, challengeAttempts, progress);
  const bestScores = attempts.reduce<Record<string, number>>((best, attempt) => {
    best[attempt.challenge.slug] = Math.max(
      best[attempt.challenge.slug] ?? 0,
      attempt.score,
    );
    return best;
  }, {});

  if (loading) {
    return (
      <main className="inner-page">
        <PageHeader>
          <BackHomeLink />
        </PageHeader>
        <div className="inner-content narrow">
          <p className="section-kicker">Your explorer log</p>
          <h1>
            Loading
            <br />
            <em>your progress.</em>
          </h1>
        </div>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="inner-page">
        <PageHeader>
          <BackHomeLink />
        </PageHeader>
        <div className="inner-content narrow">
          <p className="section-kicker">Your explorer log</p>
          <h1>
            Progress
            <br />
            <em>is unavailable.</em>
          </h1>
          <p className="inner-lede" role="alert">{loadError}</p>
          <button
            className="button button-dark"
            onClick={() => setLoadVersion((version) => version + 1)}
            type="button"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  if (!student) {
    return (
      <main className="inner-page">
        <PageHeader>
          <BackHomeLink />
        </PageHeader>
        <div className="inner-content narrow">
          <p className="section-kicker">Your explorer log</p>
          <h1>
            Sign in to
            <br />
            <em>track progress.</em>
          </h1>
          <p className="inner-lede">
            Create an account or sign in to save completed challenges to your
            explorer log.
          </p>
          <Link className="button button-dark" href="/login">
            Sign in <span aria-hidden="true">&#8594;</span>
          </Link>
          <p><Link className="privacy-link" href="/privacy">Read our privacy information</Link></p>
        </div>
      </main>
    );
  }

  return (
    <main className="inner-page">
      <PageHeader>
        <div className="progress-header-actions">
          <BackHomeLink />
          <span className="student-greeting">
            {student.displayName} · {student.gradeBand}
          </span>
          <button className="text-link" onClick={signOut} type="button">
            Sign out
          </button>
        </div>
      </PageHeader>
      {signOutError && <p className="form-error" role="alert">{signOutError}</p>}
      <div className="inner-content narrow">
        <p className="section-kicker">Your explorer log</p>
        <h1>
          Small steps.
          <br />
          <em>Real progress.</em>
        </h1>
        <div className="progress-summary">
          <strong>{completedChallenges.length}</strong>
          <span>
            challenges complete
            <br />
            <small>
              {completedChallenges.length === 0 ? "Ready for your first one?" : "Keep exploring."}
            </small>
          </span>
        </div>

        <section className="dashboard-step" aria-labelledby="next-step-title">
          <p className="section-kicker">Your next step</p>
          {nextStep ? (
            <>
              <h2 id="next-step-title">
                {nextStep.stage === "lesson" && "Continue your lesson"}
                {nextStep.stage === "quiz" && "Check what you learned"}
                {nextStep.stage === "challenge" && "Put your skills to work"}
              </h2>
              <p>
                {nextStep.course.title} · Grade {nextStep.course.grade} ·{" "}
                {nextStep.course.topic}
              </p>
              <Link className="button button-primary" href={nextStep.href}>
                {nextStep.stage === "lesson" ? "Continue learning" : nextStep.stage === "quiz" ? "Take the quiz" : "Try the challenge"}
                {" "}<span aria-hidden="true">&#8594;</span>
              </Link>
            </>
          ) : (
            <>
              <h2 id="next-step-title">You’re all caught up!</h2>
              <p>Explore another course or revisit a topic to keep learning.</p>
              <Link className="button button-primary" href="/courses">
                Browse courses <span aria-hidden="true">&#8594;</span>
              </Link>
            </>
          )}
        </section>

        <section className="course-progress-list" aria-labelledby="review-topics-title">
          <p className="section-kicker" id="review-topics-title">Topics to revisit</p>
          {topicsToReview.length === 0 ? (
            <p className="inner-lede">
              No topics need extra review yet. We’ll suggest one here if a quiz or challenge needs another try.
            </p>
          ) : (
            <div className="dashboard-review-list">
              {topicsToReview.map(({ course, reasons }) => (
                <article className="dashboard-review-item" key={course.slug}>
                  <div>
                    <strong>{course.topic}</strong>
                    <small>
                      {course.title} · Revisit after{" "}
                      {reasons.map((reason) => reason === "quiz" ? "a quiz attempt" : "a challenge attempt").join(" and ")}
                    </small>
                  </div>
                  <Link className="text-link" href={course.lessonPath}>
                    Review this lesson <span aria-hidden="true">&#8594;</span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="course-progress-list">
          <p className="section-kicker">Course progress</p>
          {courses.map((course) => (
            <div className="course-progress-row" key={course.slug}>
              <div>
                <strong>{course.title}</strong>
                <span>
                  {course.completedSlides} of {course.totalSlides} pages ·{" "}
                  {course.percentage}%
                </span>
                <Link className="text-link" href={course.lessonPath}>
                  Continue learning <span aria-hidden="true">&#8594;</span>
                </Link>
              </div>
              <div
                className="course-progress-track"
                role="progressbar"
                aria-label={`${course.title} lesson progress`}
                aria-valuenow={course.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <i style={{ width: `${course.percentage}%` }} />
              </div>
            </div>
          ))}
        </section>

        {completedChallenges.length === 0 ? (
          <div className="empty-state">
            <span>&#9733;</span>
            <h2>Your quest log is waiting.</h2>
            <p>Complete a challenge to see your skills here.</p>
            <Link className="button button-primary" href="/challenges">
              Find a challenge <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        ) : (
          <div className="completed-list">
            {completedChallenges.map((item) => (
              <article className="completed-row" key={item.id}>
                <span>&#10003;</span>
                <div>
                  <strong>{item.challenge.title}</strong>
                  <small>
                    {item.challenge.category} · Score {item.score}
                  </small>
                </div>
              </article>
            ))}
          </div>
        )}

        <section className="course-progress-list">
          <p className="section-kicker">Quiz attempts</p>
          {attempts.length === 0 ? (
            <p className="inner-lede">
              Complete a quiz to build your attempt history.
            </p>
          ) : (
            attempts.map((attempt) => (
              <article className="completed-row" key={attempt.id}>
                <span>{attempt.passed ? "✓" : "!"}</span>
                <div>
                  <strong>{attempt.challenge.title}</strong>
                  <small>
                    {attempt.score}/{attempt.maxScore} · Best{" "}
                    {bestScores[attempt.challenge.slug]}/{attempt.maxScore} ·{" "}
                    {attempt.passed ? "Passed" : "Needs review"} ·{" "}
                    {new Date(attempt.createdAt).toLocaleDateString()}
                  </small>
                </div>
              </article>
            ))
          )}
        </section>

        <section className="course-progress-list">
          <p className="section-kicker">Challenge attempts</p>
          {challengeAttempts.length === 0 ? (
            <p className="inner-lede">
              Try a challenge to build your challenge history.
            </p>
          ) : (
            challengeAttempts.map((attempt) => (
              <article className="completed-row" key={attempt.id}>
                <span>{attempt.correct ? "✓" : "!"}</span>
                <div>
                  <strong>{attempt.challenge.title}</strong>
                  <small>
                    {attempt.correct ? "Completed" : "Try again"} ·{" "}
                    {new Date(attempt.createdAt).toLocaleDateString()}
                  </small>
                </div>
              </article>
            ))
          )}
        </section>

        <section className="dashboard-account" aria-labelledby="account-controls-title">
          <p className="section-kicker">Privacy & account</p>
          <h2 id="account-controls-title">Your account, your choice.</h2>
          <p>
            <Link className="privacy-link" href="/privacy">
              Review privacy and data-retention information
            </Link>
          </p>
          <button
            className="text-link delete-account-toggle"
            type="button"
            aria-expanded={deleteOpen}
            aria-controls="delete-account-form"
            onClick={() => {
              setDeleteOpen((open) => !open);
              setDeleteError("");
            }}
          >
            {deleteOpen ? "Cancel account deletion" : "Delete my account"}
          </button>
          {deleteOpen && (
            <form id="delete-account-form" className="account-delete-form" onSubmit={deleteAccount}>
              <p>This permanently deletes your account and saved learning progress. Enter your password and type DELETE to confirm.</p>
              <label>
                Password
                <input
                  type="password"
                  autoComplete="current-password"
                  required
                  value={deletePassword}
                  onChange={(event) => setDeletePassword(event.target.value)}
                />
              </label>
              <label>
                Type DELETE to confirm
                <input
                  type="text"
                  autoComplete="off"
                  required
                  value={deleteConfirmation}
                  onChange={(event) => setDeleteConfirmation(event.target.value)}
                />
              </label>
              {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
              <button
                className="button button-danger"
                type="submit"
                disabled={deleting || deleteConfirmation !== "DELETE"}
              >
                {deleting ? "Deleting account…" : "Permanently delete account"}
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
