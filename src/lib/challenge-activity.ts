export type ChallengeActivity = {
  prompt: string;
  choices: readonly string[];
  hint: string;
  correctChoice: number;
  explanation: string;
};

const challengeActivities: Record<string, ChallengeActivity> = {
  "password-pantry": {
    prompt: "A new game account needs a password. Which choice is the safest habit?",
    choices: [
      "Use your pet's name and birthday so it is easy to remember.",
      "Use a long, unique passphrase and keep it private.",
      "Use the same short password as your other accounts.",
    ],
    hint: "Look for a choice that is hard to guess and is not reused.",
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
    correctChoice: 0,
    explanation: "A mismatch means the data is not identical to the expected version. Verify the source before using it.",
  },
};

export function getChallengeActivity(slug: string) {
  return challengeActivities[slug];
}

export function evaluateChallengeChoice(slug: string, choice: number) {
  const activity = getChallengeActivity(slug);
  if (!activity || !Number.isInteger(choice) || choice < 0 || choice >= activity.choices.length) return null;
  return {
    correct: choice === activity.correctChoice,
    explanation: activity.explanation,
  };
}
