import Link from "next/link";
import CourseCard from "./course-card";
import { courseData } from "@/lib/course-data";

const gradeTopics = [
  ["K", "Kindergarten", ["My private information", "Trusted adults online", "Safe screen habits", "Asking before clicking"]],
  ["1", "Grade 1", ["Strong secrets", "Safe sharing", "Friendly and unsafe messages", "Being kind online"]],
  ["2", "Grade 2", ["Passwords and passphrases", "Personal information", "Links and pop-ups", "Digital footprints"]],
  ["3", "Grade 3", ["Account safety", "Phishing clues", "Reliable information", "Device protection"]],
  ["4", "Grade 4", ["Online privacy", "Social engineering", "Secure searches", "Data backups"]],
  ["5", "Grade 5", ["Multi-factor authentication", "Scam spotting", "Public and private data", "Account recovery"]],
  ["6", "Grade 6", ["Networks and the internet", "Cryptography basics", "Digital identity", "Incident reporting"]],
  ["7", "Grade 7", ["Packet journeys", "Phishing investigations", "Password security", "Intro to encryption"]],
  ["8", "Grade 8", ["Web requests", "Encoding and hashing", "Threat modeling", "Evidence and attribution"]],
  ["9", "Grade 9", ["Linux foundations", "Web application safety", "Network defense", "Security ethics"]],
  ["10", "Grade 10", ["Authentication systems", "Secure programming", "Vulnerability analysis", "Risk and impact"]],
  ["11", "Grade 11", ["Incident response", "Applied cryptography", "Cloud and account security", "Security operations"]],
  ["12", "Grade 12", ["Capture-the-flag strategy", "Web security concepts", "Digital forensics", "Cybersecurity careers"]],
] as const;

export default function CoursesPage() {
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link>
        <div className="alignment-header-actions">
          <Link className="text-link" href="/course-alignments">Course alignment <span aria-hidden="true">&#8599;</span></Link>
          <Link className="text-link" href="/">Back home <span aria-hidden="true">&#8592;</span></Link>
        </div>
      </header>
      <div className="inner-content courses-content">
        <p className="section-kicker">The course map</p>
        <h1>Choose your<br /><em>grade level.</em></h1>
        <p className="inner-lede">A future home for age-appropriate cybersecurity courses. Pick a grade to preview the topics that will be covered.</p>
        <nav className="grade-nav" aria-label="Choose a grade level">
          {gradeTopics.map(([grade]) => <a className="grade-button" href={`#grade-${grade.toLowerCase()}`} key={grade}>{grade === "K" ? "K" : `Grade ${grade}`}</a>)}
        </nav>
        <div className="grade-list">
          {gradeTopics.map(([grade, label, topics]) => (
            <section className="grade-section" id={`grade-${grade.toLowerCase()}`} key={grade}>
              <div className="grade-heading"><span className="grade-badge">{grade}</span><div><p className="section-kicker">Course shell</p><h2>{label}</h2></div><span className="planned-label">{topics.some((topic) => courseData.some((course) => course.topic === topic)) ? "In progress" : "Planned"}</span></div>
              <div className="topic-grid">
                {topics.map((topic, index) => {
                  const course = courseData.find((item) => item.topic === topic);
                  return course ? <CourseCard color={course.color} courseSlug={course.slug} href={course.lessonPath} index={index} key={topic} slideCount={course.slideCount} topic={topic} /> : <article className="topic-card" key={topic}><span>0{index + 1}</span><h3>{topic}</h3><p>Course topic placeholder</p></article>;
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}