# CipherQuest

## A Cybersecurity Capture-the-Flag Platform for K-12 Students

### A Senior Project

Presented to the Faculty of the Department of Computer Science and Software
Engineering

In Partial Fulfillment of the Requirements for the Degree

Bachelor of Computer Science

by

Felix Tran

Advisor: Dr. Paris Kalathas

CSC4460 Senior Project  
Proposal date: August 27, 2026  
Report status: Living draft, updated November 29, 2026

> **Draft status.** This report describes the current CipherQuest prototype.
> Sections that depend on additional implementation, research, testing, or
> ethics review are labeled as planned or pending. They are intentionally
> structured so that evidence can be added without rewriting the report.
> The session-aware home navigation, About page refresh, Grade 6 Network
> Journeys module, sequential lesson progress, and challenge activities
> described here are local working-tree changes and have not yet been pushed
> to GitHub or included in the live deployment. The new database migration
> must be applied before deploying these changes.

## Table of Contents

1. [Introduction](#introduction)
2. [Related Work](#related-work)
3. [Design](#design)
4. [Implementation](#implementation)
5. [Analysis and Verification](#analysis-and-verification)
6. [Future Work](#future-work)
7. [Conclusion](#conclusion)
8. [Appendix A: Current Requirements Status](#appendix-a-current-requirements-status)
9. [Appendix B: Planned Screenshots and Demonstration Evidence](#appendix-b-planned-screenshots-and-demonstration-evidence)
10. [Appendix C: Development Schedule](#appendix-c-development-schedule)
11. [Bibliography](#bibliography)

## Introduction

CipherQuest is a web-based cybersecurity education platform for K-12
students. The project combines short lessons, decision-making scenarios,
quizzes, and capture-the-flag-inspired challenges in one learning experience.
Students can select a grade-level pathway, study an introductory topic,
complete an activity, receive immediate feedback, and review their progress
through a student account.

The motivation for CipherQuest is that children use computers, smartphones,
online accounts, social media, and connected devices at increasingly young
ages. However, cybersecurity instruction can be difficult to approach when it
assumes advanced technical knowledge or presents concepts only as definitions.
CipherQuest investigates whether a friendly, challenge-based experience can
make introductory cybersecurity more understandable and engaging for younger
learners.

The project is designed as an educational prototype rather than a production
security-testing platform. Its challenges are intended to teach defensive
awareness, safe decision-making, and responsible computer use. The project
also treats privacy and safety as design requirements because the intended
audience includes minors.

The current prototype demonstrates:

- A home page that introduces the project and its learning pathways.
- A K-12 course map from kindergarten through grade 12.
- Five implemented learning modules: passwords, social engineering,
  multi-factor authentication, networks, and introductory encryption/hashing.
- An About page describing the project, linking to current modules, and
  providing a link to the source repository.
- Session-aware home navigation that shows progress and sign-out controls to
  signed-in students.
- Interactive quizzes with answer explanations.
- A challenge board with categories, grade bands, difficulty levels, and point
  values, leading to safe, scenario-based activities with hints and feedback.
- Student registration, login, logout, and persistent challenge progress.
- Sequential slide completion: students mark each lesson page read before
  unlocking the next; quizzes and challenge activities unlock after all pages.
- Persistent lesson-page and challenge-attempt history for signed-in students;
  guest progress is kept only in the current browser-tab session.
- Quiz-attempt persistence for all five modules, with scores calculated from
  server-owned answer keys and a progress page showing page-level completion.
- A production deployment using Vercel and Supabase PostgreSQL.

The prototype does not yet represent the complete planned platform. Explicit
free-form flag submission, complete K-12 curriculum coverage,
teacher/classroom features, formal user testing, and final evaluation remain
future work. The new slide-progress and challenge-attempt schema changes are
not yet applied to the hosted database.

## Related Work

### K-12 cybersecurity education

Cybersecurity education for younger students must balance accuracy with
age-appropriate language, limited prior knowledge, and responsible use of
technical concepts. CipherQuest therefore organizes learning by grade level
and introduces topics progressively. Elementary learners can begin with
privacy, passwords, suspicious messages, and asking a trusted adult for help.
Older learners can progress toward cryptography, networking, Linux, web
security, programming, and introductory vulnerability analysis.

The final version of this section will connect these design decisions to
academic publications, education standards, and cybersecurity education
research. The current project reference list includes the Computer Science
Teachers Association K-12 standards and the NIST Cybersecurity Framework.

**Evidence to add:** [Insert 3-5 scholarly or standards-based sources and
summarize how each influenced the curriculum design.]

### Capture-the-flag learning

Capture-the-flag activities can make cybersecurity concepts more active by
asking learners to investigate a problem and produce an answer rather than
only reading an explanation. CipherQuest adopts the motivational structure of
a CTF while narrowing the activities to safe, defensive, educational
scenarios. The current challenge activities provide a scenario,
multiple-choice answer submission, an optional hint, server-side validation,
and an explanation after submission. The prototype does not yet support
free-form CTF flags or technical lab targets.

Unlike a platform intended for professional penetration testing, CipherQuest
will not require students to attack real systems or interact with real
personal data. Challenges will be self-contained and scoped to the learning
environment.

**Evidence to add:** [Compare CipherQuest with at least two existing
educational cybersecurity or CTF platforms. Identify differences in audience,
content, feedback, and safety.]

### Existing educational games and platforms

Many educational platforms provide either lesson content or interactive
practice. CipherQuest combines both within a grade-aware curriculum map. The
intended contribution is not to replace established cybersecurity training
platforms, but to provide a beginner-oriented starting point for K-12
students who may not yet be ready for technical lab environments.

**Evidence to add:** [Add a comparison table with platform name, target age,
learning model, interaction type, feedback, and limitation addressed by
CipherQuest.]

## Design

### Goals

The design has four primary goals:

1. Introduce safe online behavior and cybersecurity concepts in accessible
   language.
2. Give students opportunities to practice concepts through scenarios,
   quizzes, and challenges.
3. Provide immediate feedback that explains why an answer is safe or unsafe.
4. Preserve a minimal amount of student data while saving meaningful progress.

### Intended users

| Audience | Planned learning focus |
| --- | --- |
| Elementary school | Digital safety, privacy, trusted adults, passwords, and suspicious messages |
| Middle school | Phishing, cryptography, password security, networking, and introductory forensics |
| High school | Web security, Linux, networking, programming, cryptography, and introductory vulnerability analysis |

The current interface displays grade-level navigation for kindergarten through
grade 12. The complete curriculum is not yet implemented; many entries in the
grade map are placeholders for future content.

### User experience

The planned student flow is:

```text
Home
  -> Course map
    -> Grade and topic
      -> Lesson
        -> Quiz or challenge
          -> Feedback
            -> Progress
```

The current interface uses large headings, visual topic cards, progress
indicators, consistent navigation, and short instructional text. The visual
language is intended to feel friendly and approachable while still treating
cybersecurity as a serious subject.

### Current challenge flow

The current scenario-based challenge workflow is:

1. The student selects a challenge from the quest board.
2. The challenge page explains the learning objective and scenario.
3. The student investigates the provided information or completes the
   educational activity.
4. The student submits a multiple-choice answer.
5. The system validates the submission and displays immediate feedback.
6. The system records completion and score for a signed-in student.
7. The student can review the result from the progress page.

The current prototype implements this flow for the five course topics. Explicit
free-form flag validation remains planned.

### Sequential lesson flow

Each implemented lesson is divided into ordered pages. The student marks the
current page as read to unlock the next page. The quiz and scenario challenge
remain locked until all pages in that course are complete. Signed-in students
save page completion in PostgreSQL; guests keep progress in `sessionStorage`,
which is cleared when the tab session ends. The course catalog and all course
pages remain open; the locks apply within a lesson and to its practice
activities.

### Functional requirements

| Requirement | Current design |
| --- | --- |
| Introduce the project | Home and About pages explain the purpose and learning model |
| Organize learning by age | Grade-level course map from kindergarten through grade 12 |
| Teach cybersecurity concepts | Lessons, scenarios, quizzes, and scenario challenges |
| Provide practice | Challenge board and interactive lesson activities |
| Give feedback | Quiz explanations and lesson decision feedback |
| Support student accounts | Registration, login, session checking, and logout |
| Save progress | Student-specific lesson-page, quiz, and challenge history |
| Protect student information | Minimal account fields, hashed passwords, and HTTP-only session cookies |

### Non-functional requirements

- **Usability:** Instructions and feedback should be understandable to the
  intended grade band.
- **Accessibility:** The interface should support readable text, clear
  navigation, sufficient contrast, and keyboard-accessible interactions.
- **Safety:** Activities should use fictional or supplied data and should not
  encourage unauthorized access to real systems.
- **Privacy:** The application should collect only the information needed for
  authentication and progress tracking.
- **Maintainability:** Course and challenge catalogs should remain modular so
  new content can be added without rewriting the application.
- **Reliability:** Progress should remain available after logout and a later
  login.

**Evidence to add:** [Record accessibility checks, browser/device coverage,
performance observations, and any measurable usability targets.]

## Implementation

### Programming environment

CipherQuest is implemented as a full-stack web application using:

- Next.js 16 with the App Router.
- React 19 and TypeScript.
- Tailwind CSS 4 and custom global styles.
- Prisma 6 as the type-safe database ORM.
- Supabase PostgreSQL for persistent application data.
- Node.js cryptographic APIs for password and session-token handling.

Next.js provides the page structure and server route handlers. React provides
the interactive lesson, quiz, challenge, authentication, and progress
interfaces. Prisma with its PostgreSQL driver adapter provides access to
student, session, challenge, page-progress, challenge-attempt, and quiz-attempt
data stored in Supabase PostgreSQL. The current local feature changes still
require deployment on Vercel.

### Application components

The current source structure is organized into the following areas:

| Component | Purpose |
| --- | --- |
| `src/app/page.tsx` | Home page and project introduction |
| `src/app/home-navigation.tsx` | Session-aware sign-in and sign-out navigation |
| `src/app/courses/` | K-12 course map, lessons, and quizzes |
| `src/app/courses/networks/` | Grade 6 Network Journeys lesson and quiz |
| `src/app/challenges/` | Challenge board and challenge selection |
| `src/app/challenges/[slug]/` | Scenario challenge page and answer feedback |
| `src/app/courses/_components/` | Shared lesson-progress and assessment-gate components |
| `src/app/progress/` | Signed-in student progress view |
| `src/app/login/` | Registration and sign-in interface |
| `src/app/about/` | Project overview, current modules, and GitHub link |
| `src/app/api/` | Authentication, challenge, and progress route handlers |
| `src/lib/course-data.ts` | Implemented course catalog |
| `src/lib/challenge-data.ts` | Implemented challenge catalog |
| `src/lib/auth.ts` | Password and session helpers |
| `prisma/schema.prisma` | Database models and relationships |

### Lessons and quizzes

Five modules currently provide lesson content: Password Power, Social
Engineering, The Second Lock (multi-factor authentication), Network Journeys,
and Intro to Encryption. Lessons use slide-based explanations and decision
prompts. Network Journeys is a Grade 6 module covering connected devices,
routers, packets, DNS, HTTPS, and safer Wi-Fi choices. Its scenario asks
students to respond to an unfamiliar network that requests an app install.
The Grade 6 course is linked from the course map and continues to the Grade 7
encryption module.

The encryption module explains the difference between reversible encryption
and one-way hashing, including fixed-length digests, collisions, password
salts, and integrity checks. It also includes Hash Hunt, a five-round,
hint-aware game in which students compare fictional digests, identify changed
data, distinguish hashing from encryption, and reason about salted password
records.

Quizzes provide multiple-choice questions and display answer explanations.
All five quizzes submit attempts for signed-in students. The server calculates
scores from its own answer keys, stores each attempt, and marks challenge
progress when the student passes. Quizzes are locked until the student
completes every page in the matching lesson.

Lesson pages unlock in order. Students explicitly mark a page as read to
continue; some pages also include a short practice interaction, while
explanatory pages remain content-focused. Signed-in progress is stored per
student in PostgreSQL. Guest progress uses browser `sessionStorage` and must be
repeated in a new tab session.

The challenge board links to five dedicated, safe scenario activities.
Students can request a hint, submit a choice, receive server-validated
feedback, and review saved challenge attempts. The activities are
multiple-choice simulations rather than free-form flags.

### Authentication and data protection

Registration creates a student record containing a display name, email,
password hash, grade band, and timestamps. Passwords are not stored in plain
text. The application uses Node.js `scryptSync` with a random salt and uses a
timing-safe comparison during login.

When a student logs in, the application creates a random session token. The
database stores a SHA-256 hash of that token, while the raw token is sent in an
HTTP-only cookie. Protected requests hash the cookie token and look up an
unexpired session. Sessions currently expire after 30 days.

The application is hosted on Vercel and uses Supabase PostgreSQL. Hosting does
not replace the need for additional security review, rate limiting, monitoring,
backup and retention policies, and privacy review before use with real
students.

### Database design

The local Prisma schema defines the following models. The
`LessonProgress` and `ChallengeAttempt` additions have a versioned migration,
but that migration has not yet been applied to the hosted database:

| Model | Purpose |
| --- | --- |
| `Student` | Stores a learner account and minimal profile information |
| `Session` | Stores a hashed authenticated-session token and expiration |
| `Challenge` | Stores a challenge catalog entry |
| `Progress` | Connects a student to a challenge and stores completion data |
| `QuizAttempt` | Stores a student's saved quiz score, answers, and result |
| `LessonProgress` | Stores a signed-in student's completed lesson page |
| `ChallengeAttempt` | Stores a submitted choice, correctness, hint use, and timestamp |

The main relationships are:

```text
Student 1 ---- many Session
Student 1 ---- many Progress many ---- 1 Challenge
Student 1 ---- many QuizAttempt many ---- 1 Challenge
Student 1 ---- many LessonProgress
Student 1 ---- many ChallengeAttempt many ---- 1 Challenge
```

Course and challenge catalog content currently begins in typed TypeScript
records. When challenge progress is recorded, the corresponding challenge is
upserted into the database and connected to the student through a unique
student/challenge progress record.

### API routes

| Route | Methods | Purpose |
| --- | --- | --- |
| `/api/auth/register` | `POST` | Validates registration, creates a student, and starts a session |
| `/api/auth/login` | `POST` | Verifies credentials and starts a session |
| `/api/auth/session` | `GET`, `DELETE` | Reads the current student or destroys the current session |
| `/api/challenges` | `GET` | Reads challenge records |
| `/api/challenges/[slug]` | `GET`, `POST` | Reads a safe scenario and validates/saves a submitted answer |
| `/api/lesson-progress` | `GET`, `POST` | Reads and records sequential lesson-page progress |
| `/api/progress` | `GET` | Reads saved challenge, quiz, and challenge-attempt history |
| `/api/course-progress` | `GET` | Calculates course progress from completed lesson pages |
| `/api/quiz-attempts` | `POST` | Calculates, validates, and saves a quiz attempt; passing attempts update challenge progress |

### Current implementation limitations

The following limitations are known and intentionally documented:

- The explicit free-form flag-submission interface and flag validation are planned.
- Only a subset of the full K-12 curriculum has lesson content.
- Teacher, classroom, assignment, and reporting features are not implemented.
- Lesson completion is self-attested by clicking the read-and-continue control.
- Guest progress is tab-session-only and is not synchronized to student accounts.
- The new lesson and challenge progress migration has not yet been applied to
  the hosted Supabase database.
- Formal user-testing evidence and broader automated route/UI tests remain to
  be added.

## Analysis and Verification

### Current verification

Automated verification of the local working tree passed: `npm run lint`,
`npm test` (16 tests), and `npm run build`. The production build includes the
lesson-progress API and the five dedicated challenge routes. These checks do
not replace manual browser testing, validation against a migrated database,
or a formal educational evaluation.

The current prototype can be manually verified through the following workflow:

1. Open the home page and review the project introduction.
2. Navigate to the course map and select an implemented topic.
3. Complete the lesson pages in order, then complete the quiz and confirm that
   feedback is displayed.
4. Register a student account or sign in.
5. Confirm that the next lesson page and its quiz/challenge remain locked until
   their prerequisites are completed.
6. Complete a scenario challenge and confirm correct and incorrect answers
   receive feedback.
7. Open the progress page and confirm saved lesson, quiz, and challenge history
   is associated with the signed-in student.
8. Sign out, sign in again, and confirm that saved progress remains.

**Results to add:** [Record the date, browser, operating system, test account
type, expected result, observed result, and pass/fail status for each step.]

### Verification matrix

| Area | Current evidence | Status |
| --- | --- | --- |
| Home page and navigation | Implemented pages and navigation flow | Implemented |
| Lesson presentation | Five topic modules with slide-based content | Partially implemented |
| Quiz feedback and persistence | Server-scored attempts for all five modules | Implemented |
| Authentication | Registration, login, session check, logout | Implemented |
| Challenge catalog | Challenge board with metadata | Implemented |
| Flag validation | No explicit submission/validation flow yet | Planned |
| Progress persistence | Supabase-backed lesson, quiz, and challenge progress | Implemented in local code; migration pending |
| Production hosting | Vercel application connected to Supabase PostgreSQL | Deployed; operational testing evidence to add |
| Full K-12 curriculum | Grade map exists; many topics are placeholders | Partially implemented |
| Accessibility evaluation | Not formally evaluated yet | Pending |
| Security testing | Design safeguards documented; formal testing pending | Pending |
| User and educational evaluation | No participant results yet | Pending |

### Planned evaluation

The final evaluation should address three questions:

1. Can a student complete the intended workflow without outside assistance?
2. Do the explanations help the student understand the answer rather than only
   identify whether it was correct?
3. Are the language, difficulty, and visual design appropriate for the target
   grade band?

Evaluation evidence may include task completion, observed errors, short
surveys, interviews, educator feedback, and challenge results. Any study
involving students or other participants must follow the course and
institutional requirements for consent, privacy, and ethics review.

**Evidence to add:** [Insert approved study procedure, participant
description, sample size, measures, results, limitations, and ethics
documentation.]

## Future Work

The next implementation priorities are:

1. Apply the new database migration to Supabase before deploying the local
   lesson and challenge progress features.
2. Expand lesson content across the K-12 grade map, building on the new Grade 6
   networking module.
3. Add optional free-form flag submission to complement the existing
   scenario-based multiple-choice activities.
4. Add more challenges with progressive difficulty and safe simulations.
5. Improve accessibility and perform structured usability testing.
6. Add automated tests for authentication, API routes, progress tracking, and
   learning interactions.
7. Evaluate the prototype with students, educators, or another approved
   participant group.
8. Consider teacher and classroom accounts only after privacy, access-control,
   and retention requirements are defined.
9. Move growing course content toward a content-management workflow rather
   than hard-coded records.

The prototype is hosted through Vercel with Supabase PostgreSQL. Remaining
production-readiness work includes database hardening, rate limiting,
observability, backup and retention policies, and a formal privacy and
security review.

## Conclusion

CipherQuest is a hosted working prototype for introducing cybersecurity
concepts to K-12 students through lessons, quizzes, scenarios, and
CTF-inspired activities. Its five current modules include the Grade 6 Network
Journeys course, alongside the grade-level curriculum map, authentication
flow, Supabase PostgreSQL database, challenge catalog, and student progress
workflow.

The project is not yet complete. The most important remaining work is to
expand the curriculum, add optional free-form flag challenges, apply the new
lesson and challenge progress migration before deployment, and collect
usability and educational evidence. The About-page refresh, Grade 6 course,
sequential lesson progression, and scenario challenge activities are local
changes awaiting review before publication. By documenting these limitations
and implementation states, the report avoids claiming that unreleased or
planned work is already available to users.

The final report will determine whether the completed prototype meets its
educational and technical goals using implementation evidence, testing
results, participant feedback where approved, and a discussion of privacy,
security, accessibility, and future expansion.

## Appendix A: Current Requirements Status

| Proposal requirement | Status | Evidence or next step |
| --- | --- | --- |
| Homepage introducing the CTF | Implemented | Home page introduces CipherQuest, pathways, and quests |
| Student login/account page | Implemented | Registration, login, session check, and logout |
| Challenge selection page | Implemented | Quest board lists challenge topics, difficulty, and points |
| Individual challenge pages | Implemented | Five safe, scenario-based activities provide answer validation and feedback |
| Flag submission interface | Planned | Add an answer/flag field and server-side validation |
| Student progress/score page | Implemented for current modules | Lesson pages, quiz attempts, challenge attempts, and course completion are shown |
| Educational purpose information | Implemented | About page describes the project, links to modules, and links to the source repository |
| Age-appropriate content | Partially implemented | Grade map and five topic modules exist |
| Progressive difficulty | Partially implemented | Difficulty metadata exists; more levels and evaluation are needed |
| Immediate feedback | Implemented for current lessons, quizzes, and scenario challenges | Add feedback for future flag submissions |
| Hints and explanations | Implemented for current activities | Improve challenge content and evaluate feedback quality |
| Modular challenge design | Implemented in prototype structure | Catalogs are centralized in `src/lib/` |
| Reliable progress after logout | Implemented for signed-in students | Lesson, quiz, and challenge records are tied to student accounts |
| Minimal student data | Implemented as a prototype goal | Account data is limited to authentication and progress needs |

## Appendix B: Planned Screenshots and Demonstration Evidence

Add one captioned figure for each completed workflow:

1. Home page and explanation of the CTF-inspired learning model.
2. Grade-level course map.
3. About page with the GitHub project link.
4. Grade 6 Network Journeys lesson and Wi-Fi scenario.
5. Quiz question and answer explanation.
6. Scenario challenge page with instructions, optional hint, and answer choices.
7. Correct and incorrect submission feedback.
8. Registration or login page.
9. Student progress page after completing an activity.

Suggested caption format:

> **Figure B-1.** [Describe the screen, the user action shown, and the
> requirement demonstrated.]

## Appendix C: Development Schedule

| Milestone | Planned work | Actual completion or update |
| --- | --- | --- |
| Proposal and scope | Define goals, requirements, evaluation criteria, and schedule | Completed; update date and evidence |
| Initial system design | Research background, define users, design architecture, and plan database | Prototype architecture and schema implemented |
| Proof of concept | Build web application, frontend, backend, database, homepage, and navigation | Implemented |
| Core interaction | Add challenge interaction, flag submission, validation, and basic user interaction | Lessons and challenge board implemented; flag flow pending |
| Accounts and progress | Add scoring, progress tracking, user accounts, and challenges | Accounts, lesson progress, challenge progress, and all five quiz attempts implemented locally |
| Curriculum expansion | Develop beginner and intermediate cybersecurity challenges | Five topic modules implemented, including Grade 6 networking; expansion pending |
| Integration | Integrate the prototype and improve the interface | Ongoing |
| Testing | Evaluate usability, challenge difficulty, instructions, and engagement | Pending |
| Refinement | Apply testing results to UI, content, hints, scoring, performance, and security | Pending |
| Final report | Add results, screenshots, citations, limitations, and conclusion | This living draft; update as evidence is produced |

## Bibliography

This bibliography is a starting list. The final report should use the citation
style required by the course or advisor and should add the academic and
technical sources used in the Related Work and evaluation sections.

- Computer Science Teachers Association. *CSTA K-12 Computer Science
  Standards*. https://csteachers.org/pk12standards/
- National Institute of Standards and Technology. *Cybersecurity Framework*.
  https://www.nist.gov/cyberframework
- OWASP Foundation. *Application Security Verification Standard*.
  https://owasp.org/www-project-application-security-verification-standard/
- OWASP Foundation. *Password Storage Cheat Sheet*.
  https://owasp.org/www-project-password-storage-cheat-sheet/
- Prisma. *Prisma Documentation*. https://www.prisma.io/docs
- React. *React Documentation*. https://react.dev/
- Supabase. *Prisma Guide*. https://supabase.com/docs/guides/database/prisma
- TypeScript. *TypeScript Documentation*. https://www.typescriptlang.org/docs/
- Vercel. *Next.js Documentation*. https://nextjs.org/docs

**Sources to add:** [Academic publications on K-12 cybersecurity education,
game-based learning, capture-the-flag education, usability, accessibility,
and privacy for minors.]
