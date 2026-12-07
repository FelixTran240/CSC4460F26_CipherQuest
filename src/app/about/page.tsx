import Link from "next/link";
import { courseData } from "@/lib/course-data";

const repositoryUrl = "https://github.com/FelixTran240/CSC4460F26_CipherQuest";

export default function AboutPage() {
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

      <div className="inner-content narrow about-content">
        <p className="section-kicker">The idea behind CipherQuest</p>
        <h1>
          Learn brave.
          <br />
          <em>Stay curious.</em>
        </h1>
        <p className="inner-lede">
          CipherQuest is a learning project exploring how K–12 students can
          build safer online habits through short lessons, interactive
          scenarios, and hands-on challenges.
        </p>

        <section className="about-grid" aria-label="Project principles">
          <article>
            <span className="card-number">01 / Learn by doing</span>
            <h2>Practice, not memorization.</h2>
            <p>
              Students work through approachable mysteries, get immediate
              feedback, and learn why a choice is safer.
            </p>
          </article>
          <article>
            <span className="card-number">02 / Grow step by step</span>
            <h2>Built for curious minds.</h2>
            <p>
              The course map spans kindergarten through grade 12, while lessons
              introduce concepts at a level students can build on.
            </p>
          </article>
        </section>

        <section className="about-courses" aria-labelledby="about-courses-title">
          <div className="about-section-heading">
            <p className="section-kicker">What you can explore</p>
            <h2 id="about-courses-title">Explore the current modules.</h2>
          </div>
          <ul className="about-course-list">
            {courseData.map((course) => (
              <li key={course.slug}>
                <span>
                  <small>Grade {course.grade}</small>
                  <strong>{course.title}</strong>
                </span>
                <Link className="text-link" href={course.lessonPath}>
                  Explore <span aria-hidden="true">&#8599;</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="text-link alignment-about-link" href="/course-alignments">
            See course objectives and standards connections <span aria-hidden="true">&#8599;</span>
          </Link>
        </section>

        <section className="about-repository" aria-labelledby="about-repository-title">
          <div>
            <p className="section-kicker">A senior project in progress</p>
            <h2 id="about-repository-title">See how it is being built.</h2>
            <p>
              CipherQuest is an educational prototype. Visit the project
              repository to explore its source code and follow its development.
            </p>
          </div>
          <a
            className="button button-dark"
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View the GitHub project <span aria-hidden="true">&#8599;</span>
          </a>
        </section>
      </div>
    </main>
  );
}
