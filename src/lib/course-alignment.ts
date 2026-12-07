import type { Course } from "./course-data";

type CourseAlignment = {
  cyberOrg: string;
  csta: string;
  rationale: string;
};

export const courseAlignment: Record<Course["slug"], CourseAlignment> = {
  passwords: {
    cyberOrg: "Security — authentication and password practices",
    csta: "Systems & Security — protecting accounts and private information",
    rationale:
      "Learners compare stronger and weaker password choices, avoid personal clues, and practice keeping credentials private.",
  },
  "social-engineering": {
    cyberOrg: "Digital Citizenship and Security — suspicious messages and social engineering",
    csta: "Computing & Society and Systems & Security — responsible communication and account safety",
    rationale:
      "Learners identify urgency, impersonation, secrecy, and unusual requests, then practice pausing, verifying, and reporting.",
  },
  "multi-factor-authentication": {
    cyberOrg: "Security — authentication and layered account protection",
    csta: "Systems & Security — authentication and protecting access",
    rationale:
      "Learners describe different proofs used at sign-in and practice denying unexpected prompts while protecting one-time codes.",
  },
  networks: {
    cyberOrg: "Computing Systems and Security — networked devices and safer connections",
    csta: "Systems & Security — how connected systems communicate and are protected",
    rationale:
      "Learners explain the roles of routers, packets, DNS, and HTTPS, then apply that understanding to an unfamiliar Wi-Fi scenario.",
  },
  encryption: {
    cyberOrg: "Security — encryption and protecting information",
    csta: "Systems & Security and Data & Analysis — data protection and integrity",
    rationale:
      "Learners distinguish encryption from hashing and use fictional digests to reason about data integrity, salts, and safe password storage.",
  },
};
