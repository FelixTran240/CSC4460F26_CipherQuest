import Link from "next/link";
import { courseAlignment } from "@/lib/course-alignment";
import { courseData } from "@/lib/course-data";

const sources = [
  {
    name: "CYBER.ORG K–12 Cybersecurity and AI Learning Standards",
    description:
      "The 2026 v2.0 standards organize cybersecurity learning around Computing Systems, Digital Citizenship, and Security, with grade-band expectations.",
    href: "https://cyber.org/sites/default/files/2026-09/v2.0%20K-12%20Cybersecurity%20and%20AI%20Learning%20Standards.pdf",
    linkLabel: "View CYBER.ORG standards",
  },
  {
    name: "CYBER.ORG Cybersecurity Basics",
    description:
      "A foundational K–8 course covering Digital Citizenship, Security, Computing Systems, and Artificial Intelligence.",
    href: "https://cyber.org/cybersecurity-basics",
    linkLabel: "Explore Cybersecurity Basics",
  },
  {
    name: "2026 CSTA PK–12 Computer Science Standards",
    description:
      "A broader computer-science framework. Its Systems & Security and Computing & Society concepts provide additional context for the current lessons.",
    href: "https://csteachers.org/pk12standards/",
    linkLabel: "Explore CSTA standards",
  },
  {
    name: "U.S. Cyber Education Standards",
    description:
      "A comparison and discovery tool for exploring standards documents from different states and frameworks; it is a reference tool, not a standards authority.",
    href: "https://www.uscyberstandards.org/",
    linkLabel: "Open the comparison tool",
  },
];

export default function CourseAlignmentsPage() {
  return (
    <main className="inner-page">
      <header className="inner-header">
        <Link className="brand" href="/">
          <span className="brand-mark">CQ</span>
          <span>CipherQuest</span>
        </Link>
        <Link className="text-link" href="/">
          Back home <span aria-hidden="true">&#8592;</span>
        </Link>
      </header>

      <div className="inner-content alignment-content">
        <p className="section-kicker">Teaching with purpose</p>
        <h1>
          Course<br />
          <em>alignments.</em>
        </h1>
        <p className="inner-lede">
          This page explains the learning goals behind CipherQuest’s current
          lessons and how their topics connect to established K–12 cybersecurity
          and computer-science frameworks.
        </p>

        <section className="alignment-intro" aria-labelledby="alignment-intro-title">
          <div>
            <p className="section-kicker">What alignment means</p>
            <h2 id="alignment-intro-title">A learning path, not a list of buzzwords.</h2>
          </div>
          <p>
            Each lesson has a measurable objective, age-appropriate explanations,
            and practice tied to the same core idea. The current sequence moves
            from protecting passwords (Grade 2), to spotting social engineering
            (Grade 4), using multi-factor authentication (Grade 5), understanding
            networks (Grade 6), and distinguishing encryption from hashing
            (Grade 7).
          </p>
        </section>

        <aside className="alignment-note">
          <strong>Working crosswalk:</strong> These are preliminary connections
          between the implemented lesson content and broad framework themes.
          The grade explanations describe CipherQuest’s intended instructional
          targets, and the page correlations point to the lesson content that
          supports each connection. They are not official grade assignments, a
          formal standards review, certification, or a claim that CipherQuest
          covers every requirement in any framework. Educators should review
          the linked standards and local curriculum before using these lessons
          for course credit.
        </aside>

        <section className="alignment-courses" aria-labelledby="alignment-courses-title">
          <div className="about-section-heading">
            <p className="section-kicker">Implemented modules</p>
            <h2 id="alignment-courses-title">Objectives and connections.</h2>
          </div>
          <div className="alignment-course-list">
            {courseData.map((course) => {
              const alignment = courseAlignment[course.slug];
              return (
                <article className="alignment-course" key={course.slug}>
                  <div className="alignment-course-heading">
                    <span className="grade-badge">{course.grade}</span>
                    <div>
                      <p className="section-kicker">Grade {course.grade}</p>
                      <h3>{course.title}</h3>
                    </div>
                    <Link className="text-link" href={course.lessonPath}>
                      View lesson <span aria-hidden="true">&#8599;</span>
                    </Link>
                  </div>
                  <div className="alignment-course-details">
                    <div>
                      <h4>Learning objective</h4>
                      <p>{course.learningObjective}</p>
                    </div>
                    <div>
                      <h4>Why this target grade</h4>
                      <p>{alignment.gradeRationale}</p>
                    </div>
                    <div>
                      <h4>CYBER.ORG themes</h4>
                      <p>{alignment.cyberOrg}</p>
                    </div>
                    <div>
                      <h4>CSTA themes</h4>
                      <p>{alignment.csta}</p>
                    </div>
                    <div>
                      <h4>Page-by-page correlation</h4>
                      <p>{alignment.pageCorrelation}</p>
                    </div>
                    <div>
                      <h4>How the lesson supports it</h4>
                      <p>{alignment.rationale}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="alignment-sources" aria-labelledby="alignment-sources-title">
          <div className="about-section-heading">
            <p className="section-kicker">Frameworks and references</p>
            <h2 id="alignment-sources-title">Explore the source material.</h2>
          </div>
          <div className="alignment-source-grid">
            {sources.map((source) => (
              <article className="alignment-source" key={source.name}>
                <h3>{source.name}</h3>
                <p>{source.description}</p>
                <a href={source.href} rel="noreferrer" target="_blank">
                  {source.linkLabel} <span aria-hidden="true">&#8599;</span>
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
