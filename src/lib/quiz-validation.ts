import { challengeData } from "./challenge-data";

export type ValidQuizAttempt = {
  challenge: (typeof challengeData)[number];
  score: number;
  maxScore: number;
  answers: number[];
};

const answerKeys: Record<string, readonly number[]> = {
  "password-pantry": [1, 1, 2, 1, 2, 0, 1, 1],
  "helpful-stranger": [1, 1, 1, 0, 0, 2, 0, 1],
  "second-lock": [0, 1, 2, 1, 0, 0, 1, 1],
  "packet-path": [0, 1, 0, 1, 1, 2],
  "hash-hunt": [1, 0, 0, 0, 1],
};

export function validateQuizAttempt(body: unknown): ValidQuizAttempt | null {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return null;
  const { slug, answers } = body as { slug?: unknown; answers?: unknown };
  const challenge = typeof slug === "string" ? challengeData.find((item) => item.slug === slug) : undefined;
  const answerKey = typeof slug === "string" ? answerKeys[slug] : undefined;
  if (!challenge || !answerKey || !Array.isArray(answers) || answers.length !== answerKey.length) return null;
  if (!answers.every((answer): answer is number => Number.isInteger(answer) && answer >= 0 && answer <= 2)) return null;

  const score = answers.reduce((total, answer, index) => total + (answer === answerKey[index] ? 1 : 0), 0);
  return { challenge, score, maxScore: answerKey.length, answers };
}

export function quizPassThreshold(slug: string): number {
  return slug === "helpful-stranger" ? 0.8 : 0.75;
}

export function quizPassed(slug: string, score: number, maxScore: number): boolean {
  return score / maxScore >= quizPassThreshold(slug);
}
