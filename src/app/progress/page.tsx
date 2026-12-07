"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

type ProgressItem = {
  id: string;
  completed: boolean;
  score: number;
  challenge: { title: string; category: string };
};
type CourseProgress = {
  slug: string;
  title: string;
  lessonPath: string;
  percentage: number;
  completedSlides: number;
  totalSlides: number;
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
  const router = useRouter();

  useEffect(() => {
    Promise.all([fetch("/api/progress"), fetch("/api/course-progress")]).then(
      async ([progressResponse, courseResponse]) => {
        if (progressResponse.ok) {
          const data = await progressResponse.json();
          setStudent(data.student);
          setProgress(data.progress);
          setAttempts(data.attempts ?? []);
          setChallengeAttempts(data.challengeAttempts ?? []);
        }
        if (courseResponse.ok) setCourses((await courseResponse.json()).courses);
        setLoading(false);
      },
    );
  }, []);

  async function signOut() {
    await fetch("/api/auth/session", { method: "DELETE" });
    router.push("/login");
  }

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
      <div className="inner-content narrow">
        <p className="section-kicker">Your explorer log</p>
        <h1>
          Small steps.
          <br />
          <em>Real progress.</em>
        </h1>
        <div className="progress-summary">
          <strong>{progress.length}</strong>
          <span>
            challenges complete
            <br />
            <small>
              {progress.length === 0 ? "Ready for your first one?" : "Keep exploring."}
            </small>
          </span>
        </div>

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
              <div className="course-progress-track">
                <i style={{ width: `${course.percentage}%` }} />
              </div>
            </div>
          ))}
        </section>

        {progress.length === 0 ? (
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
            {progress.map((item) => (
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
      </div>
    </main>
  );
}
