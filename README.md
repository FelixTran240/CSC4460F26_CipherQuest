# CipherQuest

CipherQuest is a K-12 cybersecurity education web application and CSC4460
senior project. The project explores how cybersecurity concepts can be taught
to students in an approachable, age-appropriate, and interactive way.

The central idea is to make cybersecurity feel like a skill students can
practice rather than a topic they only read about. Students explore lessons,
work through realistic scenarios, and use a capture-the-flag style quest board
to build safer online habits and problem-solving skills.

## Project proposal information

| Item | Details |
| --- | --- |
| **Project title** | Cybersecurity Capture-the-Flag Platform for K-12 Students |
| **Author** | Felix Tran |
| **Advisor** | Dr. Paris Kalathas |
| **Proposal date** | August 27, 2026 |
| **Course/project** | CSC4460 Senior Project |

This README is the living technical and project document for the prototype. It
is intended to complement the formal senior project report, not replace the
report's required chapters, ethics documentation, or user-testing evidence.

The report draft is available in
[SENIOR_PROJECT_REPORT.md](./SENIOR_PROJECT_REPORT.md). It follows the sample
senior-project structure and separates implemented features from planned work
so it can be updated as the prototype grows.

The lesson-progression and scenario-challenge features are in the GitHub
project. Current local work adds student dashboard recommendations,
accessibility improvements, privacy information and account deletion, and
server-side flag configuration with rate limiting. These changes have not
been pushed or deployed. A PostgreSQL migration adds the flag rate-limit
table; it has not been applied to any database.

## Project goal

The goal of this project is to design and prototype a learning experience that
introduces cybersecurity across the K-12 grade range. The application is
intended to:

- Introduce digital safety concepts early, including privacy, trusted adults,
  safe sharing, and asking before clicking.
- Progress toward more advanced topics as students get older, such as
  phishing, networks, cryptography, Linux, web security, and incident response.
- Teach through short lessons, examples, and decision-making scenarios instead
  of relying only on lectures or definitions.
- Give students a low-pressure way to practice concepts through quests and
  challenges.
- Let students create an account and view their completed challenges and
  course progress.
- Provide a foundation that could later support teachers, classrooms,
  assignments, assessment reporting, and additional curriculum content.

This is an educational prototype, not a production security-testing platform.
Its challenges are designed to teach defensive awareness and responsible
decision-making.

## Intended users

The primary users are K-12 students with different levels of computer
experience. The planned progression is:

| Audience | Planned topics |
| --- | --- |
| **Elementary school** | Digital safety, passwords, suspicious messages, basic encoding, and online privacy |
| **Middle school** | Cryptography, phishing, password security, networking, and introductory digital forensics |
| **High school** | Web security, cryptography, Linux, networking, programming, and introductory vulnerability analysis |

The current interface represents this progression with grade-level navigation
from kindergarten through grade 12. The current lesson content is a proof of
concept for the larger curriculum.

## Relevance and contribution

Students interact with computers, smartphones, social media, online accounts,
and connected systems at increasingly young ages. Traditional cybersecurity
instruction can be difficult to engage with when it assumes substantial
technical knowledge. CipherQuest investigates whether a CTF-inspired,
challenge-based format can make introductory cybersecurity more understandable
and motivating for K-12 learners.

The project's contribution is a working educational prototype that combines:

- A grade-aware K-12 curriculum map.
- Short lessons and scenario-based learning.
- Beginner-friendly challenges and immediate explanatory feedback.
- Persistent student progress.
- A modular foundation for adding more challenges and lessons.

## LLM-assisted development

An LLM was used as a development aid to consolidate project ideas, explore
feature designs, and help iterate on application code, tests, and project
documentation. The project author reviewed and adapted suggestions, made the
final implementation decisions, and validated code changes with the project's
tests, linting, and production build. LLM assistance supports the development
process; it does not replace authorship, verification, or educator review of
the curriculum and standards connections.

## Current learning experience

The application is organized around several student-facing areas:

- **Home** - Introduces the CipherQuest concept and the K-12 learning
  pathways.
- **Courses** - Shows a curriculum map from kindergarten through grade 12.
  Each grade has age-appropriate topic placeholders, and selected topics link
  to implemented lessons.
