import Link from "next/link";

const pathways = [
  { level: "Start safe", color: "mint", icon: "01", text: "Build strong passwords and learn how to keep private information safe.", href: "/courses/passwords" },
  { level: "Spot the trick", color: "peach", icon: "02", text: "Recognize pressure, impersonation, and phishing clues.", href: "/courses/social-engineering" },
  { level: "Understand the tools", color: "lavender", icon: "03", text: "Explore encryption, hashing, salts, and data fingerprints.", href: "/courses/encryption" },
];

const challenges = [
  { title: "Password power", tag: "Passwords and passphrases", difficulty: "Starter", color: "mint", href: "/courses/passwords" },
  { title: "Social engineering", tag: "Social engineering", difficulty: "Starter", color: "peach", href: "/courses/social-engineering" },
  { title: "Intro to encryption", tag: "Encryption and hashing", difficulty: "Growing", color: "lavender", href: "/courses/encryption" },
];

export default function Home() {
  return (
    <main>
      <section className="hero-shell">
        <nav className="site-nav" aria-label="Main navigation">
          <Link className="brand" href="/">
            <span className="brand-mark">CQ</span>
            <span>CipherQuest</span>
          </Link>
          <div className="nav-links">
            <Link href="/courses">Learning path</Link>
            <Link href="/progress">My progress</Link>
            <Link href="/about">About</Link>
          </div>
          <Link className="nav-cta" href="/login">Sign in <span aria-hidden="true">-&gt;</span></Link>
        </nav>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Learn by doing</p>
            <h1>Curiosity is your<br /><em>superpower.</em></h1>
            <p className="hero-description">A playful capture-the-flag world where K-12 students learn to think like a cybersecurity problem solver.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/courses">Explore learning paths <span aria-hidden="true">-&gt;</span></Link>
              <Link className="text-link" href="/courses">How it works <span aria-hidden="true">&#8599;</span></Link>
            </div>
          </div>
          <div className="hero-art" aria-label="Illustration of a secure network" role="img">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="terminal-card">
              <div className="terminal-top"><span /><span /><span /><small>quest://welcome</small></div>
              <div className="terminal-body"><p><span className="terminal-prompt">$</span> scan the unknown</p><p className="terminal-muted">finding your first clue...</p><p className="terminal-success">ACCESS GRANTED <b>_</b></p></div>
            </div>
            <div className="floating-badge badge-shield">&#9733; <span>Think<br />before you click</span></div>
            <div className="floating-badge badge-flag">&#9873; <span>01<br /><small>new quest</small></span></div>
          </div>
        </div>
        <div className="hero-foot"><span>BUILT FOR BOLD THINKERS</span><span className="scroll-cue">Scroll to explore <b>&#8595;</b></span></div>
      </section>

      <section className="pathway-section page-section" id="pathways">
        <div className="section-heading"><div><p className="section-kicker">Your learning path</p><h2>Start where you are.<br /><em>Grow from there.</em></h2></div><p className="section-intro">Every quest meets you at the right level, with clear explanations and room to get curious.</p></div>
        <div className="pathway-grid">{pathways.map((pathway) => <article className={`pathway-card ${pathway.color}`} key={pathway.level}><span className="card-number">{pathway.icon}</span><h3>{pathway.level}</h3><p>{pathway.text}</p><Link href={pathway.href}>Start lesson <span aria-hidden="true">&#8599;</span></Link></article>)}</div>
      </section>

      <section className="quests-section page-section">
        <div className="section-heading"><div><p className="section-kicker">Practice along the way</p><h2>Pick a mystery.<br /><em>Make it yours.</em></h2></div><Link className="text-link" href="/challenges">See all challenges <span aria-hidden="true">&#8599;</span></Link></div>
        <div className="quest-list">{challenges.map((challenge) => <Link className="quest-row" href={challenge.href} key={challenge.title}><span className={`quest-icon ${challenge.color}`}>&#9873;</span><span className="quest-name"><strong>{challenge.title}</strong><small>{challenge.tag}</small></span><span className="quest-difficulty">{challenge.difficulty}</span><span className="quest-arrow" aria-hidden="true">&#8599;</span></Link>)}</div>
      </section>

      <section className="final-cta"><p className="section-kicker">No experience needed</p><h2>Ready to find your<br /><em>first flag?</em></h2><Link className="button button-dark" href="/challenges">Start a quest <span aria-hidden="true">-&gt;</span></Link></section>
      <footer className="site-footer"><Link className="brand" href="/"><span className="brand-mark">CQ</span><span>CipherQuest</span></Link><span>Learn brave. Stay curious. Stay safe.</span><span>CSC4460 Senior Project · 2026</span></footer>
    </main>
  );
}
