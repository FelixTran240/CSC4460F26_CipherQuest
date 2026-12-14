import type { Course } from "./course-data";

type CourseAlignment = {
  cyberOrg: string;
  csta: string;
  gradeRationale: string;
  pageCorrelation: string;
  rationale: string;
};

export const courseAlignment: Record<Course["slug"], CourseAlignment> = {
  passwords: {
    cyberOrg: "Security — authentication and password practices",
    csta: "Systems & Security — protecting accounts and private information",
    gradeRationale:
      "Grade 2 is the intended starting point because the lesson uses familiar keys and everyday account choices to teach privacy, unique passwords, and asking a trusted adult for help. It keeps the main decisions concrete rather than requiring students to understand advanced authentication systems.",
    pageCorrelation:
      "Pages 1–7 introduce passwords as keys, build memorable passphrases, avoid personal clues, keep accounts unique, and protect secrets. Pages 8–10 let students practice choosing a stronger secret, responding to a password request, and spotting commonly guessed passwords. Those examples directly reinforce the objective of choosing and protecting a private passphrase.",
    rationale:
      "Learners compare stronger and weaker password choices, avoid personal clues, and practice keeping credentials private.",
  },
  "social-engineering": {
    cyberOrg: "Digital Citizenship and Security — suspicious messages and social engineering",
    csta: "Computing & Society and Systems & Security — responsible communication and account safety",
    gradeRationale:
      "Grade 4 is the intended target because learners can compare a sender's words and requests, recognize emotional pressure, and rehearse a repeatable safe-response routine. The familiar message scenarios make the people-and-technology connection understandable without relying on advanced technical knowledge.",
    pageCorrelation:
      "Pages 2–7 connect trust, urgency, secrecy, and impersonation to the Pause–Inspect–Act routine and reporting. Pages 8–13 apply those ideas to password threats, prizes, ordinary reminders, account alerts, and familiar-name impersonation. The examples show how to identify warning signs and verify or report a request, matching the learning objective.",
    rationale:
      "Learners identify urgency, impersonation, secrecy, and unusual requests, then practice pausing, verifying, and reporting.",
  },
  "multi-factor-authentication": {
    cyberOrg: "Security — authentication and layered account protection",
    csta: "Systems & Security — authentication and protecting access",
    gradeRationale:
      "Grade 5 is the intended target because students can build on password-safety knowledge to reason about a second sign-in proof, distinguish types of proof, and make decisions from realistic prompts. Guided scenarios keep the abstract idea of layered protection tied to actions students can take.",
    pageCorrelation:
      "Pages 1–3 explain the second proof, the kinds of proof, and how an extra check limits harm when a password is exposed. Page 4 and pages 5–11 ask learners to approve only recognized sign-ins, protect codes, use official setup paths, and plan for recovery. These pages connect layered authentication to the safe decisions named in the objective.",
    rationale:
      "Learners describe different proofs used at sign-in and practice denying unexpected prompts while protecting one-time codes.",
  },
  networks: {
    cyberOrg: "Computing Systems and Security — networked devices and safer connections",
    csta: "Systems & Security — how connected systems communicate and are protected",
    gradeRationale:
      "Grade 6 is the intended target because the lesson asks students to follow a multi-step information journey and distinguish the roles of routers, packets, DNS, and HTTPS. The sequence moves from concrete connected devices to system vocabulary, then applies that understanding to a safer-connection scenario.",
    pageCorrelation:
      "Pages 1–5 introduce connected devices, routers, packets, DNS, and HTTPS; page 6 applies those concepts to choosing a trusted Wi-Fi network; page 7 asks learners to trace the whole journey. This progression ties the systems concepts to both the explanatory and safer-connection parts of the objective.",
    rationale:
      "Learners explain the roles of routers, packets, DNS, and HTTPS, then apply that understanding to an unfamiliar Wi-Fi scenario.",
  },
  encryption: {
    cyberOrg: "Security — encryption and protecting information",
    csta: "Systems & Security and Data & Analysis — data protection and integrity",
    gradeRationale:
      "Grade 7 is the intended target because students compare two abstract data-protection processes, reason about one-way versus reversible transformations, and apply evidence such as digests and salts. The smoothie analogy and fictional examples scaffold the technical vocabulary before students explain its limits.",
    pageCorrelation:
      "The “Encryption protects meaning” and “Hashing makes a fingerprint” pages establish the core comparison; the hash lab and pages on consistency, fixed length, one-way design, collisions, passwords, salts, and integrity checks extend it with concrete examples. The Hash Hunt and final checks ask students to apply the distinction and explain what a hash can and cannot prove, matching the learning objective.",
    rationale:
      "Learners distinguish encryption from hashing and use fictional digests to reason about data integrity, salts, and safe password storage.",
  },
};