- **Lessons** - Presents interactive slide-based material with prompts,
  explanations, scenario choices, and sequential page locks. Students mark a
  page read to unlock the next one. Each implemented lesson states a measurable
  learning objective.
- **Quizzes** - Provides multiple-choice assessments for implemented lessons,
  including feedback, answer explanations, passing thresholds, and saved
  attempts for signed-in students.
- **Challenges** - Presents a quest board with challenge categories,
  difficulty levels, and point values, plus five dedicated scenario activities
  with hints, multiple-choice and flag submissions, server-side answer checks,
  and feedback. Flag values are not included in the challenge-loading response.
- **Progress** - Displays a signed-in student's completed lesson pages, saved
  quiz attempts, challenge attempts, and course completion percentages.
  It recommends a next lesson, quiz, or challenge; surfaces topics to revisit;
  and provides account deletion controls.
- **Accessibility and privacy** - Adds visible keyboard focus, reduced-motion
  support, screen-reader feedback for quizzes, a public privacy summary, and
  account deletion requiring password and explicit confirmation.
- **Flag safety** - Keeps challenge flag values in server-only environment
  variables and limits attempts using keyed identity hashes and short-lived
  database counters.
- **Course alignments** - Explains the learning progression and provides a
  preliminary crosswalk from the five implemented lessons to CYBER.ORG and
  CSTA framework themes, with links to the source standards.
- **Authentication** - Allows students to register, sign in, check their
  current session, sign out, and request permanent account deletion.

The currently implemented content focuses on:

| Grade and topic | Example learning focus | Lesson objective |
| --- | --- | --- |
| 2 · Passwords and passphrases | Building strong, private, and unique passwords | Choose a strong, unique passphrase and explain why passwords should stay private. |
| 4 · Social engineering | Recognizing pressure, impersonation, and phishing clues | Identify common social-engineering warning signs and choose a safe way to verify or report a suspicious request. |
| 5 · Multi-factor authentication | Using a second proof, handling sign-in prompts, and keeping one-time codes private | Explain how multi-factor authentication adds a sign-in check and decide how to respond safely to prompts and one-time codes. |
| 6 · Networks and the internet | Understanding packets, routers, DNS, HTTPS, and safer Wi-Fi choices | Describe how devices, routers, packets, DNS, and HTTPS help information travel, and choose a safer network connection. |
| 7 · Intro to encryption | Understanding encryption, hashing, salts, collisions, and integrity checks through Hash Hunt | Distinguish reversible encryption from one-way hashing and explain how hashes, salts, and integrity checks are used. |

The prototype currently focuses on five connected learning modules. Network
Journeys introduces how devices exchange information, how packets and routers
help move it, how DNS finds a website address, and what HTTPS does and does not
guarantee. It also gives students a safe-choice scenario about unknown Wi-Fi
networks. The Multi-factor Authentication module is designed for Grade 5,
while Intro to Encryption is placed in Grade 7 because hashing and integrity
concepts require more technical background. Its Hash Hunt game uses fictional
evidence to compare digests, identify changed data, distinguish hashing from
encryption, and understand why password salts matter. The grade map contains a
broader K-12 curriculum plan, and additional topics remain placeholders while
the lessons are developed.

### Implemented course activities

Each implemented course includes a lesson, an interactive activity, a quiz,
and a challenge record:

| Grade | Course | Interactive activity | Quiz |
| --- | --- | --- | --- |
| 2 | Password power | Password Detective: identify common weak passwords | Passphrase check |
| 4 | Social engineering | Inbox Detective: evaluate suspicious messages and requests | Phishing field test |
| 5 | The second lock | MFA Shield: approve safe sign-ins and deny suspicious prompts | Second-lock check |
| 6 | Network journeys | Packet Path Finder: choose a safer Wi-Fi connection | Packet Path check |
| 7 | Intro to encryption | Hash Hunt: compare fingerprints and distinguish hashing from encryption | Hash Hunt check |

Interactive activities use the shared
`src/app/courses/_components/activity-frame.tsx` presentation component and
the shared lesson state in
`src/app/courses/_components/lesson-page.tsx`. Activities display a consistent
round counter, score, immediate feedback, and completion state. The course
catalog in `src/lib/course-data.ts` is the source of truth for grade,
navigation, challenge, activity, and assessment metadata; challenge records
are derived from it.

