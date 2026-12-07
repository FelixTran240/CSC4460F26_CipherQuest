"use client";

import Link from "next/link";
import { useState } from "react";
import { getCourse } from "@/lib/course-data";
import useLessonProgress from "../_components/use-lesson-progress";

const slides = [
  { number: "01", label: "The big idea", title: "Your password is a key.", text: "A password unlocks your account, messages, photos, and personal information. Keep it private, just like you would keep a house key private. Even a friend should not need to know it, and a trusted adult will not ask you to post it online.", prompt: "Rule zero", answer: "Never share a password in a message, comment, email, phone call, online form, or screenshot.", color: "mint" },
  { number: "02", label: "Social engineering", title: "People can be tricked, too.", text: "Social engineering is when someone uses trust, fear, excitement, or urgency to persuade you to reveal information or take an unsafe action. The trick targets your feelings instead of breaking through technology, so anyone can be targeted.", prompt: "Watch for pressure", answer: "A familiar name, logo, profile picture, or friendly tone does not prove that a request is safe.", color: "peach" },
  { number: "03", label: "Common signals", title: "Pause when a message feels rushed.", text: "Scammers may say there is an emergency, promise a prize, pretend to be a teacher, or ask you to keep a secret. Unexpected links, strange spelling, threats, and requests to move to a private chat are extra clues to slow down.", prompt: "Red flag", answer: "Urgency + secrecy + a request for a password is a strong warning sign. You are allowed to pause.", color: "lavender" },
  { number: "04", label: "Pause · inspect · act", title: "Use three small steps.", text: "First pause: do not click, reply, or open an attachment. Then inspect: ask whether you expected the message, recognize the sender, and normally handle this request. Finally act: report anything suspicious or uncertain.", prompt: "Your sequence", answer: "Pause → Inspect → Act. A short routine keeps pressure from making the decision for you.", color: "blue" },
  { number: "05", label: "Why report?", title: "Deleting cleans one inbox. Reporting protects more people.", text: "Deleting removes the message from your inbox, but it does not tell anyone that the campaign exists. Reporting sends useful evidence to the security team so they can look for other recipients, block similar messages, and warn the organization.", prompt: "Cause and effect", answer: "Report first so the team can investigate; delete afterward if your organization says it is safe to do so.", color: "mint" },
  { number: "06", label: "Why these questions?", title: "Each question gives security a clue.", text: "“Did you click?” helps the team understand possible exposure. “Who sent it?” helps find an impersonation campaign. “What did it ask for?” helps identify the attacker’s goal. These questions are for protection, not blame.", prompt: "The purpose", answer: "Good questions turn one suspicious message into information that can protect other people.", color: "peach" },
  { number: "07", label: "Your response", title: "Report, then clear the message.", text: "Use your organization’s approved report button or contact method. Preserve the original message when possible, and include whether you clicked, replied, or entered information. Do not forward it to friends or coworkers.", prompt: "A safe script", answer: "“This looks suspicious, so I am reporting it instead of only deleting it.”", color: "lavender" },
  { number: "08", label: "Practice 01", title: "What would you do?", text: "You receive a message from someone claiming to be a game moderator: “Send your password now or your account will be deleted.” The message includes a link and says not to tell anyone. Look for the pressure tactic before choosing.", prompt: "Practice check", answer: "Ignore the request, report it, and tell a trusted adult. A real moderator should not need your password.", color: "peach" },
  { number: "09", label: "After a mistake", title: "You can still get help.", text: "If you already clicked, replied, or shared a password, do not hide it or feel ashamed. Report immediately and explain exactly what happened. Then tell a trusted adult or support team, change the password from the real site, and sign out other sessions.", prompt: "Recovery plan", answer: "Early, honest reporting helps the team protect the account and investigate the message.", color: "blue" },
  { number: "10", label: "Practice 02", title: "Free coins, one dangerous catch.", text: "Open the message like an inbox detective. Look at the sender, the promise, and what the message wants you to do before you choose a response.", prompt: "Practice inbox", answer: "Check the message details, then report suspicious messages instead of only deleting them.", color: "mint" },
  { number: "11", label: "Practice 03", title: "Not every unexpected email is fake.", text: "Some messages are ordinary and safe. A real-looking email should still be handled thoughtfully: notice whether it asks for a secret, a payment, or an unusual action.", prompt: "Practice inbox", answer: "A normal reminder with no secret request can be real, but verify anything that feels unusual.", color: "blue" },
  { number: "12", label: "Practice 04", title: "A careful account alert.", text: "This message uses a familiar service and sounds helpful. The safest habit is to check through the service's app or website that you open yourself.", prompt: "Practice inbox", answer: "Do not use unexpected links for account checks. Open the trusted app or site yourself.", color: "lavender" },
  { number: "13", label: "Practice 05", title: "The familiar name could be fake.", text: "Impersonation messages borrow a coach's, teacher's, or family member's name. Secrecy, gift cards, and urgency are clues to verify the request another way.", prompt: "Practice inbox", answer: "Names and profile details can be copied. Confirm unusual requests with a saved contact or in person.", color: "peach" },
] as const;

