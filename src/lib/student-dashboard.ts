export type DashboardCourse = {
  slug: string;
  title: string;
  topic: string;
  grade: string;
  lessonPath: string;
  quizPath: string;
  challengeSlug: string;
  completedSlides: number;
  totalSlides: number;
};

export type DashboardQuizAttempt = {
  passed: boolean;
  challenge: { slug: string };
};

export type DashboardChallengeAttempt = {
  correct: boolean;
  challenge: { slug: string };
};

export type DashboardChallengeProgress = {
  completed: boolean;
  challenge: { slug: string };
};

export type LearningStep = {
  course: DashboardCourse;
  stage: "lesson" | "quiz" | "challenge";
  href: string;
};

export type ReviewTopic = {
  course: DashboardCourse;
  reasons: ("quiz" | "challenge")[];
};

export function getNextLearningStep(
  courses: DashboardCourse[],
  quizAttempts: DashboardQuizAttempt[],
  challengeProgress: DashboardChallengeProgress[],
): LearningStep | null {
  const completedChallenges = new Set(
    challengeProgress.filter((item) => item.completed).map((item) => item.challenge.slug),
  );
  const passedQuizzes = new Set(
    quizAttempts.filter((attempt) => attempt.passed).map((attempt) => attempt.challenge.slug),
  );

  for (const course of courses) {
    if (course.completedSlides < course.totalSlides) {
      return { course, stage: "lesson", href: course.lessonPath };
    }
    if (!passedQuizzes.has(course.challengeSlug)) {
      return { course, stage: "quiz", href: course.quizPath };
    }
    if (!completedChallenges.has(course.challengeSlug)) {
      return { course, stage: "challenge", href: `/challenges/${course.challengeSlug}` };
    }
  }

  return null;
}

export function getTopicsToReview(
  courses: DashboardCourse[],
  quizAttempts: DashboardQuizAttempt[],
  challengeAttempts: DashboardChallengeAttempt[],
  challengeProgress: DashboardChallengeProgress[],
): ReviewTopic[] {
  const passedQuizzes = new Set(
    quizAttempts.filter((attempt) => attempt.passed).map((attempt) => attempt.challenge.slug),
  );
  const failedQuizzes = new Set(
    quizAttempts.filter((attempt) => !attempt.passed).map((attempt) => attempt.challenge.slug),
  );
  const failedChallenges = new Set(
    challengeAttempts.filter((attempt) => !attempt.correct).map((attempt) => attempt.challenge.slug),
  );
  const completedChallenges = new Set(
    challengeProgress.filter((item) => item.completed).map((item) => item.challenge.slug),
  );

  return courses.flatMap((course) => {
    const reasons: ReviewTopic["reasons"] = [];
    if (failedQuizzes.has(course.challengeSlug) && !passedQuizzes.has(course.challengeSlug)) {
      reasons.push("quiz");
    }
    if (failedChallenges.has(course.challengeSlug) && !completedChallenges.has(course.challengeSlug)) {
      reasons.push("challenge");
    }
    return reasons.length > 0 ? [{ course, reasons }] : [];
  });
}
