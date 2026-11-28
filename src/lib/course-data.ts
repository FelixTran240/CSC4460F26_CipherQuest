export const courseData = [
  {
    slug: "passwords",
    title: "Password power",
    topic: "Passwords and passphrases",
    grade: "2",
    module: "01",
    lessonPath: "/courses/passwords",
    quizPath: "/courses/passwords/quiz",
    challengeSlug: "password-pantry",
    activityTitle: "Password Detective",
    activityType: "password",
    color: "mint",
    difficulty: "Starter",
    points: 100,
    description: "Build memorable passphrases and protect each account with a private key.",
  },
  {
    slug: "social-engineering",
    title: "Social engineering",
    topic: "Social engineering",
    grade: "4",
    module: "01",
    lessonPath: "/courses/social-engineering",
    quizPath: "/courses/social-engineering/quiz",
    challengeSlug: "helpful-stranger",
    activityTitle: "Inbox Detective",
    activityType: "inbox",
    color: "peach",
    difficulty: "Starter",
    points: 100,
    description: "Spot pressure, impersonation, and phishing clues before you respond.",
  },
  {
    slug: "multi-factor-authentication",
    title: "The second lock",
    topic: "Multi-factor authentication",
    grade: "5",
    module: "01",
    lessonPath: "/courses/multi-factor-authentication",
    quizPath: "/courses/multi-factor-authentication/quiz",
    challengeSlug: "second-lock",
    activityTitle: "MFA Shield",
    activityType: "mfa",
    color: "blue",
    difficulty: "Growing",
    points: 150,
    description: "Use a second proof safely and protect sign-in prompts and one-time codes.",
  },
  {
    slug: "encryption",
    title: "Intro to encryption",
    topic: "Encryption and hashing",
    grade: "7",
    module: "01",
    lessonPath: "/courses/encryption",
    quizPath: "/courses/encryption/quiz",
    challengeSlug: "hash-hunt",
    activityTitle: "Hash Hunt",
    activityType: "hash",
    color: "lavender",
    difficulty: "Growing",
    points: 150,
    description: "Compare fingerprints and distinguish encryption from hashing.",
  },
] as const;

export type Course = (typeof courseData)[number];

export function getCourse(slug: string): Course {
  const course = courseData.find((item) => item.slug === slug);
  if (!course) throw new Error(`Unknown course: ${slug}`);
  return course;
}