const practiceChoices: Record<string, readonly string[]> = {
  "Practice 01": ["Send the password quickly so the account is not deleted.", "Ask for a different link to prove the person is real.", "Do not reply, report the message, and tell a trusted adult."],
};

const correctChoices: Record<string, number> = { "Practice 01": 2 };

export default function SocialEngineeringLesson() {
  const course = getCourse("social-engineering");
  const [activeSlideOverride, setActiveSlideOverride] = useState<number | null>(null);
  const [savingSlide, setSavingSlide] = useState(false);
type EmailScenario = {
  from: string;
  subject: string;
  body: string;
  choices: readonly string[];
  correct: number;
  feedback: string;
};

const emailScenarios: Record<string, EmailScenario> = {
  "Practice 02": {
    from: "Game Rewards <rewards@game-g1ft.example>",
    subject: "You won 10,000 free coins!",
    body: "Claim your prize in the next 10 minutes. Sign in with your game username and password to unlock it.",
    choices: ["Sign in quickly before the prize disappears.", "Delete or report it and tell a trusted adult.", "Forward it to friends so they can win too."],
    correct: 1,
    feedback: "Free prizes plus a password request and a countdown are classic pressure tactics. Real game staff should never need your password.",
  },
  "Practice 03": {
    from: "Ms. Rivera <mrivera@school.example>",
    subject: "Tomorrow's project reminder",
    body: "Please remember to bring your science notes tomorrow. There is no link, password request, or urgent action in this message.",
    choices: ["Read it, then check the class calendar if you are unsure.", "Reply with your password to confirm you saw it.", "Report it only because every unexpected email is a scam."],
    correct: 0,
    feedback: "This message contains a normal reminder and asks for no secret or risky action. You can still verify it through the class portal if something seems unusual.",
  },
  "Practice 04": {
    from: "Library Support <library-help@citylib.example>",
    subject: "Your account needs a quick check",
    body: "We noticed a sign-in from a new device. Use the library app or type the library's address yourself to review your account. Do not use links in unexpected emails.",
    choices: ["Click the email link and enter your library password.", "Open the library app yourself and check for the same notice.", "Reply with your address and date of birth."],
    correct: 1,
    feedback: "A real-looking message can still be copied. Verify through an app or address you already trust, and never send extra personal information by email.",
  },
  "Practice 05": {
    from: "Coach Jordan <coach.jordan.team@gmail.com>",
    subject: "Can you buy gift cards for the team?",
    body: "I am stuck in a meeting. Please buy four gift cards and email me the codes. Keep this between us so it can be a surprise.",
    choices: ["Buy the cards because the sender uses your coach's name.", "Ask which store and send the codes privately.", "Do not reply; verify with your coach in person or through a saved contact."],
    correct: 2,
    feedback: "A familiar name is not proof of identity. Gift cards, secrecy, and urgency are common impersonation tricks. Verify using a trusted method.",
  },
};
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const lessonProgress = useLessonProgress(course.slug, slides.length);
  const firstIncomplete = lessonProgress.completedSlideIndexes.length >= slides.length
    ? slides.length - 1
    : lessonProgress.completedSlideIndexes.length;
  const activeSlide = activeSlideOverride ?? firstIncomplete;
  const slide = slides[activeSlide];
  const choices = practiceChoices[slide.label];
  const isPractice = choices !== undefined;
  const emailScenario = emailScenarios[slide.label];

  function changeSlide(nextSlide: number) {
    if (!lessonProgress.isSlideUnlocked(nextSlide)) return;
    setActiveSlideOverride(nextSlide);
    setSelectedChoice(null);
  }

  async function completeCurrentSlide() {
    if (savingSlide || lessonProgress.loading) return;
    if (lessonProgress.completedSlideIndexes.includes(activeSlide)) {
      if (activeSlide < slides.length - 1) changeSlide(activeSlide + 1);
      return;
    }
    setSavingSlide(true);
    const saved = await lessonProgress.completeSlide(activeSlide);
    setSavingSlide(false);
    if (saved && activeSlide < slides.length - 1) {
      setActiveSlideOverride(activeSlide + 1);
      setSelectedChoice(null);
    }
  }

  return (
    <main className="inner-page lesson-page">
      <header className="inner-header">
        <Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link>
        <div className="lesson-header-links">{lessonProgress.isComplete ? <Link className="text-link" href={course.quizPath}>Take the phishing quiz <span aria-hidden="true">&#8594;</span></Link> : <span className="locked-assessment"><span aria-hidden="true">&#128274;</span> Quiz locked</span>}<Link className="text-link" href="/courses">Back to courses <span aria-hidden="true">&#8592;</span></Link></div>
      </header>
      <div className="lesson-shell">
        <aside className="lesson-sidebar" aria-label="Lesson slides">
          <p className="section-kicker">Grade {course.grade} · Module {course.module}</p>
          <h1>Password<br /><em>signals.</em></h1>
          <p className="lesson-summary">Notice pressure, ask why it matters, and practice reporting suspicious messages so one inbox problem does not become everyone’s problem.</p>
          <div className="lesson-objective">
            <p className="section-kicker">Learning objective</p>
            <p>{course.learningObjective}</p>
          </div>
          <div className="slide-list">
            {slides.map((item, index) => {
              const unlocked = lessonProgress.isSlideUnlocked(index);
              const completed = lessonProgress.completedSlideIndexes.includes(index);
              return <button aria-current={index === activeSlide ? "step" : undefined} className={`slide-tab ${index === activeSlide ? "active" : ""} ${unlocked ? "" : "locked"}`} disabled={!unlocked || lessonProgress.loading} key={item.number} onClick={() => changeSlide(index)} type="button"><span>{!unlocked ? <span aria-label="Locked">&#128274;</span> : completed ? <span aria-label="Completed">&#10003;</span> : item.number}</span><strong>{item.label}</strong></button>;
            })}
          </div>
        </aside>
        <section className={`lesson-slide ${slide.color}`} aria-live="polite">
          <div className="slide-topline"><span>{slide.number} / {String(slides.length).padStart(2, "0")}</span><span>{slide.label}</span></div>
          <div className="slide-content">
            <p className="slide-kicker">{slide.prompt}</p>
            <h2>{slide.title}</h2>
            <p className="slide-text">{slide.text}</p>
            {emailScenario ? <div className="activity-card scenario-check email-check"><div className="activity-heading"><div><span className="activity-kicker">Interactive activity</span><strong>{course.activityTitle}</strong></div><span className="activity-status">Inbox scenarios</span></div><div className="email-card"><div className="email-meta"><span>PRACTICE / {slide.label}</span><span aria-hidden="true">&#9993;</span></div><p><strong>From:</strong> {emailScenario.from}</p><p><strong>Subject:</strong> {emailScenario.subject}</p><p className="email-body">{emailScenario.body}</p></div><p className="scenario-label">What is the safest response?</p>{emailScenario.choices.map((choice) => <button className={`choice ${selectedChoice === choice ? "selected" : ""}`} key={choice} onClick={() => setSelectedChoice(choice)} type="button">{choice}<span aria-hidden="true">&#8594;</span></button>)}{selectedChoice && <p className={`feedback ${emailScenario.correct === emailScenario.choices.indexOf(selectedChoice) ? "correct" : ""}`}>{emailScenario.correct === emailScenario.choices.indexOf(selectedChoice) ? emailScenario.feedback : "Pause before replying. Look for pressure, secrecy, unusual requests, or a link asking for personal information."}</p>}</div> : isPractice ? <div className="scenario-check"><p className="scenario-label">Choose one</p>{choices.map((choice) => <button className={`choice ${selectedChoice === choice ? "selected" : ""}`} key={choice} onClick={() => setSelectedChoice(choice)} type="button">{choice}<span aria-hidden="true">&#8594;</span></button>)}{selectedChoice && <p className={`feedback ${correctChoices[slide.label] === choices.indexOf(selectedChoice) ? "correct" : ""}`}>{correctChoices[slide.label] === choices.indexOf(selectedChoice) ? "That is the safest move. Keep the information private and get help when you need it." : "Not quite. Pause, avoid the request or link, and check with a trusted adult."}</p>}</div> : <div className="lesson-callout"><span>{slide.prompt}</span><strong>{slide.answer}</strong></div>}
          </div>
          <div className="slide-controls">
            <button className="slide-arrow" disabled={activeSlide === 0} onClick={() => changeSlide(activeSlide - 1)} type="button" aria-label="Previous slide">&#8592;</button>
            <div className="progress-dots" aria-label={`Slide ${activeSlide + 1} of ${slides.length}`}>{slides.map((item, index) => <span className={index === activeSlide ? "current" : ""} key={item.number} />)}</div>
            <button className="slide-arrow" disabled={activeSlide === slides.length - 1 || !lessonProgress.completedSlideIndexes.includes(activeSlide)} onClick={() => changeSlide(activeSlide + 1)} type="button" aria-label="Next slide">&#8594;</button>
          </div>
          <div className="lesson-actions">
            <div className="lesson-completion" aria-live="polite">
              <button className="button button-dark" disabled={savingSlide || lessonProgress.loading || !lessonProgress.ready || (lessonProgress.completedSlideIndexes.includes(activeSlide) && activeSlide === slides.length - 1)} onClick={completeCurrentSlide} type="button">
                {savingSlide ? "Saving page..." : lessonProgress.completedSlideIndexes.includes(activeSlide) ? activeSlide === slides.length - 1 ? "Lesson pages complete" : "Next page" : "Mark page read & continue"}
                <span aria-hidden="true">&#8594;</span>
              </button>
              {lessonProgress.error && <p className="form-error">{lessonProgress.error}</p>}
              {!lessonProgress.ready && !lessonProgress.loading && <button className="text-link" onClick={lessonProgress.retry} type="button">Retry progress check</button>}
              {!lessonProgress.signedIn && !lessonProgress.loading && <p className="lesson-progress-note">Guest progress lasts for this tab session. Sign in to save it.</p>}
              {lessonProgress.isComplete && <strong>Lesson complete. Practice is unlocked.</strong>}
            </div>
            <div className="lesson-next-actions">
              {lessonProgress.isComplete ? <Link className="button button-light" href={course.quizPath}>Take the phishing quiz <span aria-hidden="true">&#8594;</span></Link> : <span className="locked-assessment"><span aria-hidden="true">&#128274;</span> Complete all pages to unlock the quiz</span>}
              {lessonProgress.isComplete ? <Link className="button button-primary" href={`/challenges/${course.challengeSlug}`}>Try the challenge <span aria-hidden="true">&#8594;</span></Link> : <span className="locked-assessment"><span aria-hidden="true">&#128274;</span> Complete all pages to unlock the challenge</span>}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}