Lesson pages unlock sequentially within each course. Quiz and challenge pages
remain locked until the course's lesson pages are complete; the five courses
themselves remain accessible. Signed-in students save lesson progress in the
database, while guests keep progress in `sessionStorage` for the current tab
session only. Challenge flag values are checked on the server and are not sent
to the browser. Multiple-choice challenge answers are also evaluated on the
server. Lesson quizzes are practice assessments: although the API scores
submitted selections against server-side answer keys, it cannot prove that the
selections came from the intended student interaction, so saved results are
not suitable for competitive scoring.

## Requirements and implementation status

The following table maps the proposal requirements to the current prototype.
This makes unfinished work visible instead of presenting planned features as
complete.

| Proposal requirement | Current status | Evidence or next step |
| --- | --- | --- |
| Homepage introducing the CTF | **Implemented** | Home page introduces CipherQuest, pathways, and quests |
| Student login/account page | **Implemented** | Registration, login, session check, and sign out |
| Challenge selection page | **Implemented** | Quest board lists challenge topics, difficulty, and points |
| Individual challenge pages | **Implemented** | Five safe, scenario-based activities include answer submission and feedback |
| Flag submission interface | **Implemented for the prototype** | Server-side flag checks use private environment variables and rate-limited submissions |
| Student progress/score page | **Implemented for current modules** | Shows completed challenges, lesson progress, next step, quiz/challenge history, and topics to revisit |
| Student account controls | **Implemented for the prototype** | Privacy summary and password-confirmed account deletion |
| Educational purpose information | **Implemented** | About page and project documentation explain the learning purpose |
| Age-appropriate content | **Partially implemented** | Grade map and five topic modules exist; full K-12 content remains future work |
| Progressive difficulty | **Partially implemented** | Challenges have difficulty labels; more levels and validation are needed |
| Immediate feedback | **Implemented for current activities** | Scenario challenges, quizzes, and flag submissions show feedback |
| Hints and educational explanations | **Implemented for current modules** | Scenario challenges provide optional hints and answer explanations |
| Modular challenge design | **Implemented in prototype structure** | Challenge and course catalogs are centralized in `src/lib/` |
| Reliable progress after logout | **Implemented for signed-in students** | Lesson, quiz, and challenge records are tied to student accounts |
| Minimal student data | **Implemented as a prototype goal** | Student records currently contain display name, email, password hash, grade band, and timestamps |

## Functional requirements

The system requirements from the proposal are expressed as the following
student workflow:

1. A student opens the site in a standard web browser.
2. The student reads the project introduction and chooses a grade-appropriate
   course or challenge.
3. The student reviews a lesson, prompt, or challenge scenario.
4. The student completes lesson pages in order, then submits an answer or
   completes the unlocked activity.
5. The system provides immediate feedback and an educational explanation.
6. A signed-in student receives saved completion and score information.
7. The student returns to the progress page to review completed work.

Challenge activities support server-validated multiple-choice and flag
submissions. Lesson quizzes remain practice assessments: submitted selections
can be forged, so quiz results must not be used for competitive evaluation.

## Non-functional requirements

The prototype is being developed against these non-functional requirements:

- **Usability:** Students with limited cybersecurity experience should be able
  to understand the navigation, instructions, and next action without
  extensive outside help.
- **Accessibility:** The interface should use readable text, visible focus
  states, semantic controls, clear labels, keyboard navigation, screen-reader
  feedback, reduced-motion support, and responsive layouts.
- **Privacy:** Collect only information required for account and progress
  functionality. Do not use real student information during development.
- **Security:** Never store plain-text passwords. Protect sessions with
  HTTP-only cookies and store only hashed session tokens.
- **Reliability:** Completed challenges should remain available after logout and
  a later sign-in.
- **Maintainability:** Content and challenge records should be modular so new
  material can be added without rewriting the entire application.
- **Environment:** Students should need only a modern web browser; local
  development uses Node.js, npm, and PostgreSQL.

## Evaluation plan

The proposal identifies five evaluation activities. The following evidence will
be collected as the project develops:

