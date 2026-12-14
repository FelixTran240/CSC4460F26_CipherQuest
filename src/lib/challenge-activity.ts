import { timingSafeEqual } from "node:crypto";

export type ChallengeActivity = {
  prompt: string;
  choices: readonly string[];
  hint: string;
  flagClue: string;
  correctChoice: number;
  explanation: string;
};

export const maximumFlagLength = 52;

const challengeActivities: Record<string, ChallengeActivity> = {
  "password-pantry": {
    prompt: "A new game account needs a password. Which choice is the safest habit?",
    choices: [
      "Use your pet's name and birthday so it is easy to remember.",
      "Use a long, unique passphrase and keep it private.",
      "Use the same short password as your other accounts.",
    ],
    hint: "Look for a choice that is hard to guess and is not reused.",
    flagClue: "Find the three-part password habit taught in the lesson. Join its words with underscores.",
    correctChoice: 1,
    explanation: "A long, unique passphrase is harder to guess, and keeping it private protects the account.",
  },
  "helpful-stranger": {
    prompt: "A message says your account will be deleted unless you share your password right away. What should you do?",
    choices: [
      "Reply with the password because the message sounds urgent.",
      "Pause, do not reply or use its link, and report it to a trusted adult.",
      "Forward the message to friends to ask what they think.",
    ],
    hint: "Urgency and requests for secrets are warning signs. You can verify through a trusted contact.",
    flagClue: "Find the three-step routine for handling suspicious messages. Join its words with underscores.",
    correctChoice: 1,
    explanation: "Keep passwords private, pause under pressure, and use an approved reporting path.",
  },
  "second-lock": {
    prompt: "A sign-in approval appears while you are not trying to log in. What is the safest response?",
    choices: [
      "Approve it so the alert goes away.",
      "Deny it, keep any code private, and tell a trusted adult.",
      "Send a screenshot of the prompt to the person who contacted you.",
    ],
    hint: "Only approve a sign-in you started and recognize.",
    flagClue: "Find the action the lesson recommends for a sign-in prompt you did not start.",
    correctChoice: 1,
    explanation: "An unexpected prompt may mean someone has your password. Deny it and get help.",
  },
  "packet-path": {
    prompt: "At a library, an unknown Wi-Fi network asks you to install an app before connecting. What should you do?",
    choices: [
      "Install the app because the network promises faster internet.",
      "Enter your school password to test whether the network works.",
      "Pause, ask library staff which network is approved, and avoid unexpected installs.",
    ],
    hint: "Confirm public network names with staff or another trusted source.",
    flagClue: "Find how the lesson says to confirm a public Wi-Fi network. Join the words with underscores.",
    correctChoice: 2,
    explanation: "Use a network confirmed by a trusted source. Do not install unexpected software or enter credentials into unknown prompts.",
  },
  "hash-hunt": {
    prompt: "A downloaded file's digest differs from the publisher's trusted digest. What should you conclude?",
    choices: [
      "The copy is not identical to the expected file, so pause and verify it.",
      "The file is definitely safe because it has a digest.",
      "The digest tells you exactly who changed the file.",
    ],
    hint: "A digest mismatch warns that the compared data is different; it does not identify a person.",
    flagClue: "Complete the lesson's conclusion: a digest mismatch means the data is not ____.",
    correctChoice: 0,
    explanation: "A mismatch means the data is not identical to the expected version. Verify the source before using it.",
  },
};

const challengeFlagEnvironment: Record<string, string> = {
  "password-pantry": "CIPHERQUEST_FLAG_PASSWORD_PANTRY",
  "helpful-stranger": "CIPHERQUEST_FLAG_HELPFUL_STRANGER",
  "second-lock": "CIPHERQUEST_FLAG_SECOND_LOCK",
  "packet-path": "CIPHERQUEST_FLAG_PACKET_PATH",
  "hash-hunt": "CIPHERQUEST_FLAG_HASH_HUNT",
};

export function getChallengeActivity(slug: string) {
  return challengeActivities[slug];
}

export function isValidChallengeFlag(flag: unknown): flag is string {
  return (
    typeof flag === "string" &&
    flag.length <= maximumFlagLength &&
    /^CQ\{[a-z0-9_]{1,48}\}$/.test(flag)
  );
}

export function getChallengeFlagEnvironmentVariable(slug: string) {
  return challengeFlagEnvironment[slug];
}

export function evaluateChallengeFlag(flag: string, expectedFlag: string) {
  if (!isValidChallengeFlag(flag) || !isValidChallengeFlag(expectedFlag)) return null;

  const submittedBytes = Buffer.from(flag, "utf8");
  const expectedBytes = Buffer.from(expectedFlag, "utf8");
  const correct =
    submittedBytes.length === expectedBytes.length &&
    timingSafeEqual(submittedBytes, expectedBytes);

  return {
    correct,
    explanation: correct
      ? "Flag accepted. You connected the lesson concept to the challenge."
      : "Not quite yet. Revisit the lesson clue and check the flag format.",
  };
}

export function evaluateChallengeChoice(slug: string, choice: number) {
  const activity = getChallengeActivity(slug);
  if (!activity || !Number.isInteger(choice) || choice < 0 || choice >= activity.choices.length) return null;
  return {
    correct: choice === activity.correctChoice,
    explanation: activity.explanation,
  };
}
