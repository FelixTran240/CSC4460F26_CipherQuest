import { challengeData } from "./challenge-data";

export type QuizAttemptInput = {
  slug: unknown;
  score: unknown;
  maxScore: unknown;
  answers: unknown;
};

export type ValidQuizAttempt = {
  challenge: (typeof challengeData)[number];
  score: number;
  maxScore: number;
  answers: number[];
};

export function validateQuizAttempt(body: QuizAttemptInput): ValidQuizAttempt | null {
  const challenge = typeof body.slug === "string" ? challengeData.find((item) => item.slug === body.slug) : undefined;
  const score = typeof body.score === "number" && Number.isFinite(body.score) ? Math.round(body.score) : -1;
  const maxScore = typeof body.maxScore === "number" && Number.isFinite(body.maxScore) ? Math.round(body.maxScore) : -1;
  const answers = Array.isArray(body.answers) && body.answers.every((answer): answer is number => Number.isInteger(answer)) ? body.answers : null;

  if (!challenge || score < 0 || maxScore < 1 || score > maxScore || !answers) return null;
  return { challenge, score, maxScore, answers };
}

export function quizPassThreshold(slug: string): number {
  return slug === "helpful-stranger" ? 0.8 : 0.75;
}

export function quizPassed(slug: string, score: number, maxScore: number): boolean {
  return score / maxScore >= quizPassThreshold(slug);
}
