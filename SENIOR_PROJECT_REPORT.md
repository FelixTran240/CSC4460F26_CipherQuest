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
Report status: Living draft, updated October 29, 2026

> **Draft status.** This report describes the current CipherQuest prototype.
> Sections that depend on additional implementation, research, testing, or
> ethics review are labeled as planned or pending. They are intentionally
> structured so that evidence can be added without rewriting the report.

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
- Implemented lesson content for passwords, social engineering, and an
  introductory encryption and hashing module.
- Interactive quizzes with answer explanations.
- A challenge board with categories, grade bands, difficulty levels, and point
  values.
- Student registration, login, logout, and persistent challenge progress.
- A progress page that summarizes completed challenges and course completion.

The prototype does not yet represent the complete planned platform. Explicit
flag submission, complete K-12 curriculum coverage, saved quiz attempts,
teacher/classroom features, formal user testing, and final evaluation remain
future work.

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
scenarios. The current lessons use decisions and quizzes; the planned
challenge workflow will add instructions, hints, an answer or flag field,
validation, and an explanation after submission.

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

### Planned challenge flow

The final challenge workflow will be:

1. The student selects a challenge from the quest board.
2. The challenge page explains the learning objective and scenario.
3. The student investigates the provided information or completes the
   educational activity.
4. The student submits an answer or flag.
5. The system validates the submission and displays immediate feedback.
6. The system records completion and score for a signed-in student.
7. The student can review the result from the progress page.

The current prototype completes the lesson, quiz, and progress portions of this
flow. Explicit flag validation is planned.

### Functional requirements

| Requirement | Current design |
| --- | --- |
| Introduce the project | Home and About pages explain the purpose and learning model |
| Organize learning by age | Grade-level course map from kindergarten through grade 12 |
| Teach cybersecurity concepts | Lessons, scenarios, quizzes, and planned challenges |
| Provide practice | Challenge board and interactive lesson activities |
| Give feedback | Quiz explanations and lesson decision feedback |
| Support student accounts | Registration, login, session checking, and logout |
| Save progress | Student-specific challenge completion and course percentages |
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
- SQLite for local development.
- Node.js cryptographic APIs for password and session-token handling.

Next.js provides the page structure and server route handlers. React provides
the interactive lesson, quiz, challenge, authentication, and progress
interfaces. Prisma and SQLite provide persistent student, session, challenge,
and progress data.

### Application components

The current source structure is organized into the following areas:

| Component | Purpose |
| --- | --- |
| `src/app/page.tsx` | Home page and project introduction |
| `src/app/courses/` | K-12 course map, lessons, and quizzes |
| `src/app/challenges/` | Challenge board and challenge selection |
| `src/app/progress/` | Signed-in student progress view |
| `src/app/login/` | Registration and sign-in interface |
| `src/app/about/` | Educational purpose and project information |
| `src/app/api/` | Authentication, challenge, and progress route handlers |
| `src/lib/course-data.ts` | Implemented course catalog |
| `src/lib/challenge-data.ts` | Implemented challenge catalog |
| `src/lib/auth.ts` | Password and session helpers |
| `prisma/schema.prisma` | Database models and relationships |

### Lessons and quizzes

The current lesson content focuses on passwords, social engineering, and an
introductory encryption module. Lessons use slide-based explanations and
prompts. The encryption module explains the difference between reversible
encryption and one-way hashing, including fixed-length digests, collisions,
password salts, and integrity checks. It also includes Hash Hunt, a
five-round, hint-aware game in which students compare fictional digests,
identify changed data, distinguish hashing from encryption, and reason about
salted password records. Network Journeys and Linux Foundations remain planned
curriculum topics and are not counted as completed modules in the current
prototype.
Quizzes provide multiple-choice questions, calculate a score in the browser,
and display answer explanations.

Quiz attempts are not yet saved to the database. This means the current
progress system records challenge completion, but it does not yet provide a
complete history of quiz performance.

### Authentication and data protection

Registration creates a student record containing a display name, email,
password hash, grade band, and timestamps. Passwords are not stored in plain
text. The application uses Node.js `scryptSync` with a random salt and uses a
timing-safe comparison during login.

When a student logs in, the application creates a random session token. The
database stores a SHA-256 hash of that token, while the raw token is sent in an
HTTP-only cookie. Protected requests hash the cookie token and look up an
unexpired session. Sessions currently expire after 30 days.

These measures are appropriate for the local prototype, but production
deployment would require additional security review, secret management,
transport security, rate limiting, monitoring, and privacy review.

### Database design

The runtime database currently contains the following models:

| Model | Purpose |
| --- | --- |
| `Student` | Stores a learner account and minimal profile information |
| `Session` | Stores a hashed authenticated-session token and expiration |
| `Challenge` | Stores a challenge catalog entry |
| `Progress` | Connects a student to a challenge and stores completion data |