| Evaluation activity | How it will be performed | Evidence of success |
| --- | --- | --- |
| **Functional testing** | Test registration, login, logout, lesson navigation, quiz behavior, challenge completion, and progress retrieval | Core workflows work without errors; saved progress is still present after a new session |
| **Proof-of-concept demonstration** | Demonstrate the home page, course path, lesson, challenge, account flow, and progress page | An evaluator can complete the intended student workflow from start to finish |
| **Usability testing** | Ask representative users to complete age-appropriate tasks while observing navigation, instructions, and confusion points | Users can begin a challenge and explain what they are being asked to do with limited assistance |
| **Security testing** | Inspect authentication behavior, input validation, cookie settings, database storage, and unauthorized API access | Passwords are not stored in plain text; protected routes reject unauthenticated requests; student data is not exposed between accounts |
| **Educational evaluation** | Compare task understanding, feedback usefulness, engagement, and perceived difficulty using a small approved evaluation protocol | Participants can describe the cybersecurity concept after the activity and feedback leads to improved understanding |

Any testing involving minors must be approved through the appropriate advisor,
course, institutional, consent, and privacy processes before it is conducted.

## System design

### Functional components

```text
Student browser
    |
    v
Next.js App Router pages
    |
    +--> Lesson and quiz components
    +--> Challenge board and progress interface
    +--> Authentication forms
    |
    v
Next.js API route handlers
    |
    +--> Authentication/session logic
    +--> Challenge catalog and completion logic
    +--> Course-progress calculation
    |
    v
Prisma ORM --> Supabase PostgreSQL database
```

The browser renders the student experience. Next.js route handlers provide the
server-side boundary for authentication and progress operations. Prisma
provides typed database access to Supabase PostgreSQL.

### Main algorithms and data flows

- **Password storage:** Registration generates a random salt and derives a
  password key with `scryptSync`. Login derives a key from the submitted
  password and compares it using a timing-safe comparison. This is password
  hashing, not reversible encryption: the original password is never stored
  and cannot be decrypted from the stored value.
- **Session handling:** Login creates a random session token, stores its
  SHA-256 hash in `Session`, and sends the raw token in an HTTP-only cookie.
  Protected requests hash the cookie token and look up an unexpired session.
- **Challenge completion:** The server validates the challenge slug, upserts
  the challenge catalog record, and upserts one `Progress` record per
  student/challenge pair.
- **Lesson progress:** Signed-in students save each page completion to
  `LessonProgress`; the API rejects attempts to skip an incomplete prior page.
  Guests store completed pages in tab-scoped `sessionStorage`.
- **Course progress:** The server calculates the lesson completion percentage
  from the student's completed page records.
- **Quiz scoring:** The server checks answer indexes against canonical
  course-specific answer keys, calculates the score, and saves each signed-in
  student's attempt. A passing result updates the associated challenge record.
- **Challenge attempts:** The server serves scenario content without exposing
  correct answers, checks submissions, and saves signed-in attempts.

### User interface flow

```text
Home
  -> Course map
    -> Grade/topic
      -> Lesson
        -> Quiz or challenge
          -> Feedback
            -> Progress
```

The interface uses consistent navigation, large headings, visual topic cards,
progress indicators, and short instructional text. The design intentionally
uses friendly language and avoids requiring prior cybersecurity knowledge.

### Planned storyboard

The final report and presentation should include screenshots or wireframes for:

1. Home page and explanation of the CTF.
2. Grade-level course map.
3. Lesson slide with a scenario prompt.
4. Scenario challenge page with instructions, optional hint, and answer choices.
5. Feedback state after a correct or incorrect submission.
6. Student progress page.

## Development schedule

The following schedule is the proposal baseline. Dates and completion notes
should be updated as development progresses.