The main relationships are:

```text
Student 1 ---- many Session
Student 1 ---- many Progress many ---- 1 Challenge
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
| `/api/progress` | `GET`, `POST` | Reads or records student challenge progress |
| `/api/course-progress` | `GET` | Calculates course completion |

### Current implementation limitations

The following limitations are known and intentionally documented:

- The explicit flag-submission interface and flag validation are planned.
- Only a subset of the full K-12 curriculum has lesson content.
- Quiz attempts and scores are not yet persisted.
- Teacher, classroom, assignment, and reporting features are not implemented.
- The challenge system needs more complete hints, explanations, and scoring.
- Automated tests and formal user-testing evidence are still to be added.

## Analysis and Verification

### Current verification

The current prototype can be manually verified through the following workflow:

1. Open the home page and review the project introduction.
2. Navigate to the course map and select an implemented topic.
3. Complete a lesson and quiz and confirm that feedback is displayed.
4. Register a student account or sign in.
5. Complete an available challenge.
6. Open the progress page and confirm that completion is associated with the
   signed-in student.
7. Sign out, sign in again, and confirm that saved challenge progress remains.

**Results to add:** [Record the date, browser, operating system, test account
type, expected result, observed result, and pass/fail status for each step.]

### Verification matrix

| Area | Current evidence | Status |
| --- | --- | --- |
| Home page and navigation | Implemented pages and navigation flow | Implemented |
| Lesson presentation | Four topic modules with slide-based content | Partially implemented |
| Quiz feedback | Multiple-choice scoring and explanations | Implemented for current quizzes |
| Authentication | Registration, login, session check, logout | Implemented |
| Challenge catalog | Challenge board with metadata | Implemented |
| Flag validation | No explicit submission/validation flow yet | Planned |
| Progress persistence | SQLite-backed student challenge progress | Implemented for challenges |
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

1. Add explicit challenge pages with instructions, hints, answer or flag
   submission, validation, and educational feedback.
2. Expand lesson content across the K-12 grade map.
3. Persist quiz attempts, scores, and answer history.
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

Potential production work includes deployment configuration, database
hardening, rate limiting, observability, backup and retention policies, and a
formal privacy and security review. These items are outside the current local
prototype scope.

## Conclusion

CipherQuest is a working prototype for introducing cybersecurity concepts to
K-12 students through lessons, quizzes, scenarios, and CTF-inspired
activities. The current implementation establishes the main application
structure, grade-level curriculum map, authentication flow, database schema,
challenge catalog, and student progress workflow.

The project is not yet complete. The most important remaining work is to
implement explicit flag-based challenges, expand the curriculum, save quiz
results, and collect usability and educational evidence. By documenting these
limitations now, the report can be updated as features are built without
claiming that planned work has already been completed.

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
| Individual challenge pages | Partially implemented | Lesson pages exist; dedicated challenge pages are planned |
| Flag submission interface | Planned | Add an answer/flag field and server-side validation |
| Student progress/score page | Partially implemented | Challenge completion and course percentages are persisted |
| Educational purpose information | Implemented | About page and project documentation |
| Age-appropriate content | Partially implemented | Grade map and four topic modules exist |
| Progressive difficulty | Partially implemented | Difficulty metadata exists; more levels and evaluation are needed |
| Immediate feedback | Implemented for current lessons/quizzes | Add feedback for flag submissions |
| Hints and explanations | Partially implemented | Lesson and quiz explanations exist; challenge hints are planned |
| Modular challenge design | Implemented in prototype structure | Catalogs are centralized in `src/lib/` |
| Reliable progress after logout | Implemented for challenges | Progress records are tied to student accounts |
| Minimal student data | Implemented as a prototype goal | Account data is limited to authentication and progress needs |

## Appendix B: Planned Screenshots and Demonstration Evidence

Add one captioned figure for each completed workflow:

1. Home page and explanation of the CTF-inspired learning model.
2. Grade-level course map.
3. Lesson slide with a scenario prompt.
4. Quiz question and answer explanation.
5. Challenge page with instructions, hint, and answer/flag field.
6. Correct and incorrect submission feedback.
7. Registration or login page.
8. Student progress page after completing an activity.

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
| Accounts and progress | Add scoring, progress tracking, user accounts, and challenges | Accounts and challenge progress implemented; quiz persistence pending |
| Curriculum expansion | Develop beginner and intermediate cybersecurity challenges | Four topic modules implemented; expansion pending |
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
- SQLite. *SQLite Documentation*. https://www.sqlite.org/docs.html
- TypeScript. *TypeScript Documentation*. https://www.typescriptlang.org/docs/
- Vercel. *Next.js Documentation*. https://nextjs.org/docs

**Sources to add:** [Academic publications on K-12 cybersecurity education,
game-based learning, capture-the-flag education, usability, accessibility,
and privacy for minors.]