| Week | Milestone | Tasks and deliverables |
| --- | --- | --- |
| 1 | Project proposal and timetable | Finalize goals, requirements, evaluation criteria, scope, and schedule |
| 2 | Introduction and initial system design | Research background, define users, design architecture, plan database, and create layouts |
| 3 | Implementation | Set up the web application, frontend, backend, database, homepage, and navigation |
| 4 | Implementation | Build the proof of concept with challenge interaction, flag submission, validation, and basic user interaction |
| 5 | Implementation | Add scoring, progress tracking, user accounts, and additional challenges |
| 6 | Background | Research K-12 cybersecurity education, CTFs, game-based learning, and existing platforms |
| 7 | Implementation | Develop beginner challenges about passwords, phishing, and basic cryptography |
| 8 | Implementation | Develop intermediate challenges and add hints, explanations, categories, and difficulty levels |
| 9 | Implementation | Integrate the CTF prototype, finalize core functionality, and improve the interface |
| 10 | Chapter updates | Update Introduction, System Design, Background, and Implementation based on actual progress |
| 11 | User testing | Evaluate usability, challenge difficulty, instructions, engagement, and educational effectiveness |
| 12 | Fine-tuning | Apply testing results to UI, content, hints, scoring, performance, and security |
| 13 | Fine-tuning and CENG Senior Project Expo | Complete the prototype, final testing, presentation, and demonstration |
| 14 | Ethics module and results | Complete ethics requirements and analyze user-testing results |
| 15 | Conclusion, limitations, and future work | Document lessons learned, limitations, conclusions, and expansion opportunities |
| 16 | Final report | Submit the report, documentation, evaluation results, screenshots, and supporting materials |

## Documentation checklist

Before submitting the final project report, verify that the project materials
contain:

- [ ] Author, advisor, title, and project date.
- [x] Project overview, goals, intended users, relevance, and contribution.
- [x] Functional and non-functional requirements.
- [x] Requirement evaluation criteria.
- [x] System architecture, functional components, data flow, and algorithms.
- [x] Database schema and explanation of stored data.
- [ ] Final UI storyboard or screenshots for every completed workflow.
- [ ] Background research and academic/technical citations.
- [ ] Testing results, usability findings, and educational evaluation results.
- [ ] Security and privacy testing evidence.
- [ ] Ethics documentation for any study involving participants.
- [ ] Final limitations, conclusion, and future-work discussion.
- [ ] Final schedule updated with actual completion dates and deviations.

## Technology stack

- **Next.js 16** using the App Router for pages, layouts, and server-side API
  route handlers.
- **React 19** and **TypeScript** for the user interface and application logic.
- **Tailwind CSS 4** through the project's PostCSS setup, together with the
  custom styles in `src/app/globals.css`.
- **Prisma 6** as the database ORM and generated type-safe database client.
- **Supabase PostgreSQL** as the database provider for local development and
  hosting.
- **Node.js crypto APIs** for password hashing and session-token hashing.
- **HTTP-only cookies** for signed-in student sessions.

The visual design uses a friendly, editorial style with high-contrast colors,
large type, and simple navigation so the interface feels approachable to
younger students while still presenting serious cybersecurity topics.

## Application structure

```text
.
├── prisma/
│   ├── schema.prisma                 # Database models and relationships
│   ├── migrations/                   # Versioned PostgreSQL schema changes
│   └── migrations-sqlite/            # Archived SQLite migration history
├── src/
│   ├── app/
│   │   ├── api/                      # Authentication, challenge, and progress APIs
│   │   ├── courses/                  # Course map, lessons, and quizzes
│   │   ├── challenges/               # Challenge board and scenario activities
│   │   ├── course-alignments/        # Lesson objectives and standards crosswalk
│   │   ├── progress/                 # Student progress page
│   │   ├── login/                    # Registration and sign-in interface
│   │   ├── about/                    # Project/about page
│   │   ├── layout.tsx                # Root layout and metadata
│   │   ├── page.tsx                  # Home page
│   │   └── globals.css               # Global visual styles
│   ├── generated/prisma/              # Generated Prisma client output
│   └── lib/
│       ├── auth.ts                   # Password and session helpers
│       ├── challenge-data.ts         # Challenge catalog derived from courses
│       ├── course-data.ts            # Course catalog and learning objectives
│       ├── course-alignment.ts       # Framework themes and course rationales
│       ├── quiz-validation.ts        # Quiz validation and passing thresholds
│       ├── course-data.test.ts       # Course/challenge consistency tests
│       ├── quiz-validation.test.ts   # Quiz input and passing-rule tests
│       └── prisma.ts                 # Shared Prisma client
├── vitest.config.mts                 # Vitest configuration
├── .env                              # Local environment variables (not committed)
├── package.json                      # Scripts and dependencies
└── README.md                         # Project documentation
```

## Data and schema

There are two related types of data in the prototype.

### Curriculum data

The K-12 grade map, implemented courses, and challenge catalog are currently
stored as typed TypeScript data:

- `src/app/courses/page.tsx` contains the K-12 grade map and planned topics.
- `src/lib/course-data.ts` contains the implemented course records.
- `src/lib/challenge-data.ts` contains the implemented challenge records.
- `src/lib/quiz-validation.ts` validates quiz attempts and applies passing
  thresholds before database writes.
- Lesson and quiz pages contain the educational slide and question content
  for their respective topics.

This approach keeps early curriculum iteration simple. As the curriculum
grows, these records can be moved into database tables or an administrator
content-management workflow.

### Runtime database schema

Prisma manages a PostgreSQL database using the schema in
`prisma/schema.prisma`. The local schema includes lesson and challenge attempt
progress models. The migration for these models was reported as applied when
the lesson progression and challenge features were prepared for GitHub. The
new local course-alignment and lesson-objective changes do not modify the
database schema.

| Model | Purpose | Important fields and relationships |
| --- | --- | --- |
| `Student` | Stores a learner account | Display name, unique email, password hash, grade band, created date; has related session, lesson, quiz, and challenge progress records |
| `Session` | Stores an authenticated login session | Hashed session token, student relationship, expiration date, created date |
| `Challenge` | Stores a challenge available to a student | Unique slug, title, category, grade band, difficulty, points, description |
| `Progress` | Connects a student to a challenge | Completion state, score, completion date; unique per student/challenge pair |
| `LessonProgress` | Stores a completed lesson page | Student, course slug, page index, completion time; unique per student/course/page |
| `QuizAttempt` | Stores a submitted quiz result | Student, course slug, score, selected answers, pass state, submission time |
| `ChallengeAttempt` | Stores a submitted scenario answer | Student, challenge, selected choice, correctness, hint use, submission time |
| `FlagRateLimit` | Stores short-lived flag-submission counters | HMAC-keyed identity, challenge slug, fixed-window start, attempt count; no raw IP or submitted flag |

The relationships are designed around the student journey:

```text
Student 1 ---- many Session
Student 1 ---- many Progress many ---- 1 Challenge
Student 1 ---- many LessonProgress
Student 1 ---- many QuizAttempt
Student 1 ---- many ChallengeAttempt many ---- 1 Challenge
```

Student and session records are persisted in PostgreSQL. Challenge catalog entries
begin in `challenge-data.ts`; when progress is recorded, the corresponding
challenge is upserted into the `Challenge` table and connected to the student
through `Progress`. Lesson completion is stored one row per student, course,
and page; quiz and challenge submissions are saved as attempts.

Passwords are not stored in plain text. The authentication helper uses
Node.js `scryptSync` with a random salt, and session cookies contain a token
whose SHA-256 hash is stored in the database. Session cookies are HTTP-only
and expire after 30 days.

## API routes

The application uses Next.js route handlers under `src/app/api`:

| Route | Methods | Purpose |
| --- | --- | --- |
| `/api/auth/register` | `POST` | Validates registration details, creates a student, and starts a session |
| `/api/auth/login` | `POST` | Verifies credentials and starts a session |
| `/api/auth/session` | `GET`, `DELETE` | Reads the current student or destroys the current session |
| `/api/auth/account` | `DELETE` | Deletes the authenticated student's account after same-origin, password, and confirmation checks |
| `/api/challenges` | `GET` | Reads challenge records from the database |
| `/api/challenges/[slug]` | `GET`, `POST` | Reads a scenario and evaluates/saves multiple-choice answers or privately configured flags |
| `/api/lesson-progress` | `GET`, `POST` | Reads and records sequential lesson-page progress |
| `/api/progress` | `GET` | Reads saved quiz, challenge, and challenge-attempt history |
| `/api/course-progress` | `GET` | Calculates course completion from completed lesson pages |
| `/api/quiz-attempts` | `POST` | Scores submitted selections with the server-side answer key and saves the practice attempt; passing attempts update challenge progress |

Lesson quizzes submit selected answer indexes to `/api/quiz-attempts`. The
route checks lesson completion and scores those selections with its
server-side answer key. Since a caller can forge the submitted selections,
treat these assessments as practice only, not as secure competitive results.
Passing thresholds are 75% for most courses and 80% for Social Engineering.

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm

### Install dependencies

```bash
npm install
```

### Configure the database

Copy `.env.example` to `.env` and replace its placeholders with the Supabase
connection strings from the project's **Connect** dialog. Use the transaction
pooler URL (port 6543) for `DATABASE_URL` and the session pooler URL (port 5432)
for `DIRECT_URL`. URL-encode special characters in the database password.

Do not commit `.env` files or real student data. Keep both database URLs
server-side; do not expose them as `NEXT_PUBLIC_` variables.
Before testing flags locally, replace each `CIPHERQUEST_FLAG_*` placeholder
with a private value matching `CQ{lowercase_words}` and set
`FLAG_RATE_LIMIT_SECRET` to at least 32 random characters. For example, generate
a secret with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
Keep all flag values and the rate-limit secret server-side; never use
`NEXT_PUBLIC_` variables for them. The rate limiter reads `x-real-ip` or the
first `x-forwarded-for` address, so production proxy headers must be trusted
and sanitized by the hosting platform.
Existing local SQLite data is not copied to Supabase automatically; the old
SQLite migration history is retained separately in `prisma/migrations-sqlite/`.

Generate the Prisma client and apply versioned migrations only to the intended
development database:

```bash
npm run db:setup
```

`db:setup` runs `prisma generate` and `prisma migrate deploy`. It applies
migrations that have not been applied, including the flag rate-limit table.
Do not run it against production for this work. Prisma migrations use `DIRECT_URL`;
application queries use `DATABASE_URL`. For active schema development, use
`npx prisma migrate dev --name describe-your-change`, then run
`npm run db:generate` if needed.

The Prisma client uses Prisma's PostgreSQL driver adapter and JavaScript query
engine, avoiding native query-engine packaging requirements in serverless
deployments.

To inspect the local database in Prisma Studio:

```bash
npm run db:studio
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

## Available commands

```bash
npm run dev       # Start the Next.js development server
npm run build     # Create a production build
npm run start     # Serve the production build
npm run lint      # Run ESLint
npm test          # Run the Vitest unit tests
npm run test:watch # Run Vitest in watch mode
```

## Project status and future work

This senior project is an active prototype. The next stages may include:

- Completing lesson content for the full K-12 grade map.
- Adding more interactive challenges and safely scoped simulations.
- Expanding automated coverage to authentication, API route handlers, progress
  tracking, and interactive lesson behavior.
- Adding teacher and classroom accounts with privacy-conscious progress views.
- Adding curriculum management so lessons and challenges do not need to be
  hard-coded.
- Improving accessibility, usability testing, and age-appropriate language.
- Adding automated tests for authentication, API routes, progress tracking,
  and core learning interactions.
- Evaluating the learning experience with students or educators using an
  appropriate research and privacy process.

## Educational and privacy considerations

Because the target audience includes minors, future deployment must treat
student privacy and safety as core requirements. The prototype should use
minimal account data, avoid collecting unnecessary personal information, and
never use real student information in local development or demonstrations.
Any classroom deployment would require appropriate review of consent,
retention, access control, and applicable school and privacy requirements.

## References

The final report should expand this list with the scientific publications,
technical reports, books, and other sources used in the background and
educational evaluation chapters.

- [Computer Science Teachers Association K-12 Computer Science Standards](https://csteachers.org/pk12standards/)
- [CYBER.ORG K-12 Cybersecurity and AI Learning Standards](https://cyber.org/sites/default/files/2026-09/v2.0%20K-12%20Cybersecurity%20and%20AI%20Learning%20Standards.pdf)
- [CYBER.ORG Cybersecurity Basics](https://cyber.org/cybersecurity-basics)
- [U.S. Cyber Education Standards comparison tool](https://www.uscyberstandards.org/)
- [Next.js documentation](https://nextjs.org/docs)
- [React documentation](https://react.dev/)
- [TypeScript documentation](https://www.typescriptlang.org/docs/)
- [Prisma documentation](https://www.prisma.io/docs)
- [Supabase Prisma guide](https://supabase.com/docs/guides/database/prisma)
- [OWASP Application Security Verification Standard](https://owasp.org/www-project-application-security-verification-standard/)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)

Sources should be cited consistently in the final report using the citation
style required by the course or advisor. Zotero, Mendeley, EndNote, or
RefWorks can be used to manage a larger bibliography